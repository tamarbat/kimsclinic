export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-16 md:px-8">
      <div className="reveal" data-reveal>
        <p className="text-sm font-semibold text-brand">Privacy</p>
        <h1 className="text-3xl font-semibold md:text-4xl">Privacy policy</h1>
      </div>
  <p className="text-sm text-slate-600 reveal" data-reveal>
        We collect only the information needed to confirm your appointment: your name and a phone
        number or email address. This information is used solely for scheduling and appointment
        confirmations.
      </p>
  <p className="text-sm text-slate-600 reveal" data-reveal>
        We do not sell or share your information with third parties. You may request updates or
        deletion of your contact details by contacting the clinic directly.
      </p>
    </div>
  );
}
