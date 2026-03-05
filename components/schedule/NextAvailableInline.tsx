"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { isAfter } from "date-fns";

import { Button } from "@/components/ui/button";
import { clinicTodayISO, formatClinicDateTime, parseClinicLocalDateTime } from "@/lib/time";

interface AvailabilityDay {
  date: string;
  slots: string[];
}

interface AvailabilityResponse {
  days: AvailabilityDay[];
  nextAvailable?: {
    dateTime: string;
  } | null;
}

export const NextAvailableInline = () => {
  const [label, setLabel] = useState<string>("Loading...");

  useEffect(() => {
    const load = async () => {
      try {
        const start = clinicTodayISO();
        const response = await fetch(`/api/availability?start=${start}&days=30`);
        if (!response.ok) {
          setLabel("Please call for availability");
          return;
        }
        const data = (await response.json()) as AvailabilityResponse;
        const fallbackNextAvailable = data?.days?.length
          ? data.days.reduce<null | { date: string; time: string }>((result, day) => {
              if (result) return result;
              for (const time of day.slots ?? []) {
                const slotDate = parseClinicLocalDateTime(`${day.date}T${time}`);
                if (isAfter(slotDate, new Date())) {
                  return { date: day.date, time };
                }
              }
              return null;
            }, null)
          : null;
        const nextDateTime =
          data?.nextAvailable?.dateTime ??
          (fallbackNextAvailable ? `${fallbackNextAvailable.date}T${fallbackNextAvailable.time}` : null);
        if (nextDateTime) {
          setLabel(formatClinicDateTime(parseClinicLocalDateTime(nextDateTime)));
          return;
        }
        setLabel("Please call for availability");
      } catch (error) {
        console.error("Next available fetch failed", error);
        setLabel("Please call for availability");
      }
    };
    load();
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-muted px-6 py-4">
      <div>
        <p className="text-sm font-semibold text-brand">Next Available</p>
        <p className="text-lg font-semibold">{label}</p>
      </div>
      <Button asChild size="sm">
        <Link href="/schedule">Schedule</Link>
      </Button>
    </div>
  );
};
