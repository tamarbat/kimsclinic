import { addMinutes, isBefore, isEqual } from "date-fns";
import { fromZonedTime, toZonedTime } from "date-fns-tz";
import { CLINIC_TIMEZONE, clinicNow, addLeadTime } from "./time";

export const SLOT_MINUTES = 45;
export const CLINIC_OPEN_HOUR = 9;
export const CLINIC_CLOSE_HOUR = 17;
export const LAST_START_HOUR = 16;

export type Slot = {
  startUtc: Date;
  endUtc: Date;
  startLocal: Date;
  endLocal: Date;
};

export const buildClinicLocalDate = (dateISO: string, time = "09:00") => {
  const local = new Date(`${dateISO}T${time}:00`);
  return fromZonedTime(local, CLINIC_TIMEZONE);
};

export const generateSlotsForDate = (dateISO: string) => {
  const slots: Slot[] = [];
  const startUtc = buildClinicLocalDate(dateISO, `${String(CLINIC_OPEN_HOUR).padStart(2, "0")}:00`);
  const lastStartUtc = buildClinicLocalDate(dateISO, `${String(LAST_START_HOUR).padStart(2, "0")}:00`);

  let cursor = startUtc;
  while (isBefore(cursor, addMinutes(lastStartUtc, 1)) || isEqual(cursor, lastStartUtc)) {
    const end = addMinutes(cursor, SLOT_MINUTES);
    slots.push({
      startUtc: cursor,
      endUtc: end,
      startLocal: toZonedTime(cursor, CLINIC_TIMEZONE),
      endLocal: toZonedTime(end, CLINIC_TIMEZONE),
    });
    cursor = addMinutes(cursor, SLOT_MINUTES);
  }

  return slots;
};

export const isSlotWithinLeadTime = (slotLocal: Date, leadMinutes: number) => {
  if (!leadMinutes) return true;
  const leadFrom = addLeadTime(clinicNow(), leadMinutes);
  return isBefore(leadFrom, slotLocal) || isEqual(leadFrom, slotLocal);
};
