import { useEffect, useId, useState } from "react";
import { Pause, Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container, SectionHeading } from "./Section";

/** An illustrative coating pass, gloss reveal and water-beading demonstration. */
export function CeramicCoatingAnimation() {
  const [playing, setPlaying] = useState(false);
  const id = useId().replace(/:/g, "");
  const paint = `${id}-paint`;
  const glass = `${id}-glass`;
  const body = `${id}-body`;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const onChange = () => setPlaying(!preference.matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  return (
    <section aria-label="Ceramic coating animation" className="border-b bg-surface py-16 sm:py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Protection in motion" title="Watch the finish transform">
            <p>A closer look at application, gloss and water beading. An illustrated demonstration.</p>
          </SectionHeading>
          <Button variant="chrome" onClick={() => setPlaying((value) => !value)}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {playing ? "Pause animation" : "Play animation"}
          </Button>
        </div>

        <div className="coating-demo mt-10 overflow-hidden rounded-md border bg-background" data-playing={playing}>
          <svg viewBox="0 0 1000 440" role="img" aria-label="A blue sports car receives a ceramic coating, shines, then repels water droplets" className="block w-full">
            <defs>
              <linearGradient id={paint} x1="0" y1="0" x2="0.2" y2="1">
                <stop offset="0" stopColor="var(--primary-glow)" />
                <stop offset="0.4" stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--background)" />
              </linearGradient>
              <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="var(--chrome)" stopOpacity="0.5" />
                <stop offset="1" stopColor="var(--background)" />
              </linearGradient>
              <clipPath id={body}>
                <path d="M130 284 L154 250 Q168 237 270 230 L355 166 Q375 151 420 151 L556 151 Q585 154 646 215 L778 235 Q844 243 859 273 L871 315 Q859 332 813 333 L183 333 Q127 330 130 284Z" />
              </clipPath>
            </defs>
            <g fill="none" stroke="var(--border)" strokeWidth="1">
              <path d="M70 80H930 M70 140H930 M70 200H930 M70 260H930 M70 320H930 M70 380H930" />
              <path d="M200 60V390 M400 60V390 M600 60V390 M800 60V390" />
            </g>
            <ellipse cx="500" cy="354" rx="374" ry="20" fill="var(--primary)" opacity="0.12" />
            <path d="M110 357H890" stroke="var(--chrome)" strokeOpacity="0.2" />
            <path d="M130 284 L154 250 Q168 237 270 230 L355 166 Q375 151 420 151 L556 151 Q585 154 646 215 L778 235 Q844 243 859 273 L871 315 Q859 332 813 333 L183 333 Q127 330 130 284Z" fill={`url(#${paint})`} stroke="var(--primary-glow)" strokeWidth="2" />
            <path d="M296 227 L369 171 Q385 162 420 162H458V223Z M471 162H548 Q572 165 621 218L471 222Z" fill={`url(#${glass})`} stroke="var(--chrome)" strokeOpacity="0.5" strokeWidth="2" />
            <path d="M461 237V309L334 310 M624 232L634 306 M170 268L817 269 M335 237L327 299" fill="none" stroke="var(--background)" strokeOpacity="0.65" strokeWidth="2" />
            <path d="M484 242H511" stroke="var(--chrome)" strokeWidth="3" strokeLinecap="round" />
            <path d="M794 253L841 267L845 278H804Z" fill="var(--foreground)" />
            <path d="M141 272H160V291H135" fill="var(--primary-glow)" />
            <path d="M814 305H855 M151 314H187" stroke="var(--background)" strokeWidth="8" />
            <g clipPath={`url(#${body})`}>
              <rect className="coating-layer" x="125" y="145" width="760" height="190" fill="var(--primary-glow)" opacity="0.25" />
              <path className="coating-shine" d="M80 120L155 120L275 360H200Z" fill="var(--foreground)" opacity="0.55" />
            </g>
            {[260, 737].map((x) => (
              <g key={x}>
                <circle cx={x} cy="310" r="49" fill="var(--background)" stroke="var(--muted)" strokeWidth="7" />
                <circle cx={x} cy="310" r="32" fill="var(--secondary)" stroke="var(--chrome)" strokeWidth="3" />
                {[0, 60, 120].map((angle) => (
                  <path key={angle} d={`M${x - 26} 310H${x + 26}`} transform={`rotate(${angle} ${x} 310)`} stroke="var(--chrome)" strokeWidth="6" />
                ))}
                <circle cx={x} cy="310" r="8" fill="var(--background)" stroke="var(--chrome)" strokeWidth="2" />
              </g>
            ))}
            <g className="coating-applicator">
              <path d="M0 -44V-8" stroke="var(--chrome)" strokeWidth="12" strokeLinecap="round" />
              <rect x="-34" y="-11" width="68" height="25" rx="5" fill="var(--chrome)" />
              <rect x="-34" y="7" width="68" height="9" rx="2" fill="var(--primary-glow)" />
              <path d="M-21 -4H21" stroke="var(--background)" strokeWidth="3" />
            </g>
            <g className="coating-sparkles" fill="var(--foreground)">
              <path d="M660 228l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z M389 267l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z" />
            </g>
            <g className="coating-beads" fill="var(--primary-glow)" stroke="var(--foreground)" strokeWidth="1.5">
              {[325, 407, 493, 576, 662, 797].map((x, index) => (
                <g key={x} style={{ animationDelay: `${index * 0.12}s` }}>
                  <ellipse cx={x} cy={index % 2 === 0 ? 254 : 285} rx="7" ry="5" />
                  <path d={`M${x - 3} ${index % 2 === 0 ? 252 : 283}h3`} strokeLinecap="round" />
                </g>
              ))}
            </g>
            <text x="500" y="413" textAnchor="middle" fill="var(--muted-foreground)" fontSize="13" letterSpacing="3">THE DETAIL SHOP · CERAMIC COATING</text>
          </svg>
          <div className="grid grid-cols-3 border-t font-display text-sm font-semibold tracking-wider uppercase sm:text-lg">
            {["Apply coating", "Reveal the gloss", "Water beads away"].map((label, index) => (
              <div key={label} className={`coating-step coating-step-${index} px-2 py-5 text-center`}>
                <span className="mr-2 opacity-50">0{index + 1}</span>{label}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}