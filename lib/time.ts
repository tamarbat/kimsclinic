import { addMinutes, isAfter } from "date-fns";
import { formatInTimeZone, fromZonedTime, toZonedTime } from "date-fns-tz";

export const CLINIC_TIMEZONE = "America/Denver";

export const toClinicZonedTime = (date: Date) =>
  toZonedTime(date, CLINIC_TIMEZONE);

export const fromClinicLocalToUtc = (localDate: Date) =>
  fromZonedTime(localDate, CLINIC_TIMEZONE);

export const formatClinicDateTime = (date: Date, fmt = "EEE MMM d, h:mm a z") =>
  formatInTimeZone(date, CLINIC_TIMEZONE, fmt);

export const formatClinicDate = (date: Date, fmt = "EEEE, MMM d") =>
  formatInTimeZone(date, CLINIC_TIMEZONE, fmt);

export const formatClinicTime = (date: Date, fmt = "h:mm a") =>
  formatInTimeZone(date, CLINIC_TIMEZONE, fmt);

export const clinicNow = () => toClinicZonedTime(new Date());

export const addLeadTime = (date: Date, minutes: number) => addMinutes(date, minutes);

export const isAfterLeadTime = (candidate: Date, leadFrom: Date) =>
  isAfter(candidate, leadFrom);

export const parseClinicLocalDateTime = (localDateTime: string) =>
  fromZonedTime(new Date(`${localDateTime}:00`), CLINIC_TIMEZONE);

export const clinicTodayISO = () =>
  formatInTimeZone(new Date(), CLINIC_TIMEZONE, "yyyy-MM-dd");
