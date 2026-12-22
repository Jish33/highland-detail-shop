import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CalendarCheck,
  CloudSun,
  Droplets,
  Hourglass,
  ShowerHead,
  Sparkles,
  SprayCan,
  type LucideIcon,
} from "lucide-react";

import { CallButton } from "@/components/site/Actions";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Container, SlashList } from "@/components/site/Section";

export const Route = createFileRoute("/ceramic-coating_/aftercare-instructions")({
  head: () => ({
    meta: [
      { title: "Ceramic Coating Aftercare Instructions | The Detail Shop" },
      {
        name: "description",
        content:
          "How to care for your Gliptone ceramic coating: curing period, washing, drying, maintenance products, decontamination and yearly inspections.",
      },
      { property: "og:title", content: "Ceramic Coating Aftercare | The Detail Shop" },
      {
        property: "og:description",
        content:
          "Simple maintenance steps that keep your ceramic coating glossy, hydrophobic and durable for years.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AftercarePage,
});

const STEPS: readonly {
  icon: LucideIcon;
  title: string;
  when?: string;
  points: readonly string[];
  avoid?: readonly string[];
}[] = [
  {
    icon: Hourglass,
    title: "Curing period",
    when: "First 7 days",
    points: [
      "The vehicle cannot get wet for 24 hours after the coating is applied.",
      "Allow the ceramic coating to fully cure for at least 7 days after application before washing with soap or other chemicals.",
      "If the car gets dirty or wet, use a soft microfiber towel to gently blot (not wipe) the surface.",
      "It is best to keep the vehicle indoors or covered if possible.",
    ],
  },
  {
    icon: ShowerHead,
    title: "Washing",
    when: "Every week",
    points: [
      "Use a pH-neutral car soap. Harsh soaps can degrade the coating.",
      "Use the two-bucket method (one for soapy water, one for rinse) to minimize swirl marks.",
      "Use high-quality microfiber mitts and drying towels.",
      "Foam cannon pre-wash, if possible, to reduce surface contact.",
      "Wash from the top down, leaving the dirtiest parts of the car for last.",
      "Wash every week, even if it looks clean, to prevent contamination build-up.",
    ],
    avoid: [
      "Automatic car washes, especially brush-style. They can scratch and swirl your vehicle's paint, leaving it looking dull, and deteriorate the coating's longevity.",
      "Washing in direct sunlight, to minimize streaking and water spotting.",
      "Dish soap or any degreasing agents. They shouldn't be necessary if you keep your vehicle clean.",
      "Dirty towels or sponges that can scratch the coating.",
    ],
  },
  {
    icon: Droplets,
    title: "Drying",
    points: [
      "Use a soft microfiber drying towel or air blower.",
      "Don't let the vehicle air dry, to prevent water spotting.",
    ],
  },
  {
    icon: SprayCan,
    title: "Maintenance products",
    when: "Every 4–6 weeks",
    points: [
      "Use ceramic coating-safe detail sprays or SiO₂-infused spray sealants to boost hydrophobicity and gloss.",
    ],
  },
  {
    icon: Sparkles,
    title: "Decontamination",
    when: "Every 6 months",
    points: [
      "Use a coating-safe iron remover to eliminate embedded contaminants.",
      "Avoid using clay bars unless necessary, as they can mar the coating. If needed, use a very fine-grade clay with plenty of lubrication.",
      "It is best to avoid polishing your paint unless it is absolutely necessary.",
    ],
  },
  {
    icon: CloudSun,
    title: "Environmental factors",
    points: [
      "Park in shaded or covered areas when possible.",
      "Avoid parking under trees to prevent sap or bird droppings.",
      "Remove bird droppings, bug splatter and tree sap ASAP. They can etch the coating and clear coat.",
    ],
  },
  {
    icon: CalendarCheck,
    title: "Professional inspection",
    when: "Every 6–12 months",
    points: [
      "Annual inspections are the recommended process for ensuring the coating is maintained and care for the vehicle is properly executed.",
      "Consider a ceramic coating topper or inspection from your detailer every 6–12 months.",
    ],
  },
];

function AftercarePage() {
  return (
    <>
      <PageHero
        eyebrow="Ceramic coating · Aftercare"
        title={
          <>
            Keep that coating <span className="text-gradient-primary">at its best</span>
          </>
        }
        lead="Congratulations on protecting your vehicle with Gliptone's Ceramic Coating! While these coatings are highly durable, they are not maintenance-free. A few simple steps will keep the gloss, hydrophobicity and durability going for years."
        image="ceramic-water-beading"
        imageAlt="Water beading on a ceramic coated hood"
      />

      <section className="py-16 sm:py-24">
        <Container className="max-w-4xl">
          <Link
            to="/ceramic-coating"
            className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-wider text-muted-foreground uppercase hover:text-foreground"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to ceramic coating
          </Link>

          <ol className="mt-10 space-y-6">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-5 rounded-md border bg-card p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-8 sm:p-9"
              >
                <div className="flex items-center gap-4 sm:flex-col sm:items-start">
                  <span className="font-display text-6xl leading-none font-extrabold text-chrome italic tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <step.icon aria-hidden="true" className="size-7 text-primary-glow" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-4xl">{step.title}</h2>
                    {step.when ? (
                      <span className="bg-gradient-primary px-2.5 py-1 font-display text-sm font-semibold tracking-[0.2em] text-primary-foreground uppercase">
                        {step.when}
                      </span>
                    ) : null}
                  </div>
                  <SlashList items={step.points} className="mt-5 text-foreground/90" />
                  {step.avoid ? (
                    <div className="mt-7 border-l-2 border-destructive pl-5">
                      <h3 className="text-2xl text-destructive">Avoid</h3>
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground marker:text-destructive">
                        {step.avoid.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 rounded-md border border-primary/50 bg-surface p-7 sm:p-9">
            <h2 className="text-4xl">Questions about maintenance?</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              By following these guidelines, you'll keep your Gliptone Ceramic Coating in top
              condition, ensuring your car stays glossy, protected and easy to clean for years to
              come. If you need further assistance, please feel free to reach out. We're here to
              help you get the most out of your investment.
            </p>
            <div className="mt-6">
              <CallButton />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title="Due for an inspection?" text="Book a coating check-up or topper online." />
    </>
  );
}
