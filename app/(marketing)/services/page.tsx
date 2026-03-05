import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    title: "Stress & nervous system reset",
    description: "Support for busy minds, tension patterns, and fatigue.",
  },
  {
    title: "Pain & mobility",
    description: "Neck, shoulder, back, and joint discomfort.",
  },
  {
    title: "Digestive balance",
    description: "Care for bloating, irregularity, and gut discomfort.",
  },
  {
    title: "Headache support",
    description: "Tension and migraine-friendly acupuncture sessions.",
  },
  {
    title: "Women’s wellness",
    description: "Cycle support, gentle hormonal balance, and self-care guidance.",
  },
  {
    title: "Recovery & resilience",
    description: "Post-illness recovery and seasonal wellness tune-ups.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-16 md:px-8">
      <div className="reveal" data-reveal>
        <p className="text-sm font-semibold text-brand">Services</p>
        <h1 className="text-3xl font-semibold md:text-4xl">Common treatment areas</h1>
        <p className="mt-2 text-base text-slate-600">
          Every plan is customized to your needs. We focus on supportive, grounded care without
          exaggerated claims.
        </p>
      </div>
  <div className="grid gap-4 md:grid-cols-3 reveal" data-reveal>
        {services.map((service) => (
          <Card key={service.title}>
            <CardContent className="space-y-2">
              <p className="text-lg font-semibold">{service.title}</p>
              <p className="text-sm text-slate-600">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
