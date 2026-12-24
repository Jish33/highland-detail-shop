import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";

import {
  BeforeAfter,
  BookButton,
  Button,
  CallButton,
  CeramicCoatingAnimation,
  Container,
  CtaBand,
  HoursList,
  OpenStatus,
  PageHero,
  PaintCorrectionComparison,
  Photo,
  SectionHeading,
  SlashList,
} from "@/index";

export const Route = createFileRoute("/showcase")({
  head: () => ({
    meta: [
      { title: "The Detail Shop — Design system showcase" },
      {
        name: "description",
        content:
          "Preview-only page showing the reusable pieces of The Detail Shop design system: buttons, photo frames, before and after comparisons, the coating demonstration and opening hours.",
      },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "The Detail Shop — Design system showcase" },
      {
        property: "og:description",
        content:
          "Every reusable piece of The Detail Shop design system, rendered live from the library itself.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Showcase,
});

/** A labelled specimen frame: the piece on top, the name you would write underneath. */
function Specimen({
  name,
  role,
  children,
  className,
}: {
  name: string;
  role: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-md border bg-card p-5 ${className ?? ""}`}>
      <div className="flex min-h-14 flex-wrap items-center gap-3">{children}</div>
      <p className="mt-4 font-mono text-xs text-primary-glow">{name}</p>
      <p className="mt-1 text-xs text-muted-foreground">{role}</p>
    </div>
  );
}

function Band({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <section className="border-b bg-background py-16 sm:py-20">
      <Container>
        <SectionHeading eyebrow={eyebrow} title={title}>
          <p>{lead}</p>
        </SectionHeading>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  );
}

function Showcase() {
  return (
    <>
      <PageHero
        eyebrow="Design system"
        title={
          <>
            The shop, <span className="text-chrome">piece by piece</span>
          </>
        }
        lead="Every reusable part of The Detail Shop site, rendered live from the library itself so you can check it works before anything borrows it."
        image="hero-camaro-rain"
        imageAlt="Gray Chevrolet Camaro ZL1 glistening with fine rain droplets beside the chrome Detail Shop crest"
      >
        <BookButton />
        <CallButton />
      </PageHero>

      <div className="border-b bg-surface">
        <Container className="py-4">
          <p className="text-sm text-muted-foreground">
            Preview-only page for the library author. It is not linked from the visitor navigation and
            is not shipped to projects that attach this design system.
          </p>
        </Container>
      </div>

      <Band
        eyebrow="Actions"
        title="Buttons"
        lead="The shop's two calls to action, plus every button style and size the theme ships."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Specimen name="BookButton" role="Primary call to action, opens the booking page">
            <BookButton />
          </Specimen>
          <Specimen name="CallButton" role="Secondary call to action, dials the shop">
            <CallButton />
          </Specimen>
          <Specimen name="Button variant=&quot;hero&quot;" role="Gradient action used inside the site">
            <Button variant="hero">Hero</Button>
          </Specimen>
          <Specimen name="Button variant=&quot;chrome&quot;" role="Polished outline action">
            <Button variant="chrome">Chrome</Button>
          </Specimen>
          <Specimen name="Button variant=&quot;default&quot;" role="Solid electric-blue action">
            <Button>Default</Button>
          </Specimen>
          <Specimen name="Button variant=&quot;outline&quot;" role="Quiet bordered action">
            <Button variant="outline">Outline</Button>
          </Specimen>
          <Specimen name="Button variant=&quot;secondary&quot;" role="Muted surface action">
            <Button variant="secondary">Secondary</Button>
          </Specimen>
          <Specimen name="Button variant=&quot;ghost&quot;" role="Borderless action for toolbars">
            <Button variant="ghost">Ghost</Button>
          </Specimen>
          <Specimen name="Button variant=&quot;destructive&quot;" role="Warning action">
            <Button variant="destructive">Destructive</Button>
          </Specimen>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Specimen name="size=&quot;xs&quot; | &quot;sm&quot; | &quot;default&quot;" role="Small scales">
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button>Default</Button>
          </Specimen>
          <Specimen name="size=&quot;lg&quot; | &quot;xl&quot;" role="Large scales used on hero bands">
            <Button size="lg">Large</Button>
            <Button size="xl">Extra large</Button>
          </Specimen>
          <Specimen name="disabled" role="Unusable state — dimmed and not clickable">
            <Button disabled>Disabled</Button>
            <Button variant="chrome" disabled>
              Disabled
            </Button>
          </Specimen>
        </div>
      </Band>

      <Band
        eyebrow="Imagery"
        title="Photo frames"
        lead="Photos come from the CDN pointer files, so the layout keeps its space while the picture loads."
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="clip-angle relative aspect-[16/10] overflow-hidden border bg-card">
            <Photo
              name="shop-gt4rs-bay"
              alt="Gray Porsche 718 Cayman GT4 RS inside the shop bay"
              sizes="(min-width: 1024px) 60vw, 100vw"
            />
          </div>
          <div className="bg-pinstripe rounded-md border bg-surface p-6">
            <p className="eyebrow">In context</p>
            <h3 className="mt-3 text-3xl">A job card</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              The same photo token, framed with the theme's angled corner cut and pinstripe surface.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button size="sm" variant="hero">
                Book online
              </Button>
              <Button size="sm" variant="outline">
                Learn more
              </Button>
            </div>
          </div>
        </div>
      </Band>

      <Band
        eyebrow="Comparisons"
        title="Before and after"
        lead="Two real photos of the same job, side by side, with optional click-to-enlarge."
      >
        <div className="grid gap-8 md:grid-cols-2">
          <BeforeAfter
            before="detail-raptor-before"
            after="detail-raptor-after"
            title="Road grime, gone"
            note="Muddy Raptor before and after a full interior and exterior detail."
            enlargeable
          />
          <BeforeAfter
            before="front-seats-before"
            after="front-seats-after"
            title="Front seats and floormats"
            note="Tacoma front row before and after the interior clean."
            enlargeable
          />
        </div>
      </Band>

      <PaintCorrectionComparison />

      <CeramicCoatingAnimation />

      <Band
        eyebrow="Shop hours"
        title="Open status and the week"
        lead="Reads the visitor's own clock, so the status dot and the highlighted day are always theirs."
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div className="rounded-md border bg-card p-6">
            <p className="eyebrow">Right now</p>
            <div className="mt-4">
              <OpenStatus />
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              The dot glows electric blue while the shop is open and dims when it is closed.
            </p>
          </div>
          <div className="rounded-md border bg-card p-6">
            <p className="eyebrow">This week</p>
            <HoursList className="mt-4" />
          </div>
        </div>
      </Band>

      <Band
        eyebrow="Type and layout"
        title="Headings, labels and checklists"
        lead="The condensed italic display face, the small uppercase eyebrow, and the blue slash bullet."
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="rounded-md border bg-card p-6">
            <SectionHeading eyebrow="Protection in motion" title="Watch the finish transform">
              <p>
                Section headings pair the eyebrow label with a condensed display heading and a muted
                lead paragraph.
              </p>
            </SectionHeading>
          </div>
          <div className="rounded-md border bg-card p-6">
            <p className="eyebrow">What is included</p>
            <SlashList
              className="mt-4"
              items={[
                "Hand wash and decontamination",
                "Clay bar and paint decontamination",
                "Machine polish and paint correction",
                "Ceramic coating applied in a controlled bay",
                "Interior shampoo, steam and leather care",
              ]}
            />
          </div>
        </div>
      </Band>

      <CtaBand />
    </>
  );
}
