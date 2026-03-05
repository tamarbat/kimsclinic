import { ScheduleClient } from "@/components/schedule/ScheduleClient";

export default function SchedulePage() {
  return (
    <div className="bg-muted/40">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-16 md:px-8 reveal" data-reveal>
        <div>
          <p className="text-sm font-semibold text-brand">Schedule</p>
          <h1 className="text-3xl font-semibold md:text-4xl">Book your appointment</h1>
          <p className="mt-2 text-base text-slate-600">
            Choose a day and time that works for you. Appointments are 45 minutes.
          </p>
        </div>
        <ScheduleClient />
      </div>
    </div>
  );
}
