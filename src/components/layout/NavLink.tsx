interface NavLinkProps {
  href: string;
  label: string;
  onClick?(): void;
  className?: string;
}

export function NavLink({ href, label, onClick, className = "" }: NavLinkProps) {
  return (
    <a href={href} onClick={onClick} className={`link-u ${className}`} data-anim="nav-link">
      {label}
    </a>
  );
}
