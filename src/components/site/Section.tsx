import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="eyebrow flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-10 bg-gradient-primary" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-5xl text-balance sm:text-6xl">{title}</h2>
      {children ? (
        <div className="mt-5 text-lg text-pretty text-muted-foreground">{children}</div>
      ) : null}
    </div>
  );
}

/** A checklist row with the shop's blue slash as the bullet. */
export function SlashList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.7em] h-0.5 w-4 -skew-x-12 bg-gradient-primary"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
