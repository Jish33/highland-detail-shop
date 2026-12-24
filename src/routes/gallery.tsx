import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { BookButton, CallButton } from "@/components/site/Actions";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { Container } from "@/components/site/Section";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { filterGallery, GALLERY_FILTERS, isGalleryFilter, type GalleryFilter } from "@/lib/gallery";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  validateSearch: (search: Record<string, unknown>): { show?: GalleryFilter } => {
    const show = search["show"];
    return isGalleryFilter(show) && show !== "all" ? { show } : {};
  },
  head: () => ({
    meta: [
      { title: "Gallery | The Detail Shop, Highland NY" },
      {
        name: "description",
        content:
          "Photos of our detailing, ceramic coating and paint correction work: exotics, classics, trucks, motorcycles, a 1963 Corvette and a classic tow truck.",
      },
      { property: "og:title", content: "Gallery | The Detail Shop" },
      {
        property: "og:description",
        content: "See real vehicles detailed, coated and corrected at our Highland, NY shop.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { show } = Route.useSearch();
  const active: GalleryFilter = show ?? "all";
  const items = filterGallery(active);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const current = openIndex === null ? undefined : items[openIndex];

  const step = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((index) =>
        index === null ? index : (index + direction + items.length) % items.length,
      );
    },
    [items.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, step]);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            The work <span className="text-gradient-primary">speaks for itself</span>
          </>
        }
        lead="Detailing, ceramic coating and paint correction, straight from our shop in Highland. Call us to book an appointment today."
        image="gallery-hero-raptor"
        imageAlt="Black Ford F-150 Raptor parked outside the shop on a clear fall day"
      >
        <BookButton />
        <CallButton />
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          <div
            role="group"
            aria-label="Filter photos"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {GALLERY_FILTERS.map((filter) => {
              const selected = filter.id === active;
              return (
                <Link
                  key={filter.id}
                  to="/gallery"
                  search={filter.id === "all" ? {} : { show: filter.id }}
                  resetScroll={false}
                  replace
                  aria-current={selected ? "true" : undefined}
                  onClick={() => setOpenIndex(null)}
                  className={cn(
                    "shrink-0 border px-4 py-2 font-display text-lg font-bold tracking-wider whitespace-nowrap uppercase italic transition-colors",
                    selected
                      ? "border-transparent bg-gradient-primary text-primary-foreground shadow-glow"
                      : "bg-card text-muted-foreground hover:border-chrome/60 hover:text-foreground",
                  )}
                >
                  {filter.label}
                </Link>
              );
            })}
          </div>

          <p className="mt-6 text-sm text-muted-foreground" aria-live="polite">
            {items.length} photos
          </p>

          <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {items.map((item, index) => (
              <li key={item.photo}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  className="group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-md border bg-card text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                >
                  <Photo
                    name={item.photo}
                    alt={item.caption}
                    priority={index < 4}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background to-transparent px-3 pt-10 pb-3 font-display text-lg leading-tight font-bold tracking-wide uppercase italic">
                    {item.caption}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Dialog open={current !== undefined} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent
          className="h-dvh w-screen max-w-none grid-rows-[auto_minmax(0,1fr)_auto] gap-0 border-0 bg-background/95 p-0 sm:rounded-none [&>button:last-child]:hidden"
          onOpenAutoFocus={(event) => event.preventDefault()}
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4">
            <div className="min-w-0">
              <DialogTitle className="truncate font-display text-2xl font-extrabold tracking-wide uppercase italic">
                {current?.caption ?? "Photo"}
              </DialogTitle>
              <DialogDescription className="text-sm">
                Photo {(openIndex ?? 0) + 1} of {items.length}
              </DialogDescription>
            </div>
            <DialogClose
              aria-label="Close photo"
              className="grid size-11 cursor-pointer place-items-center border hover:border-chrome"
            >
              <X className="size-5" />
            </DialogClose>
          </div>
          <div className="relative min-h-0 px-2 sm:px-16">
            {current ? (
              <Photo
                key={current.photo}
                name={current.photo}
                alt={current.caption}
                priority
                sizes="100vw"
                className="object-contain"
              />
            ) : null}
          </div>
          <div className="flex items-center justify-center gap-3 py-4">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="grid size-12 cursor-pointer place-items-center border hover:border-chrome"
            >
              <ChevronLeft className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="grid size-12 cursor-pointer place-items-center border hover:border-chrome"
            >
              <ChevronRight className="size-6" />
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <CtaBand title="Want yours to look like this?" />
    </>
  );
}
