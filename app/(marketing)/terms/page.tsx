export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-16 md:px-8">
      <div className="reveal" data-reveal>
        <p className="text-sm font-semibold text-brand">Terms</p>
        <h1 className="text-3xl font-semibold md:text-4xl">Terms of service</h1>
      </div>
  <p className="text-sm text-slate-600 reveal" data-reveal>
        Appointments are reserved once confirmed. If you need to reschedule, please call or text
        the clinic at least 24 hours in advance so we can offer the slot to another patient.
      </p>
  <p className="text-sm text-slate-600 reveal" data-reveal>
        This site provides scheduling convenience only and does not collect medical history or
        protected health information. Treatment discussions occur in person during your visit.
      </p>
    </div>
  );
}
