"use client";

import { addMonths, format, isAfter, isBefore, isEqual, isWeekend } from "date-fns";
import { useEffect, useMemo, useRef, useState } from "react";

import { Calendar } from "@/components/schedule/Calendar";
import { NextAvailableCard } from "@/components/schedule/NextAvailableCard";
import { SlotList } from "@/components/schedule/SlotList";
import { BookingSheetModal } from "@/components/schedule/BookingSheetModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { clinicTodayISO, formatClinicDateTime, parseClinicLocalDateTime } from "@/lib/time";
import { generateSlotsForDate } from "@/lib/slots";

interface AvailabilityDay {
  date: string;
  slots: string[];
}

interface AvailabilityResponse {
  timezone: string;
  days: AvailabilityDay[];
  nextAvailable?: {
    date: string;
    time: string;
    dateTime: string;
  } | null;
}

const findNextAvailableFromDays = (days: AvailabilityDay[]) => {
  const now = new Date();
  for (const day of days) {
    for (const time of day.slots) {
      const slotDate = parseClinicLocalDateTime(`${day.date}T${time}`);
      if (isAfter(slotDate, now)) {
        return { date: day.date, time, dateTime: `${day.date}T${time}` };
      }
    }
  }
  return null;
};

export const ScheduleClient = () => {
  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingStatus, setBookingStatus] = useState<"idle" | "loading" | "success">("idle");
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [month, setMonth] = useState(new Date());
  const [formKey, setFormKey] = useState(0);
  const slotsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const start = clinicTodayISO();
        const response = await fetch(`/api/availability?start=${start}&days=30`);
        if (!response.ok) {
          setAvailability({ timezone: "America/Denver", days: [], nextAvailable: null });
          return;
        }
        const data = (await response.json()) as AvailabilityResponse;
        const nextAvailable = data.nextAvailable ?? findNextAvailableFromDays(data.days ?? []);
        setAvailability({ ...data, nextAvailable });
        if (nextAvailable?.date) {
          setSelectedDate(nextAvailable.date);
          setMonth(new Date(nextAvailable.date));
        }
      } catch (error) {
        console.error("Availability fetch failed", error);
        setAvailability({ timezone: "America/Denver", days: [], nextAvailable: null });
      }
    };
    fetchAvailability();
  }, []);

  const availableDates = useMemo(() => {
    if (!availability) return new Set<string>();
    return new Set(availability.days.filter((day) => day.slots.length).map((day) => day.date));
  }, [availability]);

  const selectedDay = availability?.days.find((day) => day.date === selectedDate);
  const fallbackSlots = useMemo(() => {
    if (!selectedDate) return [] as string[];
    if (availability?.days.length) return [] as string[];
    if (isWeekend(new Date(selectedDate))) return [] as string[];
    return generateSlotsForDate(selectedDate).map((slot) => format(slot.startLocal, "HH:mm"));
  }, [availability?.days.length, selectedDate]);
  const displayedSlots = selectedDay?.slots?.length ? selectedDay.slots : fallbackSlots;
  const isSlotPast = (dateISO: string, time: string) => {
    const slotDate = parseClinicLocalDateTime(`${dateISO}T${time}`);
    const now = new Date();
    return isBefore(slotDate, now) || isEqual(slotDate, now);
  };
  const filteredSlots = selectedDate
    ? displayedSlots.filter((slot) => !isSlotPast(selectedDate, slot))
    : [];
  const nextAvailableLabel = availability?.nextAvailable
    ? formatClinicDateTime(parseClinicLocalDateTime(availability.nextAvailable.dateTime))
    : "Check back soon";

  const handleConfirm = async (payload: {
    fullName: string;
    confirmationMethod: "sms" | "email";
    phone?: string;
    email?: string;
    honeypot?: string;
  }) => {
    if (!selectedDate || !selectedSlot) return;
    setBookingStatus("loading");
    setBookingError(null);

    const response = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slotStartLocal: `${selectedDate}T${selectedSlot}`,
        ...payload,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      setBookingError(errorData.message ?? "Unable to confirm the appointment.");
      setBookingStatus("idle");
      return;
    }

    setBookingStatus("success");
    setBookingOpen(false);
  };

  if (!availability) {
    return <p className="text-sm text-slate-600">Loading availability...</p>;
  }

  return (
    <div className="space-y-8">
      <NextAvailableCard
        label={nextAvailableLabel}
        onViewDay={() => {
          if (!availability?.nextAvailable?.date) return;
          setSelectedDate(availability.nextAvailable.date);
          slotsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_1.6fr]">
  <div className="space-y-4" ref={slotsRef}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Month</p>
              <p className="text-lg font-semibold">{format(month, "MMMM yyyy")}</p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMonth((prev) => addMonths(prev, -1))}
              >
                Prev
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setMonth((prev) => addMonths(prev, 1))}
              >
                Next
              </Button>
            </div>
          </div>
          <Calendar
            month={month}
            selectedDate={selectedDate}
            availableDates={availableDates}
            minDateISO={clinicTodayISO()}
            onSelect={(dateISO) => {
              setSelectedDate(dateISO);
              setMonth(new Date(dateISO));
            }}
          />
          <p className="text-xs text-slate-500">All times shown in Mountain Time.</p>
        </div>

        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Selected day</p>
                  <p className="text-lg font-semibold">
                    {selectedDate ? format(new Date(selectedDate), "EEEE, MMM d") : "Select a day"}
                  </p>
                </div>
                <Badge variant="secondary">45 min</Badge>
              </div>
              {filteredSlots.length ? (
                <SlotList
                  slots={filteredSlots}
                  isDisabled={(slot) => (selectedDate ? isSlotPast(selectedDate, slot) : true)}
                  onSelect={(slot) => {
                    setSelectedSlot(slot);
                    setBookingStatus("idle");
                    setBookingError(null);
                    setFormKey((prev) => prev + 1);
                    setBookingOpen(true);
                  }}
                />
              ) : (
                <p className="text-sm text-slate-500">No appointments available for this day.</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <BookingSheetModal
        key={formKey}
        open={bookingOpen}
        slotLabel={
          selectedSlot && selectedDate
            ? `${format(new Date(selectedDate), "EEE, MMM d")} at ${selectedSlot} MT`
            : null
        }
        onClose={() => {
          setBookingOpen(false);
          setBookingStatus("idle");
        }}
        onConfirm={handleConfirm}
        loading={bookingStatus === "loading"}
        error={bookingError}
      />

      {bookingStatus === "success" && selectedDate && selectedSlot ? (
        <Card className="bg-brand/5">
          <CardContent className="space-y-2">
            <p className="text-lg font-semibold">You&apos;re booked!</p>
            <p className="text-sm text-slate-600">
              Appointment confirmed for {selectedDate} at {selectedSlot} MT. We&apos;ve sent your
              confirmation via your chosen method.
            </p>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
};
