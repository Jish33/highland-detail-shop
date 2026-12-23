import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import sportsVideo9414 from "@/assets/photos/paint-blue-sports-car-9414.mp4.asset.json";
import sportsPoster9414 from "@/assets/photos/paint-blue-sports-car-9414-poster.jpg.asset.json";
import sportsVideo9415 from "@/assets/photos/paint-blue-sports-car-9415.mp4.asset.json";
import sportsPoster9415 from "@/assets/photos/paint-blue-sports-car-9415-poster.jpg.asset.json";
import sportsVideo9417 from "@/assets/photos/paint-blue-sports-car-9417.mp4.asset.json";
import sportsPoster9417 from "@/assets/photos/paint-blue-sports-car-9417-poster.jpg.asset.json";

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

const FINISHED: readonly { image: PhotoName; alt: string }[] = [
  { image: "correction-lexus", alt: "Paint corrected black Lexus sedan" },
  { image: "correction-f250", alt: "Paint corrected black Ford Super Duty" },
];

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

const BLUE_SPORTS_CAR_MEDIA: readonly PaintMedia[] = [
  { video: sportsVideo9414.url, poster: sportsPoster9414.url, alt: "Blue sports car hood paint inspection video" },
  { video: sportsVideo9415.url, poster: sportsPoster9415.url, alt: "Blue sports car panel inspection video" },
  { video: sportsVideo9417.url, poster: sportsPoster9417.url, alt: "Blue sports car paint reflection video" },
  { image: "paint-blue-sports-car-9431", alt: "Front view of the blue sports car outside the shop" },
  { image: "paint-blue-sports-car-9432", alt: "Rear three-quarter view of the blue sports car" },
  { image: "paint-blue-sports-car-9433", alt: "Rear view of the blue sports car outside the shop" },
];

function PaintCorrectionPage() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [selectedSlide, setSelectedSlide] = useState(0);
  const [whiteCarouselApi, setWhiteCarouselApi] = useState<CarouselApi>();
  const [whiteSelectedSlide, setWhiteSelectedSlide] = useState(0);
  const [truckCarouselApi, setTruckCarouselApi] = useState<CarouselApi>();
  const [truckSelectedSlide, setTruckSelectedSlide] = useState(0);
  const [sportsCarouselApi, setSportsCarouselApi] = useState<CarouselApi>();
  const [sportsSelectedSlide, setSportsSelectedSlide] = useState(0);

  useEffect(() => {
    if (!carouselApi) return;
    const updateSlide = () => setSelectedSlide(carouselApi.selectedScrollSnap());
    updateSlide();
    carouselApi.on("select", updateSlide);
    carouselApi.on("reInit", updateSlide);
    return () => {
      carouselApi.off("select", updateSlide);
      carouselApi.off("reInit", updateSlide);
    };
  }, [carouselApi]);

  useEffect(() => {
    if (!whiteCarouselApi) return;
    const updateSlide = () => setWhiteSelectedSlide(whiteCarouselApi.selectedScrollSnap());
    updateSlide();
    whiteCarouselApi.on("select", updateSlide);
    whiteCarouselApi.on("reInit", updateSlide);
    return () => {
      whiteCarouselApi.off("select", updateSlide);
      whiteCarouselApi.off("reInit", updateSlide);
    };
  }, [whiteCarouselApi]);

  useEffect(() => {
    if (!truckCarouselApi) return;
    const updateSlide = () => setTruckSelectedSlide(truckCarouselApi.selectedScrollSnap());
    updateSlide();
    truckCarouselApi.on("select", updateSlide);
    truckCarouselApi.on("reInit", updateSlide);
    return () => {
      truckCarouselApi.off("select", updateSlide);
      truckCarouselApi.off("reInit", updateSlide);
    };
  }, [truckCarouselApi]);

  useEffect(() => {
    if (!sportsCarouselApi) return;
    const updateSlide = () => setSportsSelectedSlide(sportsCarouselApi.selectedScrollSnap());
    updateSlide();
    sportsCarouselApi.on("select", updateSlide);
    sportsCarouselApi.on("reInit", updateSlide);
    return () => {
      sportsCarouselApi.off("select", updateSlide);
      sportsCarouselApi.off("reInit", updateSlide);
    };
  }, [sportsCarouselApi]);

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
          <SectionHeading eyebrow="Corrected" title="Before and after of the paint correction process" />
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
            <Carousel
              opts={{ loop: true }}
              setApi={setCarouselApi}
              aria-label="Cadillac paint correction photos and videos"
              className="min-w-0 overflow-hidden rounded-md border bg-card"
              onKeyDownCapture={(event) => {
                if ((event.target as HTMLElement).closest("video")) return;
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  if (event.key === "ArrowLeft") carouselApi?.scrollPrev();
                  else carouselApi?.scrollNext();
                }
              }}
            >
              <CarouselContent className="ml-0">
                {CADILLAC_MEDIA.map((media, index) => (
                  <CarouselItem
                    key={media.alt}
                    className="pl-0"
                    aria-label={`${index + 1} of ${CADILLAC_MEDIA.length}`}
                    aria-hidden={index !== selectedSlide}
                    inert={index !== selectedSlide}
                  >
                    <div className="aspect-[3/4] pb-12">
                      {"image" in media ? (
                        <Photo name={media.image} alt={media.alt} sizes="(min-width: 1024px) 33vw, 50vw" />
                      ) : index === selectedSlide ? (
                        <video
                          key={media.video}
                          src={media.video}
                          poster={media.poster}
                          aria-label={media.alt}
                          controls
                          playsInline
                          preload="none"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <img src={media.poster} alt={media.alt} loading="lazy" width={720} height={1280} className="h-full w-full object-contain" />
                      )}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="absolute inset-x-0 bottom-0 flex h-12 items-center justify-between gap-2 border-t bg-card px-2">
                <CarouselPrevious className="static size-8 shrink-0 translate-y-0" />
                <p className="text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">
                  {selectedSlide + 1} / {CADILLAC_MEDIA.length}
                </p>
                <CarouselNext className="static size-8 shrink-0 translate-y-0" />
              </div>
            </Carousel>
            <Carousel
              opts={{ loop: true }}
              setApi={setWhiteCarouselApi}
              aria-label="White Cadillac paint correction photos and video"
              className="min-w-0 overflow-hidden rounded-md border bg-card"
              onKeyDownCapture={(event) => {
                if ((event.target as HTMLElement).closest("video")) return;
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  if (event.key === "ArrowLeft") whiteCarouselApi?.scrollPrev();
                  else whiteCarouselApi?.scrollNext();
                }
              }}
            >
              <CarouselContent className="ml-0">
                {WHITE_CADILLAC_MEDIA.map((media, index) => (
                  <CarouselItem
                    key={media.alt}
                    className="pl-0"
                    aria-label={`${index + 1} of ${WHITE_CADILLAC_MEDIA.length}`}
                    aria-hidden={index !== whiteSelectedSlide}
                    inert={index !== whiteSelectedSlide}
                  >
                    <div className="aspect-[3/4] pb-12">
                      {"image" in media ? (
                        <Photo name={media.image} alt={media.alt} sizes="(min-width: 1024px) 33vw, 50vw" />
                      ) : index === whiteSelectedSlide ? (
                        <video
                          key={media.video}
                          src={media.video}
                          poster={media.poster}
                          aria-label={media.alt}
                          controls
                          playsInline
                          preload="none"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <img src={media.poster} alt={media.alt} loading="lazy" width={720} height={1280} className="h-full w-full object-contain" />
                      )}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="absolute inset-x-0 bottom-0 flex h-12 items-center justify-between gap-2 border-t bg-card px-2">
                <CarouselPrevious className="static size-8 shrink-0 translate-y-0" />
                <p className="text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">
                  {whiteSelectedSlide + 1} / {WHITE_CADILLAC_MEDIA.length}
                </p>
                <CarouselNext className="static size-8 shrink-0 translate-y-0" />
              </div>
            </Carousel>
            <Carousel
              opts={{ loop: true }}
              setApi={setTruckCarouselApi}
              aria-label="Orange truck paint correction photos and videos"
              className="min-w-0 overflow-hidden rounded-md border bg-card"
              onKeyDownCapture={(event) => {
                if ((event.target as HTMLElement).closest("video")) return;
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  if (event.key === "ArrowLeft") truckCarouselApi?.scrollPrev();
                  else truckCarouselApi?.scrollNext();
                }
              }}
            >
              <CarouselContent className="ml-0">
                {ORANGE_TRUCK_MEDIA.map((media, index) => (
                  <CarouselItem
                    key={media.alt}
                    className="pl-0"
                    aria-label={`${index + 1} of ${ORANGE_TRUCK_MEDIA.length}`}
                    aria-hidden={index !== truckSelectedSlide}
                    inert={index !== truckSelectedSlide}
                  >
                    <div className="aspect-[3/4] pb-12">
                      {"image" in media ? (
                        <Photo name={media.image} alt={media.alt} sizes="(min-width: 1024px) 33vw, 50vw" />
                      ) : index === truckSelectedSlide ? (
                        <video
                          key={media.video}
                          src={media.video}
                          poster={media.poster}
                          aria-label={media.alt}
                          controls
                          playsInline
                          preload="none"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <img src={media.poster} alt={media.alt} loading="lazy" width={720} height={1280} className="h-full w-full object-contain" />
                      )}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="absolute inset-x-0 bottom-0 flex h-12 items-center justify-between gap-2 border-t bg-card px-2">
                <CarouselPrevious className="static size-8 shrink-0 translate-y-0" />
                <p className="text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">
                  {truckSelectedSlide + 1} / {ORANGE_TRUCK_MEDIA.length}
                </p>
                <CarouselNext className="static size-8 shrink-0 translate-y-0" />
              </div>
            </Carousel>
            <Carousel
              opts={{ loop: true }}
              setApi={setSportsCarouselApi}
              aria-label="Blue sports car paint correction photos and videos"
              className="min-w-0 overflow-hidden rounded-md border bg-card"
              onKeyDownCapture={(event) => {
                if ((event.target as HTMLElement).closest("video")) return;
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  if (event.key === "ArrowLeft") sportsCarouselApi?.scrollPrev();
                  else sportsCarouselApi?.scrollNext();
                }
              }}
            >
              <CarouselContent className="ml-0">
                {BLUE_SPORTS_CAR_MEDIA.map((media, index) => (
                  <CarouselItem
                    key={media.alt}
                    className="pl-0"
                    aria-label={`${index + 1} of ${BLUE_SPORTS_CAR_MEDIA.length}`}
                    aria-hidden={index !== sportsSelectedSlide}
                    inert={index !== sportsSelectedSlide}
                  >
                    <div className="aspect-[3/4] pb-12">
                      {"image" in media ? (
                        <Photo name={media.image} alt={media.alt} sizes="(min-width: 1024px) 33vw, 50vw" />
                      ) : index === sportsSelectedSlide ? (
                        <video
                          key={media.video}
                          src={media.video}
                          poster={media.poster}
                          aria-label={media.alt}
                          controls
                          playsInline
                          preload="none"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <img src={media.poster} alt={media.alt} loading="lazy" width={720} height={1280} className="h-full w-full object-contain" />
                      )}
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="absolute inset-x-0 bottom-0 flex h-12 items-center justify-between gap-2 border-t bg-card px-2">
                <CarouselPrevious className="static size-8 shrink-0 translate-y-0" />
                <p className="text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">
                  {sportsSelectedSlide + 1} / {BLUE_SPORTS_CAR_MEDIA.length}
                </p>
                <CarouselNext className="static size-8 shrink-0 translate-y-0" />
              </div>
            </Carousel>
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
