import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NextAvailableInline } from "@/components/schedule/NextAvailableInline";

export default function DoctorPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-16 md:px-8">
      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] reveal" data-reveal>
        <Card className="h-full">
          <CardContent className="flex h-full flex-col items-center justify-center text-center">
            <div className="h-48 w-48 rounded-full bg-brand/10" />
            <p className="mt-4 text-sm text-slate-500">Portrait placeholder</p>
          </CardContent>
        </Card>
        <div className="space-y-4">
          <p className="text-sm font-semibold text-brand">Dr. Hyeon Joo Kim, L.Ac., N.C.C.A.O.M</p>
          <h1 className="text-3xl font-semibold md:text-4xl">A calm, evidence-informed approach</h1>
          <p className="text-base text-slate-600">
            Dr. Kim blends traditional East Asian medicine with modern clinical insight. Her focus
            is on clear communication, gentle techniques, and creating a grounded experience for
            every patient.
          </p>
          <div className="grid gap-3 text-sm text-slate-600">
            <p>Doctor of Acupuncture & Chinese Medicine</p>
            <p>Colorado Board Licensed Acupuncturist</p>
            <p>10+ years of clinical practice</p>
          </div>
          <Button asChild size="lg">
            <Link href="/schedule">Schedule with Dr. Kim</Link>
          </Button>
        </div>
      </div>

  <div className="grid gap-6 md:grid-cols-2 reveal" data-reveal>
        <Card>
          <CardContent className="space-y-3">
            <p className="text-lg font-semibold">My approach</p>
            <p className="text-sm text-slate-600">
              Sessions are tailored to your goals, with time built in for questions and gentle
              education. We focus on a steady pace that supports your nervous system.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-3">
            <p className="text-lg font-semibold">What to expect</p>
            <p className="text-sm text-slate-600">
              Arrive a few minutes early, settle in with a short intake conversation, and enjoy a
              45-minute treatment in a quiet room with soft lighting.
            </p>
          </CardContent>
        </Card>
      </div>

  <Card className="bg-brand/5 reveal" data-reveal>
        <CardContent className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-semibold text-brand">Ready to book?</p>
            <p className="text-lg font-semibold">See the next available appointment.</p>
          </div>
          <NextAvailableInline />
          <Button asChild size="lg">
            <Link href="/schedule">Schedule now</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
