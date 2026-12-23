import { createFileRoute } from "@tanstack/react-router";

import { BookButton, CallButton } from "@/components/site/Actions";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PaintCorrectionComparison } from "@/components/site/PaintCorrectionComparison";
import { Photo } from "@/components/site/Photo";
import { Container, SectionHeading } from "@/components/site/Section";
import type { PhotoName } from "@/lib/photos";

export const Route = createFileRoute("/paint-correction")({
  head: () => ({
    meta: [
      { title: "Paint Correction in Highland, NY | The Detail Shop" },
      {
        name: "description",
        content:
          "Remove swirls, scratches, fading, buffer trails and water spots. Up to 3 steps of paint correction for a better than new finish.",
      },
      { property: "og:title", content: "Paint Correction | The Detail Shop" },
      {
        property: "og:description",
        content: "Remove scratches and swirls from your vehicle and bring back the gloss.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PaintCorrectionPage,
});

const REMOVED = ["Swirls", "Scratches", "Fading", "Buffer trails", "Water spots"] as const;

const FINISHED: readonly { image: PhotoName; alt: string }[] = [
  { image: "correction-bmw-m3", alt: "Paint corrected white BMW E30 M3 in the shop" },
  { image: "correction-ferrari", alt: "Paint corrected black Ferrari" },
  { image: "correction-ram", alt: "Paint corrected black Ram pickup" },
  { image: "correction-trike", alt: "Paint corrected black Harley-Davidson trike" },
  { image: "correction-lexus", alt: "Paint corrected black Lexus sedan" },
  { image: "correction-f250", alt: "Paint corrected black Ford Super Duty" },
];

function PaintCorrectionPage() {
  return (
    <>
      <PageHero
        eyebrow="Paint correction"
        title={
          <>
            Remove scratches <span className="text-gradient-primary">&amp; swirls</span>
          </>
        }
        lead="Paint corrections are the process of removing imperfections from your vehicle's paint. It can enhance your paint's gloss to a better than new finish."
        image="correction-charger"
        imageAlt="Black Dodge Charger with a mirror finish after paint correction"
      >
        <BookButton />
        <CallButton />
      </PageHero>

      <PaintCorrectionComparison />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="What we remove" title="Every inch, perfected">
              <p>
                We use a variety of different buffer sizes and pads to make sure every inch of the
                paint is perfected.
              </p>
            </SectionHeading>
            <ul className="mt-9 flex flex-wrap gap-2.5">
              {REMOVED.map((item) => (
                <li
                  key={item}
                  className="border bg-card px-4 py-2 font-display text-xl font-bold tracking-wide uppercase italic"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md border bg-card p-7 sm:p-9">
            <p className="eyebrow">How deep we go</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Up to 3 steps</h2>
            <p className="mt-4 text-muted-foreground">
              Paint corrections can have up to 3 steps, which depend on how severe your paint is.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-2" aria-hidden="true">
              {[1, 2, 3].map((step) => (
                <div key={step}>
                  <div
                    className="h-1.5 -skew-x-12 bg-gradient-primary"
                    style={{ opacity: 0.35 + step * 0.2 }}
                  />
                  <p className="mt-3 font-display text-5xl leading-none font-extrabold text-chrome italic">
                    {step}
                  </p>
                  <p className="font-display text-sm font-semibold tracking-[0.25em] text-primary-glow uppercase">
                    Step
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="relative border-y bg-surface py-20 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-pinstripe" />
        <Container className="relative">
          <SectionHeading eyebrow="Real results" title="Same panel, same sun">
            <p>Look at the light. Hazy and scattered before, one clean point after.</p>
          </SectionHeading>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            <BeforeAfter before="hood-before" after="hood-after" title="Hood" />
            <BeforeAfter
              before="quarter-panel-before"
              after="quarter-panel-after"
              title="Rear quarter panel"
            />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Corrected" title="This is what paint correction does" />
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {FINISHED.map((item) => (
              <div key={item.image} className="aspect-[3/4] overflow-hidden rounded-md border">
                <Photo name={item.image} alt={item.alt} sizes="(min-width: 1024px) 33vw, 50vw" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Bring back the gloss" />
    </>
  );
}
