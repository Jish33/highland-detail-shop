import { BookButton, CallButton } from "./Actions";
import { Container } from "./Section";

export function CtaBand({
  title = "Ready for that new-car look?",
  text = "Book a time online, or call and talk it through with Doug and Josh.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-y bg-surface">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-pinstripe" />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
      />
      <Container className="grid items-center gap-8 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <h2 className="text-5xl text-balance sm:text-6xl">
            <span className="text-chrome">{title}</span>
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <BookButton />
          <CallButton />
        </div>
      </Container>
    </section>
  );
}
