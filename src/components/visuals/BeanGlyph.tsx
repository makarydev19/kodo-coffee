interface BeanGlyphProps {
  className?: string;
  title?: string;
  anim?: string;
}

/** 16px coffee bean in currentColor (DESIGN §4.7). */
export function BeanGlyph({ className = "h-4 w-4", title, anim }: BeanGlyphProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      data-anim={anim}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true, focusable: false })}
    >
      <g transform="rotate(-24 8 8)">
        <ellipse cx="8" cy="8" rx="5" ry="7" fill="currentColor" />
        <path d="M8 1.6 C6.4 5 9.6 10.4 8 14.4" fill="none" stroke="var(--bean-crease, rgb(0 0 0 / 0.35))" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
