import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "dark" | "ghost" | "link";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  /** marks the button for the magnetic hover effect (animation agent: useMagnetic) */
  magnetic?: boolean;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & { href?: undefined };
type ButtonAsLink = BaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & { href: string };
export type ButtonProps = ButtonAsButton | ButtonAsLink;

const sizes: Record<Size, string> = {
  sm: "h-11 px-5 text-[15px]",
  md: "h-[52px] px-7 text-base",
  lg: "h-14 px-8 text-[17px]",
};

/**
 * Pill button (DESIGN §5.10). Label is two stacked copies inside `.btn-label`
 * (overflow hidden) so hover can roll it; `.btn-fill` is the hover fill layer.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", magnetic, icon, children, className = "", ...rest } = props;

  if (variant === "link") {
    const cls = `link-u font-semibold ${className}`;
    if ("href" in rest && rest.href !== undefined) {
      return (
        <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={cls}>
          {children}
          {icon}
        </a>
      );
    }
    return (
      <button {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} className={cls}>
        {children}
        {icon}
      </button>
    );
  }

  const cls = `btn btn-${variant} ${sizes[size]} ${className}`;
  const inner = (
    <>
      <span className="btn-fill" aria-hidden="true" />
      <span className="btn-label" data-anim="btn-label">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      {icon}
    </>
  );
  const data = magnetic ? { "data-magnetic": "" } : {};

  if ("href" in rest && rest.href !== undefined) {
    return (
      <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} className={cls} {...data}>
        {inner}
      </a>
    );
  }
  const { type = "button", ...btnRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} {...btnRest} className={cls} {...data}>
      {inner}
    </button>
  );
}
