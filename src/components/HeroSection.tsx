"use client";

import Image from "next/image";
import { ChevronDown, Search } from "lucide-react";
import { Navbar } from "./Navbar";

export interface SearchFilters {
  type: string;
  priceRange: string;
  location: string;
}

interface HeroSectionProps {
  activeTab: "Buy" | "Rent" | "Sell";
  onSelectTab: (tab: "Buy" | "Rent" | "Sell") => void;
  filters: SearchFilters;
  onChangeFilters: (next: SearchFilters) => void;
  onSearchSubmit: () => void;
  onOpenSignIn: () => void;
}

export function HeroSection({
  activeTab,
  onSelectTab,
  filters,
  onChangeFilters,
  onSearchSubmit,
  onOpenSignIn,
}: HeroSectionProps) {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="mx-auto max-w-[1380px] px-3 pt-3 sm:px-6 sm:pt-5">
      <Navbar
        variant="hero"
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        onOpenSignIn={onOpenSignIn}
      />

      <div className="relative pb-12 sm:pb-10">
        {/* Rounded Architectural Hero Card */}
        <div className="group relative min-h-[500px] overflow-hidden rounded-[24px] bg-[#0a1929] shadow-2xl sm:min-h-[640px] sm:rounded-[34px]">
          <Image
            src="/images/hero-villa.jpg"
            alt="Modern twilight coastal architectural villa with warm glowing interior"
            fill
            priority
            sizes="(max-width: 1380px) 100vw, 1380px"
            className="object-cover object-center transition-transform duration-[1400ms] ease-out group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/65" />

          {/* Centered Display Headline */}
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-5 pt-28 pb-24 text-center sm:px-6 sm:pt-36 sm:pb-28">
            <h1 className="animate-fade-up text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-6xl sm:leading-[1.08]">
              Real Estate Made Easy
              <br />
              &amp; Transparent
            </h1>
          </div>
        </div>

        {/* Floating Dark Search Capsule overlapping bottom edge */}
        <form
          onSubmit={handleFormSubmit}
          aria-label="Property search"
          className="animate-fade-up relative z-20 mx-auto -mt-12 w-[92%] max-w-[780px] rounded-[26px] border border-white/10 bg-[#0d0d0d]/95 p-3 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-shadow duration-300 focus-within:border-[#12eb5b]/50 focus-within:shadow-[0_24px_60px_-10px_rgba(18,235,91,0.22)] sm:-mt-11 sm:rounded-full sm:p-2.5 sm:pl-7"
          style={{ animationDelay: "120ms" }}
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center sm:gap-2">
            {/* Field 1: Looking for */}
            <div className="group/field flex flex-col border-b border-white/10 px-2 pb-2 sm:border-r sm:border-b-0 sm:pr-4 sm:pb-0">
              <label
                htmlFor="search-type"
                className="text-[11px] font-semibold tracking-wide text-white/90 transition-colors group-focus-within/field:text-[#12eb5b]"
              >
                Looking for
              </label>
              <div className="relative mt-0.5 flex items-center">
                <select
                  id="search-type"
                  value={filters.type}
                  onChange={(e) =>
                    onChangeFilters({ ...filters, type: e.target.value })
                  }
                  className="w-full appearance-none bg-transparent pr-6 text-xs font-medium text-white/75 outline-none transition-colors hover:text-white focus:text-white cursor-pointer"
                >
                  <option value="All" className="bg-[#121212] text-white">
                    Enter type
                  </option>
                  <option value="Villa" className="bg-[#121212] text-white">
                    Villa
                  </option>
                  <option value="Modern Home" className="bg-[#121212] text-white">
                    Modern Home
                  </option>
                  <option value="Townhouse" className="bg-[#121212] text-white">
                    Townhouse
                  </option>
                  <option value="Penthouse" className="bg-[#121212] text-white">
                    Penthouse
                  </option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-white/50 transition-transform duration-200 group-hover/field:translate-y-0.5" />
              </div>
            </div>

            {/* Field 2: Price */}
            <div className="group/field flex flex-col border-b border-white/10 px-2 pb-2 sm:border-r sm:border-b-0 sm:px-4 sm:pb-0">
              <label
                htmlFor="search-price"
                className="text-[11px] font-semibold tracking-wide text-white/90 transition-colors group-focus-within/field:text-[#12eb5b]"
              >
                Price
              </label>
              <div className="relative mt-0.5 flex items-center">
                <select
                  id="search-price"
                  value={filters.priceRange}
                  onChange={(e) =>
                    onChangeFilters({ ...filters, priceRange: e.target.value })
                  }
                  className="w-full appearance-none bg-transparent pr-6 text-xs font-medium text-white/75 outline-none transition-colors hover:text-white focus:text-white cursor-pointer"
                >
                  <option value="All" className="bg-[#121212] text-white">
                    Enter price
                  </option>
                  <option value="under-450" className="bg-[#121212] text-white">
                    Under $450,000
                  </option>
                  <option value="450-600" className="bg-[#121212] text-white">
                    $450,000 – $600,000
                  </option>
                  <option value="over-600" className="bg-[#121212] text-white">
                    $600,000+
                  </option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-white/50 transition-transform duration-200 group-hover/field:translate-y-0.5" />
              </div>
            </div>

            {/* Field 3: Locations */}
            <div className="group/field flex flex-col px-2 pb-1 sm:px-4 sm:pb-0">
              <label
                htmlFor="search-location"
                className="text-[11px] font-semibold tracking-wide text-white/90 transition-colors group-focus-within/field:text-[#12eb5b]"
              >
                Locations
              </label>
              <div className="relative mt-0.5 flex items-center">
                <select
                  id="search-location"
                  value={filters.location}
                  onChange={(e) =>
                    onChangeFilters({ ...filters, location: e.target.value })
                  }
                  className="w-full appearance-none bg-transparent pr-6 text-xs font-medium text-white/75 outline-none transition-colors hover:text-white focus:text-white cursor-pointer"
                >
                  <option value="All" className="bg-[#121212] text-white">
                    Enter city
                  </option>
                  <option value="Malibu, CA" className="bg-[#121212] text-white">
                    Malibu, CA
                  </option>
                  <option value="Austin, TX" className="bg-[#121212] text-white">
                    Austin, TX
                  </option>
                  <option value="Seattle, WA" className="bg-[#121212] text-white">
                    Seattle, WA
                  </option>
                  <option value="Aspen, CO" className="bg-[#121212] text-white">
                    Aspen, CO
                  </option>
                  <option value="Miami, FL" className="bg-[#121212] text-white">
                    Miami, FL
                  </option>
                  <option value="New York, NY" className="bg-[#121212] text-white">
                    New York, NY
                  </option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-white/50 transition-transform duration-200 group-hover/field:translate-y-0.5" />
              </div>
            </div>

            {/* Neon Green Circular Search Button */}
            <button
              type="submit"
              aria-label="Search properties"
              className="btn-accent group/btn flex h-12 w-full items-center justify-center rounded-full bg-[#12eb5b] text-[#0b0b0b] shadow-md hover:bg-[#22f56b] cursor-pointer sm:h-12 sm:w-12"
            >
              <Search className="h-5 w-5 stroke-[2.4] transition-transform duration-200 group-hover/btn:scale-110 group-hover/btn:rotate-6" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
