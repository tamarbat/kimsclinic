import Link from "next/link";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { clinicInfo } from "@/lib/clinic";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-16 md:px-8">
      <div className="reveal" data-reveal>
        <p className="text-sm font-semibold text-brand">Contact</p>
        <h1 className="text-3xl font-semibold md:text-4xl">Visit the clinic</h1>
        <p className="mt-2 text-base text-slate-600">
          We&apos;re located in downtown Denver with easy parking nearby.
        </p>
      </div>
  <div className="grid gap-6 md:grid-cols-2 reveal" data-reveal>
        <Card>
          <CardContent className="space-y-3">
            <p className="text-lg font-semibold">Clinic details</p>
            <p className="text-sm text-slate-600">{clinicInfo.address}</p>
            <p className="text-sm text-slate-600">{clinicInfo.hours}</p>
            <p className="text-sm text-slate-600">{clinicInfo.parking}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-3">
            <p className="text-lg font-semibold">Get in touch</p>
            <Button asChild variant="outline" size="sm" className="w-full">
              <Link href={`tel:${clinicInfo.phone}`}>Call {clinicInfo.phone}</Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="w-full">
              <Link href={`sms:${clinicInfo.sms}`}>Text {clinicInfo.sms}</Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="w-full">
              <Link href={`mailto:${clinicInfo.email}`}>Email {clinicInfo.email}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
  <Card className="bg-muted reveal" data-reveal>
        <CardContent className="space-y-3">
          <p className="text-lg font-semibold">Map</p>
          <p className="text-sm text-slate-600">Embedded map placeholder. Add your map embed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
