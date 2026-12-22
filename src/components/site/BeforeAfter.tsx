import { Photo } from "./Photo";
import type { PhotoName } from "@/lib/photos";

/** Two real photos of the same job, side by side. */
export function BeforeAfter({
  before,
  after,
  title,
  note,
}: {
  before: PhotoName;
  after: PhotoName;
  title: string;
  note?: string;
}) {
  return (
    <figure className="group">
      <div className="grid grid-cols-2 gap-1 overflow-hidden rounded-md border bg-card">
        <div className="relative aspect-[3/4]">
          <Photo name={before} alt={`${title}, before`} sizes="(min-width: 1024px) 25vw, 50vw" />
          <span className="absolute top-3 left-3 bg-background/85 px-2.5 py-1 font-display text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase backdrop-blur-sm">
            Before
          </span>
        </div>
        <div className="relative aspect-[3/4]">
          <Photo name={after} alt={`${title}, after`} sizes="(min-width: 1024px) 25vw, 50vw" />
          <span className="absolute top-3 left-3 bg-gradient-primary px-2.5 py-1 font-display text-sm font-semibold tracking-[0.2em] text-primary-foreground uppercase">
            After
          </span>
        </div>
      </div>
      <figcaption className="mt-3">
        <span className="font-display text-xl font-bold tracking-wide uppercase italic">{title}</span>
        {note ? <span className="block text-sm text-muted-foreground">{note}</span> : null}
      </figcaption>
    </figure>
  );
}
