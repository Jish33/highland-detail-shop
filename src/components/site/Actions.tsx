import { ArrowUpRight, Phone } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";
import { site } from "@/lib/site";

type Size = NonNullable<ButtonProps["size"]>;

export function BookButton({
  size = "xl",
  label = "Book online",
  className,
}: {
  size?: Size;
  label?: string;
  className?: string;
}) {
  return (
    <Button asChild variant="hero" size={size} {...(className ? { className } : {})}>
      <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer">
        {label}
        <ArrowUpRight aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </Button>
  );
}

export function CallButton({ size = "xl", className }: { size?: Size; className?: string }) {
  return (
    <Button asChild variant="chrome" size={size} {...(className ? { className } : {})}>
      <a href={site.phoneHref}>
        <Phone aria-hidden="true" />
        <span>
          <span className="sr-only">Call </span>
          {site.phoneDisplay}
        </span>
      </a>
    </Button>
  );
}
