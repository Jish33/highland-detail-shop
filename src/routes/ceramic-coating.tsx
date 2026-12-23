import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Droplets, Gem, ShieldCheck } from "lucide-react";

import { BookButton, CallButton } from "@/components/site/Actions";
import { CtaBand } from "@/components/site/CtaBand";
import { CeramicCoatingAnimation } from "@/components/site/CeramicCoatingAnimation";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { Container, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import type { PhotoName } from "@/lib/photos";
import motorcycleVideo from "@/assets/photos/motorcycle-finish.mp4.asset.json";
import motorcyclePoster from "@/assets/photos/motorcycle-rear-view.jpg.asset.json";

export const Route = createFileRoute("/ceramic-coating")({
  head: () => ({
    meta: [
      { title: "Ceramic Coating in Highland, NY | The Detail Shop" },
      {
        name: "description",
        content:
          "1, 3 and 5 year GT Quartz ceramic coatings from Gliptone Certified installers. Protect paint, glass, rims, trim, leather and more from harsh environmental elements.",
      },
      { property: "og:title", content: "Ceramic Coating | The Detail Shop" },
      {
        property: "og:description",
        content:
          "Protect your vehicle from all the harsh environmental elements with a 1, 3 or 5 year ceramic coating.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CeramicCoatingPage,
});

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "A thick crystal layer",
    text: "A ceramic coating provides a thick crystal layer over your vehicle's clear coat.",
  },
  {
    icon: Droplets,
    title: "Hydrophobic",
    text: "Its hydrophobic properties help repel dirt, bugs and road salts. It also helps prevent staining from bird droppings if removed within a timely manner.",
  },
  {
    icon: Gem,
    title: "Depth and gloss",
    text: "Ceramic coatings provide depth and gloss to your vehicle's paint.",
  },
] as const;

const SURFACES = [
  "Matte Paint",
  "Paint Protection Film & Vinyl",
  "Glass",
  "Rims",
  "Plastic Trim",
  "Chrome",
  "Leather",
  "Rugs & Upholstery",
] as const;

const BEYOND: readonly { title: string; image: PhotoName; alt: string }[] = [
  {
    title: "Motorcycles",
    image: "ceramic-gray-motorcycle",
    alt: "Dark gray touring motorcycle inside the shop",
  },
  {
    title: "Trailers & trucks",
    image: "ceramic-black-rolloff",
    alt: "Black Peterbilt roll-off truck outside the shop",
  },
  {
    title: "Heavy machinery",
    image: "ceramic-excavator",
    alt: "Ceramic coated yellow CAT excavator",
  },
  {
    title: "Tow trucks",
    image: "ceramic-peterbilt-tow",
    alt: "Ceramic coated Peterbilt tow truck with flame paint",
  },
];

const COATED: readonly { image: PhotoName; alt: string }[] = [
  { image: "ceramic-corvette-orange", alt: "Ceramic coated orange Corvette" },
  { image: "ceramic-jeep", alt: "Ceramic coated grey Jeep Wrangler in the shop" },
  { image: "ceramic-mercedes-gls", alt: "Ceramic coated white Mercedes GLS" },
  { image: "ceramic-gmc-hd", alt: "Ceramic coated white GMC heavy duty pickup" },
];

const MOTORCYCLES: readonly { image: PhotoName; alt: string }[] = [
  { image: "motorcycle-paint-detail", alt: "Glossy gray motorcycle saddlebag paint close-up" },
  { image: "motorcycle-rear-view", alt: "Rear view of the finished gray touring motorcycle" },
  { image: "ceramic-gray-motorcycle", alt: "Front view of the gray touring motorcycle in the shop" },
  { image: "motorcycle-side-view", alt: "Side view of the gray touring motorcycle and front wheel" },
];

function CeramicCoatingPage() {
  return (
    <>
      <PageHero
        eyebrow="Ceramic coating"
        title={
          <>
            Protect your vehicle from the{" "}
            <span className="text-gradient-primary">harsh elements</span>
          </>
        }
        lead="Ceramic coatings are one of the best ways to protect your vehicle from environmental elements. We offer 1, 3 and 5 year coatings."
        image="ceramic-water-beading"
        imageAlt="Water beading on a ceramic coated hood"
      >
        <BookButton />
        <CallButton />
      </PageHero>

      <CeramicCoatingAnimation />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {BENEFITS.map((benefit) => (
              <div key={benefit.title} className="rounded-md border bg-card p-7 sm:p-8">
                <benefit.icon aria-hidden="true" className="size-8 text-primary-glow" />
                <h2 className="mt-5 text-3xl">{benefit.title}</h2>
                <p className="mt-3 text-muted-foreground">{benefit.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative border-y bg-surface py-20 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-pinstripe" />
        <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Coating terms" title="1, 3 and 5 year coatings">
              <p>
                Each time a car is coated with GT Quartz Coatings, the warranty is entered into
                their system, increasing the resale value of the vehicle!
              </p>
            </SectionHeading>
            <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-md border bg-border">
              {[1, 3, 5].map((years) => (
                <div key={years} className="bg-card px-4 py-7 text-center">
                  <p className="font-display text-7xl leading-none font-extrabold text-chrome italic sm:text-8xl">
                    {years}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold tracking-[0.25em] text-primary-glow uppercase">
                    Year
                  </p>
                </div>
              ))}
            </div>
            <Button asChild variant="chrome" size="xl" className="mt-8">
              <Link to="/ceramic-coating/aftercare-instructions">
                Aftercare instructions
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="clip-angle aspect-[4/5] overflow-hidden bg-card">
            <Photo
              name="service-ceramic-mustang"
              alt="Ceramic coated blue Ford Mustang with white stripes"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionHeading eyebrow="Types of ceramic coatings" title="Almost every surface">
            <p>Coatings can be applied to almost every surface of your vehicle. This includes:</p>
          </SectionHeading>
          <ul className="grid gap-px self-start overflow-hidden rounded-md border bg-border sm:grid-cols-2">
            {SURFACES.map((surface, index) => (
              <li key={surface} className="flex items-center gap-4 bg-card px-6 py-5">
                <span className="font-display text-lg font-semibold tracking-widest text-primary-glow tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-2xl font-bold tracking-wide uppercase italic">
                  {surface}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="More than just cars" title="We can coat just about anything">
            <p>We have experience in coating:</p>
          </SectionHeading>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {BEYOND.map((item) => (
              <figure
                key={item.title}
                className="relative isolate aspect-[3/4] overflow-hidden rounded-md border"
              >
                <Photo name={item.image} alt={item.alt} sizes="(min-width: 1024px) 25vw, 50vw" />
                <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 font-display text-2xl font-extrabold tracking-wide uppercase italic sm:p-5 sm:text-3xl">
                  {item.title}
                </figcaption>
              </figure>
            ))}
          </div>
          <section aria-labelledby="motorcycle-collage-heading" className="mt-16 border-t pt-12">
            <h3 id="motorcycle-collage-heading" className="font-display text-4xl font-extrabold tracking-wide uppercase italic sm:text-5xl">
              Motorcycles
            </h3>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <div className="col-span-2 overflow-hidden rounded-md border bg-card lg:row-span-2">
                <video
                  aria-label="Motorcycle ceramic coating video"
                  controls
                  playsInline
                  preload="none"
                  poster={motorcyclePoster.url}
                  width={720}
                  height={1280}
                  className="h-full max-h-[680px] w-full object-contain"
                >
                  <source src={motorcycleVideo.url} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
              </div>
              {MOTORCYCLES.map((item) => (
                <div key={item.image} className="aspect-[3/4] overflow-hidden rounded-md border bg-card">
                  <Photo name={item.image} alt={item.alt} sizes="(min-width: 1024px) 25vw, 50vw" />
                </div>
              ))}
            </div>
          </section>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Recently coated" title="Fresh out of the bay" />
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {COATED.map((item) => (
              <div key={item.image} className="aspect-[3/4] overflow-hidden rounded-md border">
                <Photo name={item.image} alt={item.alt} sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Get your vehicle coated" />
    </>
  );
}
