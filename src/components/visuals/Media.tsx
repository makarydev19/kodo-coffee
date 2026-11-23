import Image from "next/image";
import type { ReactNode } from "react";
import type { MediaSlot } from "@/content/media";

interface MediaProps extends Partial<MediaSlot> {
  /** pass a slot from `src/content/media.ts` — explicit props override it */
  slot?: MediaSlot;
  className?: string;
  children?: ReactNode;
  sizes?: string;
}

/**
 * Swappable visual slot (DESIGN §4). `kind: "svg"` renders the generated SVG
 * children; `kind: "image"` renders next/image from `src` (fills the box).
 */
export function Media({ slot, kind, src, alt, width, height, className, children, sizes }: MediaProps) {
  const k = kind ?? slot?.kind ?? "svg";
  const s = src ?? slot?.src;
  const a = alt ?? slot?.alt ?? "";
  if (k === "image" && s) {
    const w = width ?? slot?.width;
    const h = height ?? slot?.height;
    return (
      <div className={`relative ${className ?? ""}`}>
        {w && h ? (
          <Image src={s} alt={a} width={w} height={h} sizes={sizes} className="h-full w-full object-contain" />
        ) : (
          <Image src={s} alt={a} fill sizes={sizes ?? "50vw"} className="object-contain" />
        )}
      </div>
    );
  }
  return <>{children}</>;
}
