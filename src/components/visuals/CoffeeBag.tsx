import { useId, type CSSProperties } from "react";
import type { ProductId } from "@/content/types";
import { getProduct } from "@/content/products";

const BODY = "M48 64 L272 64 L286 392 Q288 418 262 420 L58 420 Q32 418 34 392 Z";
const RATIO = 320 / 440;

/** 19 crimp teeth (period 12px) along the top of the seal band, y 40–46. */
const CRIMP = (() => {
  const pts: string[] = ["46,47"];
  for (let i = 0; i < 19; i++) {
    pts.push(`${46 + i * 12 + 6},40`, `${46 + (i + 1) * 12},47`);
  }
  return pts.join(" ");
})();

function useSafeId() {
  return useId().replace(/[^a-zA-Z0-9_-]/g, "");
}

interface FaceProps {
  product: ProductId;
  title?: string;
  decorative?: boolean;
  className?: string;
  style?: CSSProperties;
  anim?: string;
}

/** One full bag face (DESIGN §4.1). viewBox 0 0 320 440, ids namespaced with useId. */
export function BagFace({ product, title, decorative, className, style, anim }: FaceProps) {
  const uid = useSafeId();
  const id = (n: string) => `${n}-${uid}`;
  const p = getProduct(product);
  const ink = p.label.text;
  const a11yTitle = title ?? `${p.name} coffee bag with ${p.label.colorName} label`;

  return (
    <svg
      viewBox="0 0 320 440"
      className={className}
      style={style}
      data-anim={anim}
      {...(decorative ? { "aria-hidden": true, focusable: false } : { role: "img", "aria-labelledby": id("t") })}
    >
      {!decorative && <title id={id("t")}>{a11yTitle}</title>}
      <defs>
        <linearGradient id={id("kraft")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#C9A576" />
          <stop offset="22%" stopColor="#E6C79C" />
          <stop offset="50%" stopColor="#EBD0A9" />
          <stop offset="78%" stopColor="#D9B686" />
          <stop offset="100%" stopColor="#B58D5E" />
        </linearGradient>
        <linearGradient id={id("tin")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#7E7468" />
          <stop offset="50%" stopColor="#B8AFA3" />
          <stop offset="100%" stopColor="#7E7468" />
        </linearGradient>
        <linearGradient id={id("spec")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="rgb(255,248,235)" stopOpacity="0" />
          <stop offset="30%" stopColor="rgb(255,248,235)" stopOpacity="0.35" />
          <stop offset="42%" stopColor="rgb(255,248,235)" stopOpacity="0" />
        </linearGradient>
        <filter id={id("paper")} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="noise" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0.42  0 0 0 0 0.26  0 0 0 0 0.16  0 0 0 0.18 0"
            result="tint"
          />
          <feComposite in="tint" in2="SourceGraphic" operator="in" />
        </filter>
        <filter id={id("shadow")} x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <clipPath id={id("body")}>
          <path d={BODY} />
        </clipPath>
      </defs>

      {/* 1 ground shadow */}
      <ellipse cx="160" cy="430" rx="120" ry="10" fill="var(--color-espresso)" opacity="0.25" filter={`url(#${id("shadow")})`} />
      {/* 2 body */}
      <path d={BODY} fill={`url(#${id("kraft")})`} />
      {/* 3 kraft texture */}
      <path d={BODY} fill="#000" filter={`url(#${id("paper")})`} />
      {/* 4 side gussets + folds */}
      <path d="M48 64 L70 64 L60 420 L58 420 Q32 418 34 392 Z" fill="var(--color-espresso)" opacity="0.18" />
      <path d="M250 64 L272 64 L286 392 Q288 418 262 420 L262 420 Z" fill="var(--color-espresso)" opacity="0.22" />
      <path d="M70 76 L60 420 M250 76 L262 420" stroke="var(--color-espresso)" strokeOpacity="0.15" strokeWidth="1" fill="none" />
      {/* 5 top seal, crimped */}
      <rect x="46" y="46" width="228" height="24" rx="3" fill="#D2AF80" />
      <polygon points={CRIMP} fill="#D2AF80" />
      <g stroke="var(--color-espresso)" strokeOpacity="0.12" strokeWidth="1">
        {Array.from({ length: 10 }, (_, i) => {
          const x = 62 + i * 21.8;
          return <line key={i} x1={x} x2={x} y1="48" y2="68" />;
        })}
      </g>
      {/* 6 tin-tie */}
      <rect x="40" y="66" width="240" height="10" rx="5" fill={`url(#${id("tin")})`} />
      {/* 7 degassing valve */}
      <circle cx="160" cy="112" r="11" fill="#2E1A10" />
      <circle cx="160" cy="112" r="6" fill="#4A2D1C" />
      <g fill="var(--color-cream)" opacity="0.5">
        <circle cx="157" cy="109" r="1.2" />
        <circle cx="163" cy="110" r="1.2" />
        <circle cx="160" cy="115" r="1.2" />
      </g>
      {/* 8 label */}
      <rect x="76" y="148" width="168" height="200" rx="14" fill={p.label.fill} />
      <g fill={ink} textAnchor="middle">
        <circle cx="160" cy="180" r="18" fill="none" stroke={ink} strokeWidth="2.5" />
        <text x="160" y="187" fontSize="20" style={{ fontFamily: "var(--font-display)", fontWeight: 800 }}>
          K
        </text>
        <text x="160" y="216" fontSize="11" letterSpacing="3" style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}>
          KŌDO
        </text>
        <text
          x="160"
          y={p.labelLines.length > 1 ? 243 : 252}
          fontSize="22"
          style={{ fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.02em" }}
        >
          {p.labelLines.map((line, i) => (
            <tspan key={line} x="160" dy={i === 0 ? 0 : 23}>
              {line}
            </tspan>
          ))}
        </text>
        <path d="M90 290 H140 l6 -14 l8 26 l6 -18 l4 6 H230" fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <text x="160" y="318" fontSize="9" letterSpacing="0.6" style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}>
          {p.labelOrigin}
        </text>
        {[0, 1, 2, 3, 4].map((i) => (
          <circle
            key={i}
            cx={136 + i * 12}
            cy="334"
            r="4"
            fill={i < p.roast ? ink : "none"}
            stroke={ink}
            strokeWidth="1.5"
          />
        ))}
      </g>
      {/* 9 specular highlight */}
      <rect
        x="30"
        y="40"
        width="260"
        height="384"
        fill={`url(#${id("spec")})`}
        clipPath={`url(#${id("body")})`}
        style={{ mixBlendMode: "screen" }}
      />
      {/* 10 bottom gusset curve */}
      <path d="M58 404 Q160 396 262 404" fill="none" stroke="var(--color-espresso)" strokeOpacity="0.2" strokeWidth="1.5" />
    </svg>
  );
}

export interface CoffeeBagProps {
  product: ProductId;
  /** height in px; omit to size with className (height) */
  size?: number;
  face?: "single" | "dual";
  frontProduct?: ProductId;
  backProduct?: ProductId;
  title?: string;
  decorative?: boolean;
  className?: string;
  /** extra data-anim on the outer element */
  anim?: string;
}

export function CoffeeBag({
  product,
  size,
  face = "single",
  frontProduct,
  backProduct,
  title,
  decorative,
  className = "",
  anim,
}: CoffeeBagProps) {
  const dims: CSSProperties | undefined = size ? { height: size, width: Math.round(size * RATIO) } : undefined;

  if (face === "single") {
    return (
      <BagFace
        product={product}
        title={title}
        decorative={decorative}
        anim={anim}
        className={`block aspect-[320/440] ${size ? "" : "h-full w-auto"} ${className}`}
        style={dims}
      />
    );
  }

  const front = frontProduct ?? product;
  const back = backProduct ?? product;
  return (
    <div className={`bag-dual relative aspect-[320/440] ${size ? "" : "h-full"} ${className}`} style={dims} data-anim={anim}>
      <div className="bag-rotor" data-anim="bag-rotor">
        <div className="bag-edge" aria-hidden="true" />
        <BagFace product={front} decorative={decorative} className="bag-face bag-face-front h-full w-full" anim="bag-face-front" />
        <BagFace product={back} decorative className="bag-face bag-face-back h-full w-full" anim="bag-face-back" />
      </div>
    </div>
  );
}
