import { NextResponse } from "next/server";
import { addDays, isEqual, isBefore, isWeekend } from "date-fns";
import { formatInTimeZone, fromZonedTime, toZonedTime } from "date-fns-tz";

import { getServiceSupabase } from "@/lib/supabase/server";
import { CLINIC_TIMEZONE } from "@/lib/time";
import { generateSlotsForDate, isSlotWithinLeadTime } from "@/lib/slots";

const DEFAULT_BOOKING_WINDOW_DAYS = 30;
const DEFAULT_LEAD_MINUTES = 0;

const formatDate = (date: Date) => formatInTimeZone(date, CLINIC_TIMEZONE, "yyyy-MM-dd");
const formatTime = (date: Date) => formatInTimeZone(date, CLINIC_TIMEZONE, "HH:mm");

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const startParam = searchParams.get("start");
  const daysParam = Number(searchParams.get("days") ?? DEFAULT_BOOKING_WINDOW_DAYS);

  if (!startParam) {
    return NextResponse.json({ message: "Missing start date." }, { status: 400 });
  }

  const supabase = getServiceSupabase();
  if (!supabase) {
    return NextResponse.json({ message: "Supabase not configured." }, { status: 503 });
  }
  const { data: settings } = await supabase
    .from("clinic_settings")
    .select("timezone, booking_window_days, lead_time_minutes")
    .limit(1)
    .maybeSingle();

  const bookingWindowDays = settings?.booking_window_days ?? DEFAULT_BOOKING_WINDOW_DAYS;
  const leadTimeMinutes = settings?.lead_time_minutes ?? DEFAULT_LEAD_MINUTES;

  const days = Math.min(daysParam, bookingWindowDays);
  const rangeStartUtc = fromZonedTime(new Date(`${startParam}T00:00:00`), CLINIC_TIMEZONE);
  const rangeEndUtc = addDays(rangeStartUtc, days);

  const [appointmentsResult, blockedResult] = await Promise.all([
    supabase
      .from("appointments")
      .select("slot_start_at, slot_end_at")
      .gte("slot_start_at", rangeStartUtc.toISOString())
      .lt("slot_start_at", rangeEndUtc.toISOString()),
    supabase
      .from("blocked_ranges")
      .select("start_at, end_at")
      .gte("end_at", rangeStartUtc.toISOString())
      .lte("start_at", rangeEndUtc.toISOString()),
  ]);

  if (appointmentsResult.error || blockedResult.error) {
    console.error("Availability fetch error", appointmentsResult.error ?? blockedResult.error);
    return NextResponse.json({ message: "Unable to load availability." }, { status: 500 });
  }

  const appointments = appointmentsResult.data ?? [];
  const blocked = blockedResult.data ?? [];

  const booked = new Set(appointments.map((row) => row.slot_start_at));
  const blockedRanges = blocked.map((row) => ({
    start: new Date(row.start_at),
    end: new Date(row.end_at),
  }));

  const daysResponse = Array.from({ length: days }).map((_, index) => {
    const dayUtc = addDays(rangeStartUtc, index);
    const dateISO = formatDate(dayUtc);

    if (isWeekend(toZonedTime(dayUtc, CLINIC_TIMEZONE))) {
      return { date: dateISO, slots: [] as string[] };
    }

    const nowUtc = new Date();
    const slots = generateSlotsForDate(dateISO).filter((slot) => {
      if (!isSlotWithinLeadTime(slot.startLocal, leadTimeMinutes)) return false;
      if (isBefore(slot.startUtc, nowUtc) || isEqual(slot.startUtc, nowUtc)) return false;
      if (booked.has(slot.startUtc.toISOString())) return false;
      return !blockedRanges.some(
        (range) => slot.startUtc < range.end && slot.endUtc > range.start
      );
    });

    return {
      date: dateISO,
      slots: slots.map((slot) => formatTime(slot.startLocal)),
    };
  });

  let nextAvailable = null as null | { date: string; time: string; dateTime: string };
  for (const day of daysResponse) {
    if (day.slots.length) {
      const time = day.slots[0];
      nextAvailable = {
        date: day.date,
        time,
        dateTime: `${day.date}T${time}`,
      };
      break;
    }
  }

  return NextResponse.json({
    timezone: settings?.timezone ?? CLINIC_TIMEZONE,
    days: daysResponse,
    nextAvailable,
  });
}
