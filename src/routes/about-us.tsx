import { createFileRoute } from "@tanstack/react-router";

import { BookButton, CallButton } from "@/components/site/Actions";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Photo } from "@/components/site/Photo";
import { Container, SectionHeading } from "@/components/site/Section";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: [
      { title: "About Doug & Josh Calli | The Detail Shop, Highland NY" },
      {
        name: "description",
        content:
          "A family owned detail shop serving Orange, Dutchess and Ulster County for over 30 years. Gliptone Certified Ceramic Coating Installers.",
      },
      { property: "og:title", content: "About Us | The Detail Shop" },
      {
        property: "og:description",
        content:
          "Meet Doug and Josh Calli, the father and son behind The Detail Shop in Highland, NY.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Get to <span className="text-gradient-primary">know us</span>
          </>
        }
        lead="We have provided our detailing services to customers in Orange, Dutchess and Ulster County for over 30 years."
        image="shop-gt500-bay"
        imageAlt="White Shelby GT500 at the shop's bay door"
      >
        <BookButton />
        <CallButton />
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="clip-angle aspect-square overflow-hidden bg-card">
            <Photo
              name="doug-polishing"
              alt="Doug Calli machine polishing a black panel"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Master trainer" title="Doug Calli">
              <p>
                Doug has traveled all over the world training professionals in this industry on the
                techniques and procedures of ceramic coatings and all phases of auto detailing.
              </p>
              <p className="mt-4">
                We are Gliptone Certified Ceramic Coating Installers with over 30 years in the
                industry.
              </p>
            </SectionHeading>
            <dl className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-md border bg-border">
              <div className="bg-card p-6">
                <dt className="text-sm text-muted-foreground">In the industry</dt>
                <dd className="mt-1 font-display text-5xl font-extrabold text-chrome italic">
                  30+ yrs
                </dd>
              </div>
              <div className="bg-card p-6">
                <dt className="text-sm text-muted-foreground">Counties served</dt>
                <dd className="mt-1 font-display text-5xl font-extrabold text-chrome italic">3</dd>
              </div>
            </dl>
          </div>
        </Container>
      </section>

      <section className="relative border-y bg-surface py-20 sm:py-28">
        <div aria-hidden="true" className="absolute inset-0 bg-pinstripe" />
        <Container className="relative">
          <SectionHeading eyebrow="Certified" title="Recognized by GT Quartz & Gliptone">
            <p>Father and son, both trained and recognized by the makers of our coatings.</p>
          </SectionHeading>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <figure className="rounded-md border bg-card p-4">
              <div className="aspect-[4/3] overflow-hidden">
                <Photo
                  name="cert-doug-master-trainer"
                  alt="GT Quartz certificate honoring Doug Calli as Master Trainer"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <figcaption className="px-2 pt-5 pb-3">
                <h3 className="text-3xl">Doug Calli</h3>
                <p className="mt-1 text-muted-foreground">Master Trainer, Gliptone and GT Quartz</p>
              </figcaption>
            </figure>
            <figure className="rounded-md border bg-card p-4">
              <div className="aspect-[4/3] overflow-hidden">
                <Photo
                  name="cert-josh-applicator"
                  alt="GT Quartz Authorized Applicator certificate for Joshua Calli"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <figcaption className="px-2 pt-5 pb-3">
                <h3 className="text-3xl">Josh Calli</h3>
                <p className="mt-1 text-muted-foreground">Authorized Applicator, GT Quartz</p>
              </figcaption>
            </figure>
            <figure className="rounded-md border bg-card p-4">
              <div className="aspect-[4/3] overflow-hidden">
                <Photo
                  name="gt-quartz-award"
                  alt="GT Quartz award recognizing Doug Calli and The Detail Shop"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>
              <figcaption className="px-2 pt-5 pb-3">
                <h3 className="text-3xl">The Detail Shop</h3>
                <p className="mt-1 text-muted-foreground">
                  Honored by GT Quartz for passion and unconditional commitment
                </p>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <CtaBand title="Come see the shop" text="Book online, call, or stop by 244 Upper North Road." />
    </>
  );
}
