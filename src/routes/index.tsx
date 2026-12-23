import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Gift, MapPin, Pause, Play, ShieldCheck, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import crestPoster from "@/assets/videos/crest-showcase-poster.jpg.asset.json";
import crestClip from "@/assets/videos/crest-showcase-2160.mp4.asset.json";

import { BookButton, CallButton } from "@/components/site/Actions";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { CtaBand } from "@/components/site/CtaBand";
import { HoursList, OpenStatus } from "@/components/site/Hours";
import { Photo } from "@/components/site/Photo";
import { Container, SectionHeading } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import type { PhotoName } from "@/lib/photos";
import { site } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Detail Shop | Auto Detailing & Ceramic Coating in Highland, NY" },
      {
        name: "description",
        content:
          "Family owned auto detailing, ceramic coating and paint correction at 244 Upper North Road, Highland, NY. Over 30 years of experience. Book online or call 914-224-2063.",
      },
      { property: "og:title", content: "The Detail Shop | The Art of Auto Detailing" },
      {
        property: "og:description",
        content:
          "Detailing, ceramic coating and paint correction for cars, trucks and motorcycles in Highland, NY. Family owned for over 30 years.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES: readonly {
  to: "/detailing" | "/ceramic-coating" | "/paint-correction";
  number: string;
  title: string;
  text: string;
  image: PhotoName;
  alt: string;
}[] = [
  {
    to: "/detailing",
    number: "01",
    title: "Detailing",
    text: "Full, interior or exterior details that have your vehicle looking brand new.",
    image: "service-detailing-bmw",
    alt: "Freshly detailed dark gray BMW inside the shop",
  },
  {
    to: "/ceramic-coating",
    number: "02",
    title: "Ceramic Coating",
    text: "1, 3 and 5 year coatings that protect against harsh environmental elements.",
    image: "service-ceramic-corvette",
    alt: "Blue Corvette with yellow-edged black stripes outside the shop",
  },
  {
    to: "/paint-correction",
    number: "03",
    title: "Paint Correction",
    text: "Swirls, scratches, fading and water spots removed for a better than new finish.",
    image: "service-correction-f250",
    alt: "Black lifted Ford Super Duty with a deep, corrected gloss",
  },
];

const PROOF = [
  { icon: Award, value: "30+", label: "Years of the highest quality work" },
  { icon: ShieldCheck, value: "Gliptone", label: "Certified ceramic coating installers" },
  { icon: Users, value: "Family", label: "Owned and operated by Doug and Josh Calli" },
  { icon: MapPin, value: "3 counties", label: "Serving Orange, Dutchess and Ulster" },
] as const;

function Index() {
  const [backgroundPlaying, setBackgroundPlaying] = useState(false);
  const backgroundVideo = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setBackgroundPlaying(!preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);
    return () => preference.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    const video = backgroundVideo.current;
    if (!video) return;
    if (backgroundPlaying) {
      void video.play().catch(() => setBackgroundPlaying(false));
    } else {
      video.pause();
    }
  }, [backgroundPlaying]);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-background">
        <Container className="grid min-h-[calc(100svh-4.5rem)] items-center gap-10 pt-12 pb-14 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div className="order-2 lg:order-1">
          <p className="eyebrow animate-rise flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-gradient-primary" />
            Family owned · Highland, NY
          </p>
          <h1 className="animate-rise mt-5 max-w-5xl text-[clamp(3.6rem,11vw,9.5rem)] leading-[0.86]">
            <span className="block text-chrome">The art of</span>
            <span className="block text-gradient-primary">auto detailing</span>
          </h1>
          <p className="animate-rise mt-7 max-w-xl text-lg text-pretty text-foreground/85 sm:text-xl">
            Detailing, ceramic coating and paint correction for cars, trucks and motorcycles. The
            highest quality work for over 30 years.
          </p>
          <div className="animate-rise mt-9 flex flex-wrap items-center gap-3">
            <BookButton />
            <CallButton />
            <Button
              type="button"
              variant="chrome"
              size="sm"
              onClick={() => setBackgroundPlaying((playing) => !playing)}
            >
              {backgroundPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
              {backgroundPlaying ? "Pause video" : "Play video"}
            </Button>
          </div>
          <OpenStatus className="mt-6 text-foreground/80" />
          </div>
          <div className="order-1 mx-auto w-full max-w-sm sm:max-w-md lg:order-2 lg:max-w-none">
            <video
              ref={backgroundVideo}
              src={crestClip.url}
              poster={crestPoster.url}
              width={2160}
              height={2160}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="The Detail Shop crest lighting up"
              className="aspect-square w-full rounded-md border bg-black object-cover shadow-panel"
              data-testid="homepage-crest-video"
            />
          </div>
        </Container>
      </section>

      <section aria-label="Why The Detail Shop" className="border-y bg-border">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-px lg:grid-cols-4">
          {PROOF.map((item) => (
            <div key={item.label} className="bg-surface px-5 py-8 sm:px-8 sm:py-10">
              <item.icon aria-hidden="true" className="size-6 text-primary-glow" />
              <p className="mt-4 font-display text-4xl font-extrabold tracking-tight uppercase italic sm:text-5xl">
                {item.value}
              </p>
              <p className="mt-2 text-[0.95rem] text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Services" title="Three ways we bring it back">
            <p>
              State of the art services with the newest products and equipment, to help maintain
              that new car look.
            </p>
          </SectionHeading>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.to}
                to={service.to}
                className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-md border bg-card p-6 sm:p-8 lg:aspect-[3/4]"
              >
                <div className="absolute inset-0 -z-10">
                  <Photo
                    name={service.image}
                    alt={service.alt}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background via-background/55 to-transparent" />
                </div>
                <span className="font-display text-lg font-semibold tracking-[0.3em] text-primary-glow">
                  {service.number}
                </span>
                <h3 className="mt-2 text-5xl">{service.title}</h3>
                <p className="mt-3 max-w-sm text-foreground/80">{service.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-display text-lg font-bold tracking-wider uppercase italic">
                  See what's included
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 text-primary-glow transition-transform group-hover:translate-x-1.5"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative border-y bg-surface py-20 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-pinstripe" />
        <Container className="relative">
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
            <SectionHeading eyebrow="Real results" title="Before and after">
              <p>Photos from our own shop floor. Same vehicles, same day.</p>
            </SectionHeading>
            <Button asChild variant="chrome" size="xl">
              <Link to="/gallery">
                View the gallery
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <BeforeAfter
              before="rear-seats-before"
              after="rear-seats-after"
              title="Rear seats and floor"
              note="Interior detail"
            />
            <BeforeAfter
              before="truck-cab-before"
              after="truck-cab-after"
              title="Work truck cab"
              note="Interior detail"
            />
            <BeforeAfter
              before="hood-before"
              after="hood-after"
              title="Swirled blue hood"
              note="Paint correction"
            />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="clip-angle aspect-[4/5] overflow-hidden bg-card">
              <Photo
                name="shop-gt500-bay"
                alt="White Shelby GT500 with blue stripes at the shop's bay door"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
            <div className="absolute -right-2 -bottom-6 max-w-[15rem] bg-gradient-primary p-5 shadow-glow sm:-right-6">
              <p className="font-display text-5xl leading-none font-extrabold text-primary-foreground italic">
                30+
              </p>
              <p className="mt-1 font-medium text-primary-foreground/90">years in the industry</p>
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Get to know us" title="A father and son shop">
              <p>
                We have provided our detailing services to customers in Orange, Dutchess and Ulster
                County for over 30 years. We are Gliptone Certified Ceramic Coating Installers.
              </p>
              <p className="mt-4">
                Doug has traveled all over the world training professionals in this industry on the
                techniques and procedures of ceramic coatings and all phases of auto detailing.
              </p>
            </SectionHeading>
            <Button asChild variant="chrome" size="xl" className="mt-8">
              <Link to="/about-us">
                Meet Doug and Josh
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="relative isolate grid gap-8 overflow-hidden rounded-md border bg-card p-8 sm:p-12 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:items-center">
            <div
              aria-hidden="true"
              className="absolute -top-24 -left-24 -z-10 size-72 rounded-full bg-primary/30 blur-3xl"
            />
            <div className="grid size-16 place-items-center bg-gradient-primary shadow-glow">
              <Gift aria-hidden="true" className="size-8 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-4xl sm:text-5xl">Gift certificates</h2>
              <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
                We offer gift certificates for any of our services. They are perfect gifts for
                birthdays and holidays. You can get one by calling or stopping by our shop!
              </p>
            </div>
            <CallButton />
          </div>
        </Container>
      </section>

      <section className="border-t bg-surface py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Visit the shop" title="244 Upper North Road">
              <p>
                {site.addressLine1}
                <br />
                {site.addressLine2}
              </p>
            </SectionHeading>
            <OpenStatus className="mt-6" />
            <HoursList className="mt-4 max-w-md" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl">
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin aria-hidden="true" />
                  Get directions
                </a>
              </Button>
              <Button asChild variant="chrome" size="xl">
                <Link to="/contact-us">Contact us</Link>
              </Button>
            </div>
          </div>
          <div className="min-h-[22rem] overflow-hidden rounded-md border bg-card">
            <iframe
              title="Map showing The Detail Shop at 244 Upper North Road, Highland, NY"
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[22rem] w-full"
            />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
