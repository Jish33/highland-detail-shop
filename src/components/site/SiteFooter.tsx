import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

import { HoursList } from "./Hours";
import { Photo } from "./Photo";
import { site } from "@/lib/site";

const LINKS = [
  { to: "/detailing", label: "Detailing" },
  { to: "/ceramic-coating", label: "Ceramic Coating" },
  { to: "/ceramic-coating/aftercare-instructions", label: "Coating Aftercare" },
  { to: "/paint-correction", label: "Paint Correction" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about-us", label: "About Us" },
  { to: "/contact-us", label: "Contact Us" },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-surface">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr_1.1fr]">
        <div>
          <div className="h-24 w-28">
            <Photo name="logo" alt="The Detail Shop Auto Detailing" className="object-contain" />
          </div>
          <p className="mt-5 max-w-xs text-muted-foreground">
            Family owned and operated. Detailing cars, trucks and motorcycles in the Hudson Valley
            for over 30 years.
          </p>
          <div className="mt-6 flex gap-2">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Detail Shop on Instagram"
              className="grid size-11 place-items-center border text-muted-foreground transition-colors hover:border-primary-glow hover:text-foreground"
            >
              <Instagram className="size-5" />
            </a>
            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="The Detail Shop on Facebook"
              className="grid size-11 place-items-center border text-muted-foreground transition-colors hover:border-primary-glow hover:text-foreground"
            >
              <Facebook className="size-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-2.5">
            {LINKS.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted-foreground hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Find us</p>
          <ul className="mt-5 space-y-4 text-muted-foreground">
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <MapPin aria-hidden="true" className="mt-1 size-5 text-primary-glow" />
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                {site.addressLine1}
                <br />
                {site.addressLine2}
              </a>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <Phone aria-hidden="true" className="mt-1 size-5 text-primary-glow" />
              <a href={site.phoneHref} className="hover:text-foreground">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
              <Mail aria-hidden="true" className="mt-1 size-5 text-primary-glow" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-foreground">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Hours</p>
          <HoursList className="mt-3 text-[0.95rem]" />
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-5 text-sm text-muted-foreground sm:px-8">
          <p>© {new Date().getFullYear()} The Detail Shop. All rights reserved.</p>
          <p>Gliptone Certified Ceramic Coating Installers</p>
        </div>
      </div>
    </footer>
  );
}
