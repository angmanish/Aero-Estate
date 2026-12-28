"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  variant?: "hero" | "page";
  activeTab?: "Buy" | "Rent" | "Sell";
  onSelectTab?: (tab: "Buy" | "Rent" | "Sell") => void;
  onOpenSignIn?: () => void;
}

const MODE_LINKS: Array<{ label: "Buy" | "Rent" | "Sell"; href: string }> = [
  { label: "Buy", href: "/properties?mode=Buy" },
  { label: "Rent", href: "/properties?mode=Rent" },
  { label: "Sell", href: "/properties?mode=Sell" },
];

export function Navbar({
  variant = "hero",
  activeTab,
  onSelectTab,
  onOpenSignIn,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isHero = variant === "hero";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Spacer for fixed navbar on subpages */}
      {!isHero && <div className="h-20 sm:h-24" aria-hidden="true" />}

      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? "px-3 pt-2.5 sm:px-6 sm:pt-3" : "px-4 pt-5 sm:px-10 sm:pt-7"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1320px] items-center justify-between transition-all duration-300 ${
            scrolled
              ? isHero
                ? "rounded-full border border-white/15 bg-[#0c0c0c]/88 px-4 py-2.5 shadow-[0_14px_40px_-10px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6"
                : "rounded-full border border-neutral-200/90 bg-white/90 px-4 py-2.5 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.1)] backdrop-blur-xl sm:px-6"
              : isHero
                ? "px-3 py-1 sm:px-4"
                : "rounded-full border border-neutral-200/70 bg-white/80 px-4 py-2.5 backdrop-blur-md sm:px-6"
          }`}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            className={`text-lg font-bold tracking-tight transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:text-2xl ${
              isHero ? "text-white" : "text-[#0b0b0b]"
            }`}
          >
            Agents
          </Link>

          {/* Center Floating Pill Navigation (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className={`hidden items-center gap-1 rounded-full p-1.5 backdrop-blur-md md:flex ${
              isHero
                ? "border border-white/15 bg-black/55"
                : "border border-neutral-200 bg-neutral-100/90"
            }`}
          >
            {MODE_LINKS.map((item) => {
              const isModeActive =
                (isHero && activeTab === item.label) ||
                (!isHero &&
                  pathname === "/properties" &&
                  activeTab === item.label);

              if (isHero && onSelectTab) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onSelectTab(item.label);
                      const el = document.getElementById("featured-homes");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 cursor-pointer ${
                      isModeActive
                        ? "bg-white text-[#0b0b0b] shadow-sm"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                    isModeActive
                      ? isHero
                        ? "bg-white text-[#0b0b0b] shadow-sm"
                        : "bg-[#0b0b0b] text-white shadow-sm"
                      : isHero
                        ? "text-white/80 hover:bg-white/10 hover:text-white"
                        : "text-neutral-600 hover:bg-white hover:text-[#0b0b0b]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/agents"
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                pathname === "/agents"
                  ? isHero
                    ? "bg-white text-[#0b0b0b] shadow-sm"
                    : "bg-[#0b0b0b] text-white shadow-sm"
                  : isHero
                    ? "text-white/80 hover:bg-white/10 hover:text-white"
                    : "text-neutral-600 hover:bg-white hover:text-[#0b0b0b]"
              }`}
            >
              Agents
            </Link>

            <Link
              href="/contact"
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                pathname === "/contact"
                  ? isHero
                    ? "bg-white text-[#0b0b0b] shadow-sm"
                    : "bg-[#0b0b0b] text-white shadow-sm"
                  : isHero
                    ? "text-white/80 hover:bg-white/10 hover:text-white"
                    : "text-neutral-600 hover:bg-white hover:text-[#0b0b0b]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action & Mobile Trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {onOpenSignIn ? (
              <button
                type="button"
                onClick={onOpenSignIn}
                className="btn-accent rounded-full bg-[#12eb5b] px-4 py-2 text-xs font-bold text-[#0b0b0b] shadow-sm hover:bg-[#22f56b] cursor-pointer sm:px-6 sm:py-2.5"
              >
                Sign In
              </button>
            ) : (
              <Link
                href="/contact"
                className="btn-accent rounded-full bg-[#12eb5b] px-4 py-2 text-xs font-bold text-[#0b0b0b] shadow-sm hover:bg-[#22f56b] sm:px-6 sm:py-2.5"
              >
                Book Tour
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-transform active:scale-95 md:hidden cursor-pointer ${
                isHero
                  ? "border-white/20 bg-black/55 text-white backdrop-blur-md"
                  : "border-neutral-200 bg-white text-[#0b0b0b]"
              }`}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="animate-fade-up mx-auto mt-2.5 max-w-[1320px] rounded-2xl border border-white/15 bg-[#0f0f0f]/95 p-4 text-white shadow-2xl backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1">
              {MODE_LINKS.map((item) => {
                if (isHero && onSelectTab) {
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        onSelectTab(item.label);
                        setMobileOpen(false);
                        const el = document.getElementById("featured-homes");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                        activeTab === item.label
                          ? "bg-[#12eb5b] text-[#0b0b0b]"
                          : "text-white/85 hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white/85 transition-colors hover:bg-white/10"
                  >
                    {item.label}
                  </Link>
                );
              })}

              <Link
                href="/properties"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10"
              >
                All Properties
              </Link>
              <Link
                href="/agents"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10"
              >
                Agents
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
