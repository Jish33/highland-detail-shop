import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import panelVideo1175 from "@/assets/photos/paint-panel-1175.mp4.asset.json";
import panelPoster1175 from "@/assets/photos/paint-panel-1175-poster.jpg.asset.json";

import tacomaVideo4540 from "@/assets/photos/paint-tacoma-4540.mp4.asset.json";
import tacomaPoster4540 from "@/assets/photos/paint-tacoma-4540-poster.jpg.asset.json";
import tacomaVideo4544 from "@/assets/photos/paint-tacoma-4544.mp4.asset.json";
import tacomaPoster4544 from "@/assets/photos/paint-tacoma-4544-poster.jpg.asset.json";
import tacomaVideo4545 from "@/assets/photos/paint-tacoma-4545.mp4.asset.json";
import tacomaPoster4545 from "@/assets/photos/paint-tacoma-4545-poster.jpg.asset.json";

import mercedesVideo1391 from "@/assets/photos/paint-mercedes-1391.mp4.asset.json";
import mercedesPoster1391 from "@/assets/photos/paint-mercedes-1391-poster.jpg.asset.json";
import mercedesVideo1395 from "@/assets/photos/paint-mercedes-1395.mp4.asset.json";
import mercedesPoster1395 from "@/assets/photos/paint-mercedes-1395-poster.jpg.asset.json";
import mercedesVideo1398 from "@/assets/photos/paint-mercedes-1398.mp4.asset.json";
import mercedesPoster1398 from "@/assets/photos/paint-mercedes-1398-poster.jpg.asset.json";

import corvetteVideo0601 from "@/assets/photos/paint-corvette-0601.mp4.asset.json";
import corvettePoster0601 from "@/assets/photos/paint-corvette-0601-poster.jpg.asset.json";
import corvetteVideo0607 from "@/assets/photos/paint-corvette-0607.mp4.asset.json";
import corvettePoster0607 from "@/assets/photos/paint-corvette-0607-poster.jpg.asset.json";

import truckVideo0646 from "@/assets/photos/paint-orange-truck-0646.mp4.asset.json";
import truckPoster0646 from "@/assets/photos/paint-orange-truck-0646-poster.jpg.asset.json";
import truckVideo0660 from "@/assets/photos/paint-orange-truck-0660.mp4.asset.json";
import truckPoster0660 from "@/assets/photos/paint-orange-truck-0660-poster.jpg.asset.json";
import truckVideo0669 from "@/assets/photos/paint-orange-truck-0669.mp4.asset.json";
import truckPoster0669 from "@/assets/photos/paint-orange-truck-0669-poster.jpg.asset.json";
import truckVideo0670 from "@/assets/photos/paint-orange-truck-0670.mp4.asset.json";
import truckPoster0670 from "@/assets/photos/paint-orange-truck-0670-poster.jpg.asset.json";

import whiteCadillacVideo from "@/assets/photos/paint-white-cadillac-0125.mp4.asset.json";
import whiteCadillacPoster from "@/assets/photos/paint-white-cadillac-0125-poster.jpg.asset.json";

import paintVideo0391 from "@/assets/photos/paint-cadillac-0391.mp4.asset.json";
import paintPoster0391 from "@/assets/photos/paint-cadillac-0391-poster.jpg.asset.json";
import paintVideo0395 from "@/assets/photos/paint-cadillac-0395.mp4.asset.json";
import paintPoster0395 from "@/assets/photos/paint-cadillac-0395-poster.jpg.asset.json";
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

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

type PaintMedia =
  | { image: PhotoName; alt: string }
  | { video: string; poster: string; alt: string };

const CADILLAC_MEDIA: readonly PaintMedia[] = [
  { image: "paint-cadillac-0388", alt: "Gray Cadillac Escalade in the detailing bay" },
  { image: "paint-cadillac-0389", alt: "Cadillac side panels and paint reflections" },
  { video: paintVideo0391.url, poster: paintPoster0391.url, alt: "Cadillac paint inspection video" },
  { image: "paint-cadillac-0392", alt: "Close-up of Cadillac paint under an inspection light" },
  { image: "paint-cadillac-0393", alt: "Inspection light reflections on Cadillac paint" },
  { video: paintVideo0395.url, poster: paintPoster0395.url, alt: "Cadillac paint reflection video" },
  { image: "paint-cadillac-0398", alt: "Front view of the Cadillac Escalade in the shop" },
  { image: "paint-cadillac-0399", alt: "Cadillac Escalade front and side in the shop" },
  { image: "paint-cadillac-0400", alt: "Rear view of the Cadillac Escalade in the shop" },
  { image: "paint-cadillac-0408", alt: "Finished Cadillac Escalade outside in the sunlight" },
];

const WHITE_CADILLAC_MEDIA: readonly PaintMedia[] = [
  { image: "paint-white-cadillac-0123", alt: "White Cadillac hood under an inspection light" },
  { image: "paint-white-cadillac-0124", alt: "White Cadillac hood with clear light reflections" },
  { video: whiteCadillacVideo.url, poster: whiteCadillacPoster.url, alt: "White Cadillac paint inspection video" },
  { image: "paint-white-cadillac-0128", alt: "Close-up of the white Cadillac side panel and black trim" },
  { image: "paint-white-cadillac-0129", alt: "Inspection light reflected in the Cadillac black trim" },
  { image: "paint-white-cadillac-0133", alt: "Front view of the finished white Cadillac in the shop" },
  { image: "paint-white-cadillac-0134", alt: "Front three-quarter view of the white Cadillac" },
  { image: "paint-white-cadillac-0135", alt: "Rear three-quarter view of the white Cadillac" },
  { image: "paint-white-cadillac-0136", alt: "Rear view of the finished white Cadillac in the shop" },
];

const ORANGE_TRUCK_MEDIA: readonly PaintMedia[] = [
  { video: truckVideo0646.url, poster: truckPoster0646.url, alt: "Orange truck hood paint inspection video" },
  { image: "paint-orange-truck-0655", alt: "Orange truck hood under an inspection light" },
  { image: "paint-orange-truck-0656", alt: "Orange truck hood with clear light reflections" },
  { video: truckVideo0660.url, poster: truckPoster0660.url, alt: "Orange truck side panel inspection video" },
  { image: "paint-orange-truck-0661", alt: "Orange truck side panel before paint correction" },
  { image: "paint-orange-truck-0663", alt: "Orange truck side panel with a polished reflection" },
  { video: truckVideo0669.url, poster: truckPoster0669.url, alt: "Orange truck finished hood video" },
  { video: truckVideo0670.url, poster: truckPoster0670.url, alt: "Orange truck finished side panel video" },
];

const TACOMA_MEDIA: readonly PaintMedia[] = [
  { image: "paint-tacoma-4531", alt: "Gray Toyota Tacoma door with visible paint scratches" },
  { image: "paint-tacoma-4532", alt: "Gray Toyota Tacoma bedside with visible paint scratches" },
  { video: tacomaVideo4540.url, poster: tacomaPoster4540.url, alt: "Toyota Tacoma paint inspection video" },
  { image: "paint-tacoma-4541", alt: "Inspection lights reflected in the gray Toyota Tacoma paint" },
  { image: "paint-tacoma-4542", alt: "Corrected gray Toyota Tacoma paint under inspection lights" },
  { video: tacomaVideo4544.url, poster: tacomaPoster4544.url, alt: "Toyota Tacoma door paint correction video" },
  { video: tacomaVideo4545.url, poster: tacomaPoster4545.url, alt: "Toyota Tacoma door paint reflection video" },
  { image: "paint-tacoma-4548", alt: "Front three-quarter view of the corrected gray Toyota Tacoma" },
  { image: "paint-tacoma-4551", alt: "Corrected gray Toyota Tacoma front door and fender" },
];

const MERCEDES_MEDIA: readonly PaintMedia[] = [
  { video: mercedesVideo1391.url, poster: mercedesPoster1391.url, alt: "Black Mercedes hood paint correction video" },
  { video: mercedesVideo1395.url, poster: mercedesPoster1395.url, alt: "Black Mercedes side panel paint correction video" },
  { video: mercedesVideo1398.url, poster: mercedesPoster1398.url, alt: "Finished black Mercedes front view video" },
];

const CORVETTE_MEDIA: readonly PaintMedia[] = [
  { video: corvetteVideo0601.url, poster: corvettePoster0601.url, alt: "Black Corvette hood paint inspection video" },
  { video: corvetteVideo0607.url, poster: corvettePoster0607.url, alt: "Black Corvette paint correction inspection video" },
  { image: "paint-corvette-0612", alt: "Front view of the black Corvette in the shop" },
  { image: "paint-corvette-0613", alt: "Front three-quarter view of the black Corvette" },
  { image: "paint-corvette-0615", alt: "Rear view of the black Corvette with a high wing" },
  { image: "paint-corvette-0619", alt: "Rear three-quarter view of the black Corvette" },
];

function PaintMediaCarousel({
  label,
  media,
}: {
  label: string;
  media: readonly PaintMedia[];
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedSlide, setSelectedSlide] = useState(0);

  useEffect(() => {
    if (!api) return;
    const updateSlide = () => setSelectedSlide(api.selectedScrollSnap());
    updateSlide();
    api.on("select", updateSlide);
    api.on("reInit", updateSlide);
    return () => {
      api.off("select", updateSlide);
      api.off("reInit", updateSlide);
    };
  }, [api]);

  return (
    <Carousel
      opts={{ loop: true }}
      setApi={setApi}
      aria-label={label}
      className="min-w-0 overflow-hidden rounded-md border bg-card"
      onKeyDownCapture={(event) => {
        if ((event.target as HTMLElement).closest("video")) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (event.key === "ArrowLeft") api?.scrollPrev();
          else api?.scrollNext();
        }
      }}
    >
      <CarouselContent className="ml-0">
        {media.map((item, index) => (
          <CarouselItem
            key={item.alt}
            className="pl-0"
            aria-label={`${index + 1} of ${media.length}`}
            aria-hidden={index !== selectedSlide}
            inert={index !== selectedSlide}
          >
            <div className="aspect-[3/4] pb-12">
              {"image" in item ? (
                <Photo name={item.image} alt={item.alt} sizes="(min-width: 1024px) 33vw, 50vw" />
              ) : index === selectedSlide ? (
                <video
                  key={item.video}
                  src={item.video}
                  poster={item.poster}
                  aria-label={item.alt}
                  controls
                  playsInline
                  preload="none"
                  className="h-full w-full object-contain"
                />
              ) : (
                <img src={item.poster} alt={item.alt} loading="lazy" width={720} height={1280} className="h-full w-full object-contain" />
              )}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="absolute inset-x-0 bottom-0 flex h-12 items-center justify-between gap-2 border-t bg-card px-2">
        <CarouselPrevious className="static size-8 shrink-0 translate-y-0" />
        <p className="text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">
          {selectedSlide + 1} / {media.length}
        </p>
        <CarouselNext className="static size-8 shrink-0 translate-y-0" />
      </div>
    </Carousel>
  );
}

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
        image="correction-super-bee"
        imageAlt="Orange Dodge Super Bee with a mirror finish in the shop"
        imageClassName="scale-[0.86] [mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_70%,transparent_100%)]"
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
            <figure className="overflow-hidden rounded-md border bg-card">
              <div className="aspect-[3/4]">
                <Photo
                  name="paint-panel-comparison-1174"
                  alt="Side-by-side paint correction comparison showing clear reflections beside hazy paint"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <figcaption className="p-4 font-display text-xl font-bold uppercase italic">
                Paint correction comparison
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-md border bg-card">
              <div className="aspect-[3/4]">
                <video
                  src={panelVideo1175.url}
                  poster={panelPoster1175.url}
                  aria-label="Paint panel inspection video showing swirls and reflections"
                  controls
                  playsInline
                  preload="none"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="p-4 font-display text-xl font-bold uppercase italic">
                Paint panel inspection
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Corrected" title="Before and after of the paint correction process" />
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
            <PaintMediaCarousel
              label="Cadillac paint correction photos and videos"
              media={CADILLAC_MEDIA}
            />
            <PaintMediaCarousel
              label="White Cadillac paint correction photos and video"
              media={WHITE_CADILLAC_MEDIA}
            />
            <PaintMediaCarousel
              label="Orange truck paint correction photos and videos"
              media={ORANGE_TRUCK_MEDIA}
            />
            <PaintMediaCarousel
              label="Gray Toyota Tacoma paint correction photos and videos"
              media={TACOMA_MEDIA}
            />
            <PaintMediaCarousel
              label="Black Mercedes paint correction videos"
              media={MERCEDES_MEDIA}
            />
            <PaintMediaCarousel
              label="Black Corvette paint correction photos and videos"
              media={CORVETTE_MEDIA}
            />
          </div>
        </Container>
      </section>

      <CtaBand title="Bring back the gloss" />
    </>
  );
}
