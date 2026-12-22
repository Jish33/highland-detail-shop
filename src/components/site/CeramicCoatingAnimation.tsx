import { Component, lazy, Suspense, useCallback, useEffect, useId, useState, type ReactNode } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container, SectionHeading } from "./Section";

const PorscheScene = lazy(() => import("./PorscheCoatingScene"));

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  override render() {
    return this.state.failed ? <div role="status" className="flex h-full items-center justify-center px-8 text-center text-muted-foreground">The 3D demonstration could not load. Please refresh or try a browser with 3D graphics enabled.</div> : this.props.children;
  }
}

function WaterCloseup({ active }: { active: boolean }) {
  const id = useId().replace(/:/g, "");
  return <div className={`pointer-events-none absolute right-4 bottom-4 w-40 rounded-sm border bg-background/90 p-2 transition-opacity sm:right-6 sm:bottom-6 sm:w-56 ${active ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
    <svg viewBox="0 0 220 130" className="w-full">
      <defs>
        <linearGradient id={`${id}-paint`} x2="1" y2="1"><stop stopColor="#f4c633" /><stop offset="1" stopColor="#5e4912" /></linearGradient>
        <radialGradient id={`${id}-water`} cx="28%" cy="22%" r="78%"><stop stopColor="#ffffff" stopOpacity="0.9" /><stop offset="0.23" stopColor="#fff4ae" stopOpacity="0.12" /><stop offset="0.6" stopColor="#211b09" stopOpacity="0.65" /><stop offset="0.86" stopColor="#fff2b4" stopOpacity="0.6" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.65" /></radialGradient>
      </defs>
      <rect width="220" height="130" rx="3" fill={`url(#${id}-paint)`} />
      <path d="M0 10Q110 18 220 83" stroke="#fff" strokeOpacity="0.2" strokeWidth="9" fill="none" />
      {[[24, 34, 8], [59, 19, 4], [88, 64, 13], [137, 35, 7], [169, 85, 10], [201, 23, 5], [36, 97, 6], [118, 108, 5], [202, 112, 8], [178, 12, 3]].map(([x = 0, y = 0, r = 1], i) => <g key={i} transform={`translate(${x} ${y})`}>
        <ellipse cy={r * 0.5} rx={r * 1.1} ry={r * 0.7} fill="#1b1809" opacity="0.5" />
        <ellipse rx={r} ry={r * 0.9} fill={`url(#${id}-water)`} stroke="#fff9dc" strokeOpacity="0.3" strokeWidth={r * 0.08} />
        <path d={`M${-r * 0.6} 0Q${-r * 0.4} ${-r * 0.7} ${r * 0.2} ${-r * 0.6}`} stroke="#fff" strokeWidth={r * 0.18} strokeLinecap="round" fill="none" />
      </g>)}
    </svg>
    <p className="mt-2 text-center font-display text-xs tracking-wider text-chrome uppercase">Water beading · close up</p>
  </div>;
}

export function CeramicCoatingAnimation() {
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState(0);
  const onReady = useCallback(() => setReady(true), []);
  const onStage = useCallback((value: number) => setStage(value), []);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const onChange = () => setPlaying(!preference.matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);
  const loading = <div role="status" className="flex h-full items-center justify-center text-muted-foreground">Loading Porsche 911 GT3 RS…</div>;
  return <section aria-label="Ceramic coating animation" className="border-b bg-surface py-16 sm:py-20">
    <Container>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Protection in motion" title="Watch the finish transform">
          <p>Explore a Porsche 911 GT3 RS in 3D. Watch the coating pass, gloss reveal and water beading.</p>
        </SectionHeading>
        <Button variant="chrome" onClick={() => setPlaying((value) => !value)}>
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}{playing ? "Pause animation" : "Play animation"}
        </Button>
      </div>
      <div className="mt-10 overflow-hidden rounded-md border bg-background" data-testid="coating-demo" data-playing={playing} data-stage={stage} {...(ready ? { "data-scene-ready": "true" } : {})}>
        <div className="relative h-[320px] sm:h-[510px]" role="img" aria-label="Interactive Porsche 911 GT3 RS ceramic coating demonstration">
          <SceneBoundary><ClientOnly fallback={loading}><Suspense fallback={loading}><PorscheScene playing={playing} onReady={onReady} onStage={onStage} /></Suspense></ClientOnly></SceneBoundary>
          {!ready && <div role="status" className="pointer-events-none absolute top-4 right-4 text-xs text-muted-foreground">Loading 3D model…</div>}
          <div className="pointer-events-none absolute top-4 left-4 sm:top-6 sm:left-6">
            <p className="font-display text-lg font-semibold tracking-wider text-chrome uppercase">Porsche 911 GT3 RS</p>
            <p className="mt-1 text-xs text-muted-foreground">Drag to rotate · scroll or pinch to zoom</p>
          </div>
          <WaterCloseup active={stage === 2} />
        </div>
        <div className="grid grid-cols-3 border-t font-display text-sm font-semibold tracking-wider uppercase sm:text-lg">
          {["Apply coating", "Reveal the gloss", "Water beads away"].map((label, index) => <div key={label} className={`px-2 py-5 text-center ${stage === index ? "bg-card text-primary-glow" : "text-muted-foreground"}`}><span className="mr-2 opacity-50">0{index + 1}</span>{label}</div>)}
        </div>
        <div className="flex flex-wrap justify-between gap-2 border-t px-4 py-3 text-xs text-muted-foreground sm:px-6">
          <p>Illustrative 3D demonstration. Coating is transparent; the gloss change is exaggerated for clarity.</p>
          <a href="https://willitblender.dev/assets/631920c3-eed7-415e-a7b6-c936a14dd682" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Model source · CC0</a>
        </div>
      </div>
    </Container>
  </section>;
}
