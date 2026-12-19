"use client";

import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: "Our Story", href: "#story" },
  { label: "Bakery", href: "#bakery" },
  { label: "Beverages", href: "#beverages" },
  { label: "Daily Menu", href: "#menu" },
  { label: "Locations", href: "#locations" },
];

export default function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLightBar = scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isLightBar
          ? "border-b border-hairline bg-linen/95 text-ink backdrop-blur-md"
          : "border-b border-white/15 bg-gradient-to-b from-[#1B1410]/65 to-transparent text-linen"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Wordmark */}
        <a
          href="#top"
          className="flex flex-col leading-none focus:outline-none"
          aria-label="Maison Farine Home"
        >
          <span className="font-serif text-xl font-semibold tracking-[0.14em] uppercase sm:text-2xl">
            Maison Farine
          </span>
          <span
            className={`mt-0.5 text-[10px] font-medium tracking-[0.22em] uppercase transition-colors ${
              isLightBar ? "text-walnut" : "text-linen/75"
            }`}
          >
            Bakery &amp; Cafe
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors ${
                isLightBar
                  ? "text-walnut hover:text-sage"
                  : "text-linen/90 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenBag}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-all sm:px-5 ${
              isLightBar
                ? "bg-sage text-linen hover:bg-sage-dark"
                : "bg-linen text-ink hover:bg-cream"
            }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Order Online</span>
            {bagCount > 0 && (
              <span
                className={`ml-0.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                  isLightBar
                    ? "bg-linen text-sage"
                    : "bg-sage text-linen"
                }`}
              >
                {bagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              isLightBar
                ? "border-hairline text-ink hover:bg-cream"
                : "border-white/25 text-linen hover:bg-white/10"
            }`}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-hairline bg-linen px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-cream hover:text-sage"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
