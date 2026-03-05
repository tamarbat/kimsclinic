"use client";

import { addDays, endOfMonth, format, isWeekend, startOfMonth, startOfWeek } from "date-fns";
import { useMemo } from "react";

import { cn } from "@/lib/utils";

interface CalendarProps {
  month: Date;
  selectedDate: string | null;
  availableDates: Set<string>;
  minDateISO: string;
  onSelect: (dateISO: string) => void;
}

export const Calendar = ({ month, selectedDate, availableDates, minDateISO, onSelect }: CalendarProps) => {
  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { weekStartsOn: 0 });
    const end = endOfMonth(month);
    const grid: Date[] = [];
    let cursor = start;
    while (cursor <= end || grid.length % 7 !== 0) {
      grid.push(cursor);
      cursor = addDays(cursor, 1);
    }
    return grid;
  }, [month]);

  return (
    <div className="rounded-3xl border border-border bg-white p-4">
      <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-7 gap-2">
        {days.map((day) => {
          const dateISO = format(day, "yyyy-MM-dd");
          const isSelected = selectedDate === dateISO;
          const isAvailable = availableDates.has(dateISO);
          const isPast = dateISO < minDateISO;
          const isWeekendDay = isWeekend(day);
          const isDisabled = isPast || isWeekendDay;
          return (
            <button
              key={dateISO}
              type="button"
              onClick={() => {
                if (isDisabled) return;
                onSelect(dateISO);
              }}
              disabled={isDisabled}
              aria-disabled={isDisabled}
              className={cn(
                "h-11 w-11 rounded-full text-sm font-semibold transition",
                isSelected && "bg-brand text-white",
                !isSelected && isAvailable && !isWeekendDay &&
                  "bg-brand text-black font-extrabold shadow-lg ring-2 ring-black/80 hover:scale-105 hover:bg-brand/90 hover:ring-black",
                !isSelected && (!isAvailable || isWeekendDay) &&
                  "text-slate-400 hover:text-foreground hover:bg-slate-100 hover:shadow-sm",
                isDisabled &&
                  "cursor-not-allowed text-slate-300 hover:text-slate-300 hover:bg-transparent hover:shadow-none"
              )}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>
    </div>
  );
};
