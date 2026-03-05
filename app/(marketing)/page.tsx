import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ReviewGrid, type Review } from "@/components/reviews/ReviewGrid";
import { NextAvailableInline } from "@/components/schedule/NextAvailableInline";
import { clinicInfo } from "@/lib/clinic";

const services = [
  {
    title: "Stress & sleep support",
    description: "Support for busy minds and gentle nervous system care.",
  },
  {
    title: "Pain management",
    description: "Neck, shoulder, and back tension with careful assessment.",
  },
  {
    title: "Digestive balance",
    description: "Thoughtful acupuncture plans for gut comfort.",
  },
];

const featuredReviews: Review[] = [
  {
    id: "1",
    rating: 5,
    comment: "Calm space and a thoughtful practitioner. I felt heard and supported.",
    display_name: "Sarah M.",
  },
  {
    id: "2",
    rating: 5,
    comment: "Scheduling was easy and the care plan felt very personalized.",
    display_name: "David K.",
  },
  {
    id: "3",
    rating: 5,
    comment: "The most relaxing clinic visit I've had in years.",
    display_name: "Renee L.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20 pb-20">
  <section className="bg-muted reveal" data-reveal>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:px-8">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">Kim&apos;s Acupuncture</p>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              Restorative acupuncture with a calm, clinical approach.
            </h1>
            <p className="text-base text-slate-600">
              A single-doctor clinic focused on gentle care, clear communication, and a scheduling
              experience that respects your time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/schedule">Schedule</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/doctor">Meet Dr. Kim</Link>
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-slate-600">
              <span>45-minute appointments</span>
              <span>Mountain Time</span>
              <span>Mon–Fri, 9–5</span>
            </div>
          </div>
          <Card className="self-center">
            <CardContent className="space-y-4">
              <p className="text-sm font-semibold text-brand">Clinic location</p>
              <p className="text-base font-semibold">{clinicInfo.address}</p>
              <p className="text-sm text-slate-600">{clinicInfo.parking}</p>
              <Button asChild variant="outline" size="sm">
                <Link href="/contact">Get directions</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

  <section className="mx-auto max-w-6xl space-y-6 px-4 md:px-8 reveal" data-reveal>
        <NextAvailableInline />
      </section>

  <section className="mx-auto max-w-6xl space-y-8 px-4 md:px-8 reveal" data-reveal>
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-brand">Services</p>
            <h2 className="text-3xl font-semibold">Care for common concerns</h2>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/services">View all</Link>
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title}>
              <CardContent className="space-y-2">
                <p className="text-lg font-semibold">{service.title}</p>
                <p className="text-sm text-slate-600">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

  <section className="mx-auto max-w-6xl space-y-8 px-4 md:px-8 reveal" data-reveal>
        <div>
          <p className="text-sm font-semibold text-brand">Reviews</p>
          <h2 className="text-3xl font-semibold">Patients feel supported</h2>
        </div>
        <ReviewGrid reviews={featuredReviews} />
        <Button asChild variant="outline" size="sm">
          <Link href="/reviews">Read more reviews</Link>
        </Button>
      </section>

  <section className="mx-auto max-w-6xl space-y-6 px-4 md:px-8 reveal" data-reveal>
        <Card className="bg-brand/5">
          <CardContent className="space-y-4">
            <p className="text-sm font-semibold text-brand">Education</p>
            <h2 className="text-3xl font-semibold">Understand how acupuncture works</h2>
            <p className="text-base text-slate-600">
              Learn about the traditional roots and modern research behind acupuncture, plus what to
              expect during your visit.
            </p>
            <Button asChild size="sm">
              <Link href="/education">Explore education</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
