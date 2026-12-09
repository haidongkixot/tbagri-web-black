import Link from "next/link";
import type { ReactNode } from "react";

/** In-page call to action. `data-cta` lets the mobile CTA bar hide while this is on screen. */
export function Cta({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <Link href={href} data-cta className={`btn btn-${variant} ${className}`}>
      {children}
    </Link>
  );
}
