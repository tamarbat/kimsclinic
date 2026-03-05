import Link from "next/link";

import { clinicInfo } from "@/lib/clinic";

export const Footer = () => (
  <footer className="border-t border-border bg-muted">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
      <div>
        <p className="text-lg font-semibold">Kim&apos;s Acupuncture</p>
        <p className="mt-2 text-sm text-slate-600">
          Calm, thoughtful acupuncture care in the heart of Denver.
        </p>
        <p className="mt-4 text-sm text-slate-600">{clinicInfo.address}</p>
      </div>
      <div className="space-y-2 text-sm">
        <p className="font-semibold">Contact</p>
        <p>{clinicInfo.phone}</p>
        <p>{clinicInfo.email}</p>
        <p className="text-slate-600">{clinicInfo.hours}</p>
      </div>
      <div className="space-y-2 text-sm">
        <p className="font-semibold">Clinic</p>
        <Link href="/privacy" className="block text-slate-600 hover:text-foreground">
          Privacy
        </Link>
        <Link href="/terms" className="block text-slate-600 hover:text-foreground">
          Terms
        </Link>
        <Link href="/contact" className="block text-slate-600 hover:text-foreground">
          Contact
        </Link>
      </div>
    </div>
  </footer>
);
