import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";

import { BookButton } from "./Actions";
import { Photo } from "./Photo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/lib/site";

const NAV = [
  { to: "/detailing", label: "Detailing" },
  { to: "/ceramic-coating", label: "Ceramic Coating" },
  { to: "/paint-correction", label: "Paint Correction" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about-us", label: "About" },
  { to: "/contact-us", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto grid h-18 w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 sm:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="The Detail Shop, home">
          <span className="block h-12 w-14 shrink-0">
            <Photo name="logo" alt="" priority className="object-contain" />
          </span>
          <span className="hidden min-w-0 leading-none sm:block lg:hidden xl:block">
            <span className="block truncate font-display text-xl font-extrabold tracking-wide uppercase italic">
              The Detail Shop
            </span>
            <span className="block truncate text-[0.7rem] tracking-[0.3em] text-muted-foreground uppercase">
              Highland, NY
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden items-center lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="relative px-3 py-2 font-display text-[1.05rem] font-semibold tracking-wider text-muted-foreground uppercase transition-colors hover:text-foreground"
                activeProps={{
                  className:
                    "text-foreground after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:-skew-x-12 after:bg-gradient-primary",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            href={site.phoneHref}
            className="ml-3 hidden items-center gap-2 font-display text-lg font-bold tracking-wide whitespace-nowrap text-foreground italic hover:text-primary-glow md:flex"
          >
            <Phone aria-hidden="true" className="size-4 text-primary-glow" />
            {site.phoneDisplay}
          </a>
          <BookButton size="lg" label="Book now" className="ml-3 hidden px-5 text-base sm:inline-flex" />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="ml-1 lg:hidden" aria-label="Open menu">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[86%] flex-col gap-0 overflow-y-auto">
              <SheetHeader className="text-left">
                <SheetTitle className="font-display text-2xl font-extrabold uppercase italic">
                  The Detail Shop
                </SheetTitle>
                <SheetDescription>{site.tagline}</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="mt-6 flex flex-col divide-y border-y">
                {[{ to: "/", label: "Home" } as const, ...NAV].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    activeOptions={{ exact: true }}
                    className="py-3.5 font-display text-2xl font-bold tracking-wide text-muted-foreground uppercase italic"
                    activeProps={{ className: "text-foreground" }}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 flex flex-col gap-3">
                <BookButton label="Book online" />
                <Button asChild variant="chrome" size="xl">
                  <a href={site.phoneHref}>
                    <Phone aria-hidden="true" />
                    Call {site.phoneDisplay}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
