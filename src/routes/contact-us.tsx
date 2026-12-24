import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { CoatingHelper } from "@/components/site/CoatingHelper";
import { askCoatingHelper } from "@/lib/coating-helper.transport";
import { sendCoatingEnquiry } from "@/lib/coating-enquiry.functions";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";

import { BookButton } from "@/components/site/Actions";
import { HoursList, OpenStatus } from "@/components/site/Hours";
import { PageHero } from "@/components/site/PageHero";
import { Container } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export const Route = createFileRoute("/contact-us")({
  head: () => ({
    meta: [
      { title: "Contact & Hours | The Detail Shop, Highland NY" },
      {
        name: "description",
        content:
          "Call 914-224-2063 or book online. The Detail Shop, 244 Upper North Road, Suite 3, Highland, NY 12528. Open Monday to Friday 9 to 5, Saturday 9 to 12.",
      },
      { property: "og:title", content: "Contact Us | The Detail Shop" },
      {
        property: "og:description",
        content: "Call to book an appointment today: 914-224-2063. Find our address and hours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const submitEnquiry = useServerFn(sendCoatingEnquiry);
  const enquiry = useMutation({ mutationFn: submitEnquiry });
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title={
          <>
            Call to book <span className="text-gradient-primary">an appointment today</span>
          </>
        }
        lead="Thank you for visiting our website. We hope we can offer the service you are looking for and we hope to see you soon. If you have any questions feel free to call or email us."
        image="contact-porsche-carbon-hood"
        imageAlt="Gray Porsche 911 GT3 RS with a carbon-fiber hood inside the shop"
      >
        <BookButton />
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-6 lg:grid-cols-3">
          <a
            href={site.phoneHref}
            className="group rounded-md border bg-card p-7 transition-colors hover:border-primary-glow sm:p-9"
          >
            <Phone aria-hidden="true" className="size-8 text-primary-glow" />
            <h2 className="mt-6 text-2xl text-muted-foreground">Call</h2>
            <p className="mt-2 font-display text-4xl font-extrabold tracking-tight italic sm:text-5xl">
              {site.phoneDisplay}
            </p>
            <OpenStatus className="mt-4 text-muted-foreground" />
          </a>
          <a
            href={`mailto:${site.email}`}
            className="group rounded-md border bg-card p-7 transition-colors hover:border-primary-glow sm:p-9"
          >
            <Mail aria-hidden="true" className="size-8 text-primary-glow" />
            <h2 className="mt-6 text-2xl text-muted-foreground">Email</h2>
            <p className="mt-3 text-xl font-medium break-all">{site.email}</p>
          </a>
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-md border bg-card p-7 transition-colors hover:border-primary-glow sm:p-9"
          >
            <MapPin aria-hidden="true" className="size-8 text-primary-glow" />
            <h2 className="mt-6 text-2xl text-muted-foreground">Visit</h2>
            <p className="mt-3 text-xl font-medium">
              {site.addressLine1}
              <br />
              {site.addressLine2}
            </p>
          </a>
        </Container>

        <Container className="mt-6">
          <CoatingHelper
            onAsk={askCoatingHelper}
            onEnquire={(data) => enquiry.mutateAsync({ data })}
          />
        </Container>

        <Container className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div className="rounded-md border bg-card p-7 sm:p-9">
            <p className="eyebrow">Hours</p>
            <HoursList className="mt-4" />
            <div className="mt-8 border-t pt-7">
              <p className="eyebrow">Check out our social medias for more</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button asChild variant="chrome" size="lg" className="px-5 text-base">
                  <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
                    <Instagram aria-hidden="true" />
                    Instagram
                  </a>
                </Button>
                <Button asChild variant="chrome" size="lg" className="px-5 text-base">
                  <a href={site.facebookUrl} target="_blank" rel="noopener noreferrer">
                    <Facebook aria-hidden="true" />
                    Facebook
                  </a>
                </Button>
              </div>
            </div>
          </div>
          <div className="min-h-[26rem] overflow-hidden rounded-md border bg-card">
            <iframe
              title="Map showing The Detail Shop at 244 Upper North Road, Highland, NY"
              src={site.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[26rem] w-full"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
