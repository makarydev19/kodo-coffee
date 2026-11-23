import type { OriginPoint } from "@/content/types";
import { routes } from "@/content/origins";
import { MAP_VIEWBOX, dotGridPath } from "@/lib/map-geo";

interface OriginMapProps {
  origins: OriginPoint[];
  hq: OriginPoint;
  label: string;
  className?: string;
  preserveAspectRatio?: string;
}

const DOTS = dotGridPath();
const GHOST = routes.join(" ");

/** Dot-matrix world with the HQ → farms route (DESIGN §4.4). Static: route fully drawn, pins visible. */
export function OriginMap({ origins, hq, label, className, preserveAspectRatio = "xMidYMid meet" }: OriginMapProps) {
  return (
    <svg
      viewBox={MAP_VIEWBOX}
      preserveAspectRatio={preserveAspectRatio}
      className={className}
      role="img"
      aria-label={label}
      fill="none"
    >
      <path d={DOTS} fill="var(--color-espresso)" fillOpacity="0.22" />

      {/* ghost underlay of the full route */}
      <path d={GHOST} stroke="var(--color-espresso)" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="2 6" strokeLinecap="round" />

      {routes.map((d, i) => (
        <path
          key={d}
          d={d}
          data-anim="route"
          data-route={i + 1}
          stroke="var(--color-orange)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      ))}

      {/* HQ */}
      <g data-anim="map-hq">
        <rect x={hq.x - 5} y={hq.y - 5} width="10" height="10" fill="var(--color-espresso)" transform={`rotate(45 ${hq.x} ${hq.y})`} />
        <text
          x={hq.x + 14}
          y={hq.y + 4}
          fill="var(--color-espresso)"
          fontSize="11"
          letterSpacing="0.9"
          style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}
        >
          {hq.label}
        </text>
      </g>

      {origins.map((o) => (
        <g key={o.id} data-anim="map-pin" data-pin={o.id} style={{ transformOrigin: `${o.x}px ${o.y}px`, transformBox: "view-box" }}>
          <circle data-anim="map-ripple" cx={o.x} cy={o.y} r="9" stroke="var(--color-orange)" strokeWidth="1.5" opacity="0" style={{ transformOrigin: `${o.x}px ${o.y}px`, transformBox: "view-box" }} />
          <circle cx={o.x} cy={o.y} r="9" fill="var(--color-cream)" />
          <circle cx={o.x} cy={o.y} r="9" stroke="var(--color-cream)" strokeWidth="2" />
          <circle cx={o.x} cy={o.y} r="6" fill="var(--color-orange)" />
          <text
            x={o.x + 14}
            y={o.y + 4}
            fill="var(--color-espresso)"
            fontSize="11"
            letterSpacing="0.9"
            style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}
          >
            {o.label}
          </text>
        </g>
      ))}

      {/* traveller — parked at the last stop in the static state */}
      <g data-anim="route-head">
        <circle cx={origins[origins.length - 1].x} cy={origins[origins.length - 1].y} r="4" fill="var(--color-espresso)" stroke="var(--color-orange)" strokeWidth="2" opacity="0" />
      </g>
    </svg>
  );
}
