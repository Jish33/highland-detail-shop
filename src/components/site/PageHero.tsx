import type { ReactNode } from "react";

import { Photo } from "./Photo";
import { Container } from "./Section";
import { cn } from "@/lib/utils";
import type { PhotoName } from "@/lib/photos";

/** The banner at the top of every inner page. */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  imageClassName,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  image: PhotoName;
  imageAlt: string;
  /** Extra classes for the background photo, e.g. to scale it back. */
  imageClassName?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b">
      <div className="absolute inset-0 -z-10">
        <Photo
          name={image}
          alt={imageAlt}
          priority
          sizes="100vw"
          className={cn("opacity-45", imageClassName)}
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-fade-bottom" />
      </div>
      <Container className="pt-20 pb-16 sm:pt-28 sm:pb-24">
        <p className="eyebrow animate-rise flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-10 bg-gradient-primary" />
          {eyebrow}
        </p>
        <h1 className="animate-rise mt-5 max-w-4xl text-6xl text-balance sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        <p className="animate-rise mt-6 max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">
          {lead}
        </p>
        {children ? <div className="animate-rise mt-9 flex flex-wrap gap-3">{children}</div> : null}
      </Container>
    </section>
  );
}
