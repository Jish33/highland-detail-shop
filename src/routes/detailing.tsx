import { createFileRoute } from "@tanstack/react-router";

import { BookButton, CallButton } from "@/components/site/Actions";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { Container, SectionHeading, SlashList } from "@/components/site/Section";

export const Route = createFileRoute("/detailing")({
  head: () => ({
    meta: [
      { title: "Auto Detailing in Highland, NY | The Detail Shop" },
      {
        name: "description",
        content:
          "Full, interior and exterior detailing for cars, trucks and motorcycles. Wash, clay, polish, steam clean and protect. See exactly what each detail includes.",
      },
      { property: "og:title", content: "Auto Detailing | The Detail Shop" },
      {
        property: "og:description",
        content:
          "Have your vehicle looking brand new. Full, interior and exterior details in Highland, NY.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DetailingPage,
});

const EXTERIOR = [
  "The vehicle is thoroughly washed",
  "Rims, tires and fender wells are thoroughly cleaned",
  "The entire vehicle is clayed and polished",
  "Tires, plastics and trim are dressed and protected",
  "Exterior glass is cleaned",
  "Followed by a variety of sealants to choose from to protect your vehicle",
] as const;

const INTERIOR = [
  "Door jams are cleaned",
  "Rubber and carpet floormats are cleaned",
  "The vehicle is thoroughly vacuumed",
  "Rugs and upholstery are scrubbed and steam cleaned",
  "Leather, plastic and vinyl are cleaned and conditioned",
  "Interior glass is cleaned",
] as const;

const EXTERIOR_EXTRAS = "Additional charges for paint corrections and engine bays.";
const INTERIOR_EXTRAS = "Additional charges for pet hair, sand, mold and odor removal.";

function PackageCard({
  number,
  title,
  summary,
  groups,
  featured = false,
}: {
  number: string;
  title: string;
  summary: string;
  groups: readonly { label?: string; items: readonly string[]; extras: string }[];
  featured?: boolean;
}) {
  return (
    <article
      className={`relative flex flex-col rounded-md border bg-card p-7 sm:p-9 ${featured ? "border-primary/60 shadow-glow lg:col-span-2" : ""}`}
    >
      {featured ? (
        <span className="absolute -top-3 left-7 bg-gradient-primary px-3 py-1 font-display text-sm font-semibold tracking-[0.2em] text-primary-foreground uppercase sm:left-9">
          The complete treatment
        </span>
      ) : null}
      <p className="font-display text-lg font-semibold tracking-[0.3em] text-primary-glow">
        {number}
      </p>
      <h3 className="mt-2 text-5xl">{title}</h3>
      <p className="mt-3 text-muted-foreground">{summary}</p>
      <div className={`mt-7 grid gap-8 ${groups.length > 1 ? "md:grid-cols-2" : ""}`}>
        {groups.map((group) => (
          <div key={group.label ?? title}>
            {group.label ? (
              <h4 className="mb-4 border-b pb-3 text-2xl text-chrome">{group.label}</h4>
            ) : null}
            <SlashList items={group.items} />
            <p className="mt-5 border-l-2 border-primary/60 pl-4 text-[0.95rem] text-muted-foreground">
              {group.extras}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}

function DetailingPage() {
  return (
    <>
      <PageHero
        eyebrow="Detailing"
        title={
          <>
            Have your vehicle <span className="text-gradient-primary">looking brand new</span>
          </>
        }
        lead="We offer a wide variety of services for cars, trucks and motorcycles. Our services are state of the art, with the newest products and equipment to help maintain the new car look."
        image="detail-gt500"
        imageAlt="Detailed Shelby GT500 with blue stripes in the shop's lot"
      >
        <BookButton />
        <CallButton />
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="What's included" title="Pick your detail">
            <p>
              We have provided our customers with the highest quality work for over 30 years. Here
              is exactly what goes into each one.
            </p>
          </SectionHeading>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <PackageCard
              featured
              number="01"
              title="Full detail"
              summary="Inside and out, door jams included."
              groups={[
                {
                  label: "Exterior includes",
                  items: [
                    "The vehicle is thoroughly washed, including door jams",
                    ...EXTERIOR.slice(1),
                  ],
                  extras: EXTERIOR_EXTRAS,
                },
                {
                  label: "Interior includes",
                  items: INTERIOR.slice(1),
                  extras: INTERIOR_EXTRAS,
                },
              ]}
            />
            <PackageCard
              number="02"
              title="Interior"
              summary="A deep clean for everything you touch."
              groups={[{ items: INTERIOR, extras: INTERIOR_EXTRAS }]}
            />
            <PackageCard
              number="03"
              title="Exterior"
              summary="Washed, clayed, polished and sealed."
              groups={[{ items: EXTERIOR, extras: EXTERIOR_EXTRAS }]}
            />
          </div>
        </Container>
      </section>

      <section className="relative border-y bg-surface py-20 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-pinstripe" />
        <Container className="relative">
          <SectionHeading eyebrow="Real results" title="Scrubbed and steam cleaned" />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <BeforeAfter
              before="detail-tacoma-front-before"
              after="detail-tacoma-front-after"
              title="Front seats and floormats"
              enlargeable
            />
            <BeforeAfter
              before="detail-rear-seats-before"
              after="detail-rear-seats-after"
              title="Rear seats and floor"
              enlargeable
            />
            <BeforeAfter
              before="detail-raptor-before"
              after="detail-raptor-after"
              title="Road grime, gone"
              enlargeable
            />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="aspect-[4/3] overflow-hidden rounded-md border sm:col-span-2 lg:col-span-1 lg:aspect-[3/4]">
              <Photo
                name="detail-gmc-denali"
                alt="Detailed white GMC Sierra Denali HD pickup"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-md border lg:aspect-[3/4]">
              <Photo
                name="detail-black-mercedes-amg"
                alt="Detailed black Mercedes-AMG sedan inside the shop"
                sizes="(min-width: 1024px) 33vw, 50vw"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-md border lg:aspect-[3/4]">
              <Photo
                name="detail-porsche-911"
                alt="Detailed black Porsche 911 Turbo S outside the shop"
                sizes="(min-width: 1024px) 33vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title="Book your detail" />
    </>
  );
}
