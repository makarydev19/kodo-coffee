import { useId } from "react";

export const ECG_PATH =
  "M0 80 H880 l14 -6 l10 6 h18 l10 -58 l14 116 l12 -78 l8 18 h40 l14 -6 l10 6 h18 l10 -58 l14 116 l12 -78 l8 18 H1440";
/** Hero variant: same trace, flat tail extended 200 units so the viewBox can start at x=200. */
export const ECG_HERO_PATH = ECG_PATH.replace(/H1440$/, "H1640");
export const ECG_LABEL_PATH = "M90 290 H140 l6 -14 l8 26 l6 -18 l4 6 H230";

interface EcgLineProps {
  variant: "hero" | "thin" | "label";
  className?: string;
  preserveAspectRatio?: string;
}

/** Heartbeat line (DESIGN §4.3). Decorative. */
export function EcgLine({ variant, className, preserveAspectRatio = "xMidYMid slice" }: EcgLineProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  if (variant === "label") {
    return (
      <svg viewBox="80 270 160 40" className={className} aria-hidden="true" focusable="false" fill="none">
        <path d={ECG_LABEL_PATH} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }

  if (variant === "thin") {
    return (
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio={preserveAspectRatio}
        className={className}
        aria-hidden="true"
        focusable="false"
        fill="none"
        overflow="visible"
      >
        <path data-anim="footer-ecg" d={ECG_PATH} stroke="var(--color-line-dark)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="200 0 1440 160"
      preserveAspectRatio={preserveAspectRatio}
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      overflow="visible"
    >
      <defs>
        <filter id={`eg-${uid}`} x="-5%" y="-50%" width="110%" height="200%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <path
        data-anim="ecg-glow"
        d={ECG_HERO_PATH}
        stroke="var(--color-orange)"
        strokeWidth="6"
        opacity="0.25"
        filter={`url(#eg-${uid})`}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        id={`ecg-${uid}`}
        data-anim="ecg-path"
        d={ECG_HERO_PATH}
        stroke="var(--color-orange)"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* pulse head — parked at the path start; the animation agent drives it along the path */}
      <circle data-anim="ecg-dot" cx="0" cy="80" r="5" fill="var(--color-orange)" opacity="0" />
    </svg>
  );
}
