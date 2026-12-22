import { useEffect, useId, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container, SectionHeading } from "./Section";

const CAMARO_BODY = "M126 275L137 244Q150 235 192 232L277 225L350 184Q383 164 423 163L510 163Q549 164 570 185L612 225L764 232Q819 236 856 252L869 276L865 315L846 327H790Q786 264 733 264Q678 264 674 327H316Q314 264 261 264Q209 264 205 327H148L126 310Z";

// Fixed, irregular positions keep server rendering deterministic and beads off the glass and tires.
const BEADS = [
  [177, 255, 2.5], [197, 278, 4], [223, 246, 2], [312, 249, 3.5],
  [342, 269, 5], [359, 247, 2], [375, 295, 3], [397, 257, 4.5],
  [419, 282, 2.5], [439, 246, 3], [456, 300, 4], [478, 268, 5.5],
  [495, 245, 2], [516, 288, 3.5], [538, 261, 2.5], [560, 300, 4],
  [582, 251, 5], [604, 279, 2.5], [627, 246, 3], [647, 298, 4.5],
  [674, 243, 2], [705, 250, 3], [747, 246, 4], [792, 255, 3.5],
  [815, 283, 5], [844, 293, 2.5],
] as const;

function WaterBead({ x, y, radius, fill }: { x: number; y: number; radius: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy={radius * 0.42} rx={radius * 1.12} ry={radius * 0.74} fill="var(--background)" opacity="0.5" />
      <ellipse rx={radius} ry={radius * 0.9} fill={fill} stroke="var(--chrome)" strokeOpacity="0.3" strokeWidth={radius * 0.1} />
      <path d={`M${-radius * 0.66} ${-radius * 0.12}Q${-radius * 0.45} ${-radius * 0.7} ${radius * 0.16} ${-radius * 0.62}`} fill="none" stroke="var(--foreground)" strokeWidth={radius * 0.2} strokeLinecap="round" opacity="0.9" />
      <ellipse cx={radius * 0.32} cy={radius * 0.5} rx={radius * 0.35} ry={radius * 0.12} fill="var(--primary-glow)" opacity="0.7" />
    </g>
  );
}

/** An illustrative coating pass, gloss reveal and water-beading demonstration. */
export function CeramicCoatingAnimation() {
  const [playing, setPlaying] = useState(false);
  const id = useId().replace(/:/g, "");
  const paint = `${id}-paint`;
  const glass = `${id}-glass`;
  const body = `${id}-body`;
  const water = `${id}-water`;
  const macroPaint = `${id}-macro-paint`;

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
          <svg viewBox="0 0 1000 440" role="img" aria-label="A blue 2021 Chevrolet Camaro receives a ceramic coating, shines, then sheds realistic water beads" className="block w-full">
            <defs>
              <linearGradient id={paint} x1="0" y1="0" x2="0.2" y2="1">
                <stop offset="0" stopColor="var(--primary-glow)" />
                <stop offset="0.4" stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--background)" />
              </linearGradient>
              <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="var(--chrome)" stopOpacity="0.3" />
                <stop offset="1" stopColor="var(--background)" />
              </linearGradient>
              <radialGradient id={water} cx="32%" cy="22%" r="78%">
                <stop offset="0" stopColor="var(--foreground)" stopOpacity="0.8" />
                <stop offset="0.2" stopColor="var(--primary-glow)" stopOpacity="0.12" />
                <stop offset="0.58" stopColor="var(--background)" stopOpacity="0.65" />
                <stop offset="0.83" stopColor="var(--primary-glow)" stopOpacity="0.7" />
                <stop offset="1" stopColor="var(--foreground)" stopOpacity="0.55" />
              </radialGradient>
              <linearGradient id={macroPaint} x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="var(--primary-glow)" />
                <stop offset="0.38" stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--background)" />
              </linearGradient>
              <clipPath id={body}>
                <path d={CAMARO_BODY} />
              </clipPath>
            </defs>
            <g fill="none" stroke="var(--border)" strokeWidth="1">
              <path d="M70 80H930 M70 140H930 M70 200H930 M70 260H930 M70 320H930 M70 380H930" />
              <path d="M200 60V390 M400 60V390 M600 60V390 M800 60V390" />
            </g>
            <ellipse cx="500" cy="354" rx="374" ry="20" fill="var(--primary)" opacity="0.12" />
            <path d="M110 357H890" stroke="var(--chrome)" strokeOpacity="0.2" />
            <path d={CAMARO_BODY} fill={`url(#${paint})`} stroke="var(--primary-glow)" strokeWidth="1.5" />
            {/* Low roof, narrow side glass, broad rear haunch and long, sculpted Camaro hood. */}
            <path d="M317 222L365 190Q388 175 416 175H435L430 220Z M447 175H508Q535 177 555 196L579 219L445 220Z" fill={`url(#${glass})`} stroke="var(--background)" strokeWidth="5" />
            <path d="M315 230L336 302Q349 310 375 309H591L592 235 M148 251Q247 243 319 244L591 239L806 251 M328 293Q477 285 587 291 M324 316H670" fill="none" stroke="var(--background)" strokeOpacity="0.65" strokeWidth="2" />
            <path d="M152 244L287 233 M624 229L780 241 M341 274Q466 265 586 274" fill="none" stroke="var(--primary-glow)" strokeOpacity="0.6" strokeWidth="1.5" />
            <path d="M459 234H482" stroke="var(--chrome)" strokeWidth="3" strokeLinecap="round" />
            <path d="M577 216L600 216L609 225H583Z" fill="var(--background)" stroke="var(--primary-glow)" />
            <path d="M793 252L851 258L855 264L806 261Z" fill="var(--foreground)" />
            <path d="M138 249L169 249L166 255L136 256Z" fill="var(--destructive)" />
            <path d="M829 275H867L859 305H819Z M128 289H159L169 311H131Z" fill="var(--background)" />
            <path d="M842 278V299 M850 280V298 M858 282V297" stroke="var(--muted)" strokeWidth="2" />
            <path d="M137 234L130 227H213L223 231 M139 328H207 M317 331H672 M790 329H865" stroke="var(--background)" strokeWidth="6" />
            <text x="636" y="262" fill="var(--chrome)" fontSize="7" letterSpacing="1.6">CAMARO</text>
            <g clipPath={`url(#${body})`}>
              <rect className="coating-layer" x="125" y="145" width="760" height="190" fill="var(--primary-glow)" opacity="0.25" />
              <path className="coating-shine" d="M80 120L155 120L275 360H200Z" fill="var(--foreground)" opacity="0.55" />
            </g>
            {[261, 733].map((x) => (
              <g key={x}>
                <circle cx={x} cy="310" r="49" fill="var(--background)" stroke="var(--muted)" strokeWidth="7" />
                <circle cx={x} cy="310" r="32" fill="var(--secondary)" stroke="var(--chrome)" strokeWidth="3" />
                {[0, 72, 144, 216, 288].map((angle) => (
                  <path key={angle} d={`M${x - 4} 305L${x - 9} 282L${x - 3} 281L${x + 4} 304Z`} transform={`rotate(${angle} ${x} 310)`} fill="var(--chrome)" />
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
            <g clipPath={`url(#${body})`}>
              {BEADS.map(([x, y, radius], index) => (
                <g className="coating-bead" key={x} style={{
                  animationDelay: `${(index % 5) * 0.08}s`,
                  "--bead-drift": `${4 + (index % 4) * 3}px`,
                  "--bead-fall": `${28 + (index % 6) * 9}px`,
                } as CSSProperties}>
                  <WaterBead x={x} y={y} radius={radius} fill={`url(#${water})`} />
                </g>
              ))}
            </g>
            <g className="coating-water-detail">
              <rect x="682" y="35" width="247" height="150" rx="6" fill={`url(#${macroPaint})`} stroke="var(--chrome)" strokeOpacity="0.4" />
              <path d="M698 49Q813 55 914 109" fill="none" stroke="var(--foreground)" strokeOpacity="0.15" strokeWidth="7" />
              {[[710, 82, 9], [751, 64, 4], [773, 109, 13], [823, 77, 7], [858, 118, 10], [898, 65, 5], [725, 135, 6], [806, 143, 5], [897, 150, 8], [871, 48, 3]].map(([x, y, radius], index) => (
                <g key={index} className="coating-macro-bead" style={{ "--bead-drift": `${index % 2 ? 8 : 14}px`, "--bead-fall": `${index % 3 ? 20 : 32}px`, animationDelay: `${(index % 4) * 0.09}s` } as CSSProperties}>
                  <WaterBead x={x ?? 0} y={y ?? 0} radius={radius ?? 1} fill={`url(#${water})`} />
                </g>
              ))}
              <text x="805" y="204" textAnchor="middle" fill="var(--chrome)" fontSize="11" letterSpacing="2">WATER BEADING · CLOSE UP</text>
            </g>
            <text x="500" y="395" textAnchor="middle" fill="var(--chrome)" fontSize="15" letterSpacing="3">2021 CHEVROLET CAMARO</text>
            <text x="500" y="420" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11" letterSpacing="3">THE DETAIL SHOP · CERAMIC COATING</text>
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