import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

export default function EducationPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-16 md:px-8">
      <div className="reveal" data-reveal>
        <p className="text-sm font-semibold text-brand">Education</p>
        <h1 className="text-3xl font-semibold md:text-4xl">Understanding acupuncture</h1>
        <p className="mt-2 text-base text-slate-600">
          A balanced overview of traditional foundations and modern interpretations.
        </p>
      </div>

  <Card className="reveal" data-reveal>
        <CardContent className="space-y-4">
          <h2 className="text-xl font-semibold">What acupuncture is</h2>
          <p className="text-sm text-slate-600">
            Acupuncture is a component of East Asian medicine that uses very fine needles to
            stimulate specific points on the body. These points align with networks traditionally
            called meridians.
          </p>
        </CardContent>
      </Card>

  <Card className="reveal" data-reveal>
        <CardContent className="space-y-4">
          <h2 className="text-xl font-semibold">How it works</h2>
          <p className="text-sm text-slate-600">
            Traditionally, acupuncture supports the flow of energy and balance within the body.
            Modern research explores its effects on nervous system regulation, circulation, and
            local tissue response.
          </p>
        </CardContent>
      </Card>

  <Card className="reveal" data-reveal>
        <CardContent className="space-y-4">
          <h2 className="text-xl font-semibold">Safety</h2>
          <p className="text-sm text-slate-600">
            We use single-use, sterile needles and maintain a calm, clinical setting. Most patients
            feel relaxed during treatment.
          </p>
        </CardContent>
      </Card>

  <Card className="reveal" data-reveal>
        <CardContent className="space-y-4">
          <h2 className="text-xl font-semibold">What to expect</h2>
          <p className="text-sm text-slate-600">
            Each visit includes time to discuss your goals, followed by a 45-minute treatment in a
            quiet room.
          </p>
        </CardContent>
      </Card>

  <div className="reveal" data-reveal>
        <h2 className="text-2xl font-semibold">FAQ</h2>
        <Accordion type="single" collapsible className="mt-4">
          <AccordionItem value="pain">
            <AccordionTrigger>Does it hurt?</AccordionTrigger>
            <AccordionContent>
              Most people feel a brief sensation or gentle heaviness. Treatments are designed to be
              comfortable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="sessions">
            <AccordionTrigger>How many sessions will I need?</AccordionTrigger>
            <AccordionContent>
              It varies based on your goals. We&apos;ll discuss a plan that feels realistic and
              sustainable.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="safe">
            <AccordionTrigger>Is it safe?</AccordionTrigger>
            <AccordionContent>
              Yes. Licensed acupuncturists use sterile, single-use needles and follow state safety
              standards.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
