import { NextResponse } from "next/server";
import { addDays, addMinutes, isBefore, isWeekend } from "date-fns";
import { toZonedTime } from "date-fns-tz";

import { bookingSchema } from "@/lib/validation";
import { getServiceSupabase } from "@/lib/supabase/server";
import { checkRateLimit } from "@/lib/rateLimit";
import { buildClinicLocalDate, generateSlotsForDate, SLOT_MINUTES } from "@/lib/slots";
import { CLINIC_TIMEZONE } from "@/lib/time";
import { formatClinicDateTime } from "@/lib/time";
import { clinicInfo } from "@/lib/clinic";
import { sendEmail, sendSms } from "@/lib/notifications";

const DEFAULT_BOOKING_WINDOW_DAYS = 30;
const DEFAULT_LEAD_MINUTES = 0;

const isWithinBookingWindow = (slotUtc: Date, bookingWindowDays: number) => {
  const now = new Date();
  const end = addDays(now, bookingWindowDays);
  return isBefore(slotUtc, end);
};

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  const rate = checkRateLimit(ip, 6, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ message: "Too many requests. Please try again soon." }, { status: 429 });
  }

  const body = await request.json();
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: parsed.error.issues[0]?.message ?? "Invalid data." }, { status: 400 });
  }

  if (parsed.data.honeypot) {
    return NextResponse.json({ ok: true });
  }

  const supabase = getServiceSupabase();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase not configured." }, { status: 503 });
  }
  const { data: settings } = await supabase
    .from("clinic_settings")
    .select("booking_window_days, lead_time_minutes")
    .limit(1)
    .maybeSingle();

  const bookingWindowDays = settings?.booking_window_days ?? DEFAULT_BOOKING_WINDOW_DAYS;
  const leadTimeMinutes = settings?.lead_time_minutes ?? DEFAULT_LEAD_MINUTES;

  const slotDateIso = parsed.data.slotStartLocal.split("T")[0];
  const slotTime = parsed.data.slotStartLocal.split("T")[1];
  const slotStartUtc = buildClinicLocalDate(slotDateIso, slotTime);
  const slotStartLocal = toZonedTime(slotStartUtc, CLINIC_TIMEZONE);
  const slotEndUtc = addMinutes(slotStartUtc, SLOT_MINUTES);

  if (isWeekend(slotStartLocal)) {
    return NextResponse.json({ message: "The clinic is closed on weekends." }, { status: 400 });
  }

  const allowedSlots = generateSlotsForDate(slotDateIso).map((slot) => slot.startUtc.toISOString());
  if (!allowedSlots.includes(slotStartUtc.toISOString())) {
    return NextResponse.json({ message: "Selected time is not available." }, { status: 400 });
  }

  if (!isWithinBookingWindow(slotStartUtc, bookingWindowDays)) {
    return NextResponse.json({ message: "Selected time is outside the booking window." }, { status: 400 });
  }

  const nowWithLead = addMinutes(new Date(), leadTimeMinutes);
  if (isBefore(slotStartUtc, nowWithLead)) {
    return NextResponse.json({ message: "Selected time is too soon. Please choose another slot." }, { status: 400 });
  }

  const { data: blocked, error: blockedError } = await supabase
    .from("blocked_ranges")
    .select("start_at, end_at")
    .gte("end_at", slotStartUtc.toISOString())
    .lte("start_at", slotEndUtc.toISOString());

  if (blockedError) {
    console.error("Blocked range lookup error", blockedError);
    return NextResponse.json({ message: "Unable to confirm appointment." }, { status: 500 });
  }

  if (blocked?.length) {
    return NextResponse.json({ message: "That slot is no longer available." }, { status: 409 });
  }

  const { error } = await supabase.from("appointments").insert({
    slot_start_at: slotStartUtc.toISOString(),
    slot_end_at: slotEndUtc.toISOString(),
    full_name: parsed.data.fullName,
    confirmation_method: parsed.data.confirmationMethod,
    phone: parsed.data.phone ?? null,
    email: parsed.data.email ?? null,
  });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ message: "Slot just got booked; please choose another time." }, { status: 409 });
    }
    console.error("Appointment insert error", error);
    return NextResponse.json({ message: "Unable to confirm appointment." }, { status: 500 });
  }

  const formattedTime = formatClinicDateTime(slotStartUtc);
  const message = `Appointment confirmed: ${formattedTime}. Address: ${clinicInfo.address}. Questions? Call/Text ${clinicInfo.sms}.`;

  try {
    if (parsed.data.confirmationMethod === "sms" && parsed.data.phone) {
      await sendSms(parsed.data.phone, message);
    }

    if (parsed.data.confirmationMethod === "email" && parsed.data.email) {
      await sendEmail(parsed.data.email, "Your appointment is confirmed", `${message}\n\nIf you need to reschedule, please call or text ${clinicInfo.sms}.`);
    }
  } catch (notificationError) {
    console.error("Notification error", notificationError);
  }

  return NextResponse.json({
    ok: true,
    slotStartUtc: slotStartUtc.toISOString(),
  });
}
