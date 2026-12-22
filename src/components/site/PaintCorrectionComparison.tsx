import { useState } from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { ChevronsLeftRight } from "lucide-react";

import { Photo } from "./Photo";
import { Container, SectionHeading } from "./Section";

export function PaintCorrectionComparison() {
  const [position, setPosition] = useState(50);

  return (
    <section className="border-b bg-surface py-16 sm:py-24" aria-label="Paint correction comparison">
      <Container>
        <SectionHeading eyebrow="See the difference" title="From swirls to mirror finish">
          <p>Drag the bar to reveal the finish before and after paint correction.</p>
        </SectionHeading>
        <figure className="mt-10">
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-md border bg-card sm:aspect-[16/9]"
            data-testid="paint-comparison"
            data-position={position}
          >
            <Photo name="hood-after" alt="Hood after paint correction with a clear reflection" sizes="(min-width: 1280px) 1152px, 100vw" />
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              data-testid="paint-before-layer"
            >
              <Photo name="hood-before" alt="Hood before paint correction with visible swirls" sizes="(min-width: 1280px) 1152px, 100vw" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-4 z-10 flex justify-between px-4 sm:top-6 sm:px-6" aria-hidden="true">
              <span className="bg-background/85 px-3 py-1.5 font-display text-sm font-bold tracking-[0.2em] uppercase backdrop-blur-sm">Before</span>
              <span className="bg-gradient-primary px-3 py-1.5 font-display text-sm font-bold tracking-[0.2em] text-primary-foreground uppercase">After</span>
            </div>
            <SliderPrimitive.Root
              className="absolute inset-0 z-20 flex touch-pan-y select-none items-center [&>span]:h-full"
              value={[position]}
              onValueChange={(values) => setPosition(values[0] ?? 50)}
              min={0}
              max={100}
              step={1}
            >
              <SliderPrimitive.Track className="relative h-full w-full grow">
                <SliderPrimitive.Range className="absolute h-full" />
              </SliderPrimitive.Track>
              <SliderPrimitive.Thumb
                aria-label="Paint correction before and after"
                aria-valuetext={`${position}% before, ${100 - position}% after`}
                className="relative block h-full w-1 cursor-ew-resize bg-primary-foreground shadow-lg focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary"
              >
                <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-primary-foreground bg-primary text-primary-foreground shadow-lg">
                  <ChevronsLeftRight className="size-6" aria-hidden="true" />
                </span>
              </SliderPrimitive.Thumb>
            </SliderPrimitive.Root>
          </div>
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>Real hood photos from The Detail Shop.</span>
            <span>Slide or use the arrow keys to compare.</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}