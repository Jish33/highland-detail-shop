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
import truckVideo from "@/assets/photos/gmc-truck-blurred-plates.mp4.asset.json";
import truckPoster from "@/assets/photos/gmc-truck-blurred-poster.jpg.asset.json";
import cadillacVideo from "@/assets/photos/cadillac-finish.mp4.asset.json";
import cadillacPoster from "@/assets/photos/cadillac-poster.jpg.asset.json";
import kiaVideo from "@/assets/photos/kia-finish.mp4.asset.json";
import kiaPoster from "@/assets/photos/kia-poster.jpg.asset.json";
import toyotaVideo from "@/assets/photos/toyota-gr-corolla-finish.mp4.asset.json";
import toyotaPoster from "@/assets/photos/toyota-gr-corolla-poster.jpg.asset.json";
import gmcAt4Video from "@/assets/photos/ceramic-gmc-at4-silent.mp4.asset.json";
import gmcAt4Poster from "@/assets/photos/ceramic-gmc-at4-poster.jpg.asset.json";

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
    image: "ceramic-gray-harley",
    alt: "Gray Harley-Davidson touring motorcycle inside the shop",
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

const COATED: readonly { image?: PhotoName; video?: string; poster?: string; alt: string }[] = [
  { video: truckVideo.url, poster: truckPoster.url, alt: "Ceramic coated GMC truck with blurred license plates" },
  { video: cadillacVideo.url, poster: cadillacPoster.url, alt: "Ceramic coated black Cadillac inside the shop" },
  { video: kiaVideo.url, poster: kiaPoster.url, alt: "Ceramic coated gray Kia SUV outside the shop" },
  {
    video: toyotaVideo.url,
    poster: toyotaPoster.url,
    alt: "Ceramic coated gray Toyota GR Corolla inside the shop",
  },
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
        image="ceramic-hero-blue-corvette"
        imageAlt="Blue Chevrolet Corvette parked outside the shop"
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
          <div className="clip-angle mx-auto aspect-[9/16] w-full max-w-md overflow-hidden bg-card">
            <video
              aria-label="Ceramic coated gray GMC Sierra AT4 HD, silent close-up"
              controls
              controlsList="nofullscreen nodownload"
              disablePictureInPicture
              playsInline
              preload="none"
              poster={gmcAt4Poster.url}
              width={720}
              height={1280}
              onDoubleClick={(event) => event.preventDefault()}
              className="h-full w-full object-cover"
            >
              <source src={gmcAt4Video.url} type="video/mp4" />
              Your browser does not support video playback.
            </video>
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
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-5xl text-balance sm:text-6xl">Recently coated</h2>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {COATED.map((item) => (
              <div key={item.alt} className="aspect-[3/4] overflow-hidden rounded-md border bg-card">
                {item.video ? (
                  <video aria-label={item.alt} controls playsInline preload="none" poster={item.poster} width={720} height={1280} className="h-full w-full object-contain">
                    <source src={item.video} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                ) : item.image ? (
                  <Photo name={item.image} alt={item.alt} sizes="(min-width: 1024px) 25vw, 50vw" />
                ) : null}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title="Get your vehicle coated" />
    </>
  );
}
