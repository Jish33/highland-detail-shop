import { Maximize2 } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { PhotoName } from "@/lib/photos";
import { Photo } from "./Photo";

export interface BeforeAfterProps {
  before: PhotoName;
  after: PhotoName;
  title: string;
  note?: string;
  /** Let visitors open either photo in a larger dialog. */
  enlargeable?: boolean;
}

/** Two real photos of the same job, side by side. */
export function BeforeAfter({ before, after, title, note, enlargeable = false }: BeforeAfterProps) {
  const photos = [
    {
      name: before,
      label: "Before",
      badgeClass: "bg-background/85 text-muted-foreground",
    },
    {
      name: after,
      label: "After",
      badgeClass: "bg-gradient-primary text-primary-foreground",
    },
  ] as const;

  return (
    <figure className="group">
      <div className="grid grid-cols-2 gap-1 overflow-hidden rounded-md border bg-card">
        {photos.map((item) => {
          const alt = `${title}, ${item.label.toLowerCase()}`;
          const image = <Photo name={item.name} alt={alt} sizes="(min-width: 1024px) 25vw, 50vw" />;
          const badge = (
            <span
              className={`absolute top-3 left-3 px-2.5 py-1 font-display text-sm font-semibold tracking-[0.2em] uppercase backdrop-blur-sm ${item.badgeClass}`}
            >
              {item.label}
            </span>
          );

          return (
            <div key={item.label} className="relative aspect-[3/4]">
              {enlargeable ? (
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      aria-label={`Enlarge ${alt}`}
                      className="absolute inset-0 cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary"
                    >
                      {image}
                      {badge}
                      <span
                        aria-hidden="true"
                        className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-sm border bg-background/85 text-chrome backdrop-blur-sm"
                      >
                        <Maximize2 className="size-4" />
                      </span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="flex h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-6xl flex-col overflow-hidden p-4 sm:p-6">
                    <div>
                      <DialogTitle className="pr-8 font-display text-2xl font-extrabold tracking-wide uppercase italic">
                        {title}
                      </DialogTitle>
                      <DialogDescription>{item.label} photo</DialogDescription>
                    </div>
                    <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden">
                      <Photo name={item.name} alt={alt} priority sizes="100vw" className="object-contain" />
                    </div>
                  </DialogContent>
                </Dialog>
              ) : (
                <>
                  {image}
                  {badge}
                </>
              )}
            </div>
          );
        })}
      </div>
      <figcaption className="mt-3">
        <span className="font-display text-xl font-bold tracking-wide uppercase italic">{title}</span>
        {note ? <span className="block text-sm text-muted-foreground">{note}</span> : null}
      </figcaption>
    </figure>
  );
}
