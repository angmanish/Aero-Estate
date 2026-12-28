"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  activeTab: "Buy" | "Rent" | "Sell";
  onSelectTab: (tab: "Buy" | "Rent" | "Sell") => void;
  onOpenSignIn: () => void;
}

const NAV_TABS: Array<"Buy" | "Rent" | "Sell"> = ["Buy", "Rent", "Sell"];

export function Navbar({ activeTab, onSelectTab, onOpenSignIn }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleModeClick = (tab: "Buy" | "Rent" | "Sell") => {
    onSelectTab(tab);
    setMobileOpen(false);
    const el = document.getElementById("featured-homes");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="relative z-20 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-7">
      {/* Brand Logo */}
      <a
        href="#"
        className="text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-90 sm:text-2xl"
      >
        Agents
      </a>

      {/* Center Floating Pill Navigation (Desktop) */}
      <nav
        aria-label="Primary navigation"
        className="hidden items-center gap-1 rounded-full border border-white/15 bg-black/55 p-1.5 backdrop-blur-md md:flex"
      >
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => handleModeClick(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-white text-[#0b0b0b] shadow-sm"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {tab}
            </button>
          );
        })}
        <a
          href="#about"
          className="rounded-full px-4 py-1.5 text-xs font-medium text-white/80 transition-colors hover:text-white"
        >
          Agents
        </a>
        <a
          href="#contact"
          className="rounded-full px-4 py-1.5 text-xs font-medium text-white/80 transition-colors hover:text-white"
        >
          Contact
        </a>
      </nav>

      {/* Right Action & Mobile Trigger */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSignIn}
          className="rounded-full bg-[#12eb5b] px-5 py-2 text-xs font-bold text-[#0b0b0b] shadow-sm transition-all duration-200 hover:bg-[#22f56b] active:scale-[0.98] cursor-pointer sm:px-6 sm:py-2.5"
        >
          Sign In
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="absolute top-20 right-6 left-6 z-30 rounded-2xl border border-white/15 bg-[#0f0f0f]/95 p-4 text-white shadow-2xl backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleModeClick(tab)}
                className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold ${
                  activeTab === tab
                    ? "bg-[#12eb5b] text-[#0b0b0b]"
                    : "text-white/85 hover:bg-white/10"
                }`}
              >
                {tab}
              </button>
            ))}
            <a
              href="#about"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-white/85 hover:bg-white/10"
            >
              Agents
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-4 py-2.5 text-sm font-medium text-white/85 hover:bg-white/10"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
