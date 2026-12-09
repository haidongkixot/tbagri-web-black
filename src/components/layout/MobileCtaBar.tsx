"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Fixed CTA bar for phones. Shown only once the page has scrolled past its first
 * screen, and hidden while any other CTA ([data-cta]) is on screen, so there is
 * never more than one primary action in view.
 */
export function MobileCtaBar({ label, href }: { label: string; href: string }) {
  const [pastTop, setPastTop] = useState(false);
  const [ctaInView, setCtaInView] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastTop(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setCtaInView(visible.size > 0);
    });
    document.querySelectorAll("[data-cta]").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = pastTop && !ctaInView;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-black/10 bg-white/95 p-3 backdrop-blur transition-transform duration-(--m-slide) ease-(--ease-ui) lg:hidden ${
        show ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <Link href={href} tabIndex={show ? 0 : -1} className="btn btn-primary w-full">
        {label}
      </Link>
    </div>
  );
}
