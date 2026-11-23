import type { BrewMethodId } from "@/content/types";

const S = {
  stroke: "var(--color-cream)",
  strokeWidth: 2.5,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
  fill: "none",
};

function Stroke(props: React.SVGProps<SVGPathElement>) {
  return <path data-anim="brew-device-stroke" {...S} {...props} />;
}

function Liquid({ d, surface }: { d: string; surface: string }) {
  return (
    <g data-anim="brew-liquid">
      <path d={d} fill="var(--color-roast)" />
      <path d={surface} stroke="var(--color-orange)" strokeWidth="2" strokeLinecap="round" fill="none" />
    </g>
  );
}

const devices: Record<BrewMethodId, React.ReactNode> = {
  pourover: (
    <>
      {/* liquid in the carafe, clipped at y ≥ 196 */}
      <Liquid d="M72 196 H168 L172 214 Q172 222 164 222 H76 Q68 222 68 214 Z" surface="M72 196 H168" />
      <Stroke d="M60 70 L180 70 L140 150 L100 150 Z" />
      <Stroke d="M50 70 H190" />
      <Stroke d="M88 84 L108 140 M120 84 L120 140 M152 84 L132 140" strokeWidth={1.5} />
      <Stroke d="M80 160 H160 L172 214 Q172 222 164 222 H76 Q68 222 68 214 Z" />
      <Stroke d="M200 30 C180 34 170 46 162 62" />
      <Stroke d="M120 150 V160" strokeDasharray="2 6" strokeWidth={2} />
    </>
  ),
  aeropress: (
    <>
      <Liquid d="M72 204 H168 V224 Q168 228 164 228 H76 Q72 228 72 224 Z" surface="M72 204 H168" />
      <Stroke d="M92 20 H148 V60 H92 Z" />
      <Stroke d="M86 40 H154 V164 Q154 170 148 170 H92 Q86 170 86 164 Z" />
      <Stroke d="M98 70 H142 M98 100 H142 M98 130 H142" strokeWidth={1.5} />
      <Stroke d="M80 170 H160 V180 H80 Z" />
      <Stroke d="M70 186 H170 V224 Q170 230 164 230 H76 Q70 230 70 224 Z" />
    </>
  ),
  frenchpress: (
    <>
      <Liquid d="M72 132 H168 V200 Q168 208 160 208 H80 Q72 208 72 200 Z" surface="M72 132 H168" />
      <Stroke d="M70 60 H170 V200 Q170 210 160 210 H80 Q70 210 70 200 Z" />
      <Stroke d="M64 60 H176 M64 210 H176 M78 60 V210 M162 60 V210" strokeWidth={1.5} />
      <Stroke d="M120 26 V120" />
      <circle data-anim="brew-device-stroke" cx="120" cy="18" r="8" {...S} />
      <Stroke d="M74 120 H166" />
      <Stroke d="M170 90 C200 90 200 170 170 170" />
    </>
  ),
  espresso: (
    <>
      <Liquid d="M92 178 H148 V196 Q148 208 136 208 H104 Q92 208 92 196 Z" surface="M92 178 H148" />
      <Stroke d="M60 70 H180 V90 H60 Z" />
      <Stroke d="M180 80 H226" />
      <Stroke d="M104 90 V102 M136 90 V102" />
      <Stroke d="M104 106 V156 M136 106 V156" strokeDasharray="2 6" strokeWidth={2} />
      <Stroke d="M90 160 H150 V196 Q150 210 136 210 H104 Q90 210 90 196 Z" />
      <Stroke d="M150 172 C164 172 164 192 150 192" />
      <Stroke d="M70 214 H170" />
      <Stroke d="M84 40 H156 V70" strokeWidth={1.5} />
    </>
  ),
};

interface BrewDeviceProps {
  method: BrewMethodId;
  title: string;
  className?: string;
}

/** Cream line-drawing of a brew device (DESIGN §4.6). */
export function BrewDevice({ method, title, className }: BrewDeviceProps) {
  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label={title}>
      {devices[method]}
    </svg>
  );
}
