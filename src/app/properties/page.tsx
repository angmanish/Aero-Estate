"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { FeaturedHomes } from "@/components/FeaturedHomes";
import { Footer } from "@/components/Footer";
import { PROPERTIES } from "@/data/properties";
import { Reveal } from "@/components/Reveal";

function PropertiesContent() {
  const searchParams = useSearchParams();
  const initialMode = (searchParams.get("mode") as "Buy" | "Rent" | "Sell") || "Buy";
  const initialType = searchParams.get("type") || "All";

  const [mode, setMode] = useState<"Buy" | "Rent" | "Sell">(initialMode);
  const [type, setType] = useState<string>(initialType);
  const [priceRange, setPriceRange] = useState<string>("All");
  const [location, setLocation] = useState<string>("All");

  const hasActiveFilter =
    type !== "All" || priceRange !== "All" || location !== "All";

  const filtered = useMemo(() => {
    return PROPERTIES.filter((item) => {
      if (mode === "Rent" && item.listingMode !== "Rent") return false;
      if (type !== "All" && item.type !== type) return false;
      if (location !== "All" && item.location !== location) return false;
      if (priceRange === "under-450" && item.priceNumeric >= 450000) return false;
      if (
        priceRange === "450-600" &&
        (item.priceNumeric < 450000 || item.priceNumeric > 600000)
      ) {
        return false;
      }
      if (priceRange === "over-600" && item.priceNumeric <= 600000) return false;
      return true;
    });
  }, [mode, type, priceRange, location]);

  const resetAll = () => {
    setType("All");
    setPriceRange("All");
    setLocation("All");
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar variant="page" activeTab={mode} />

      <section className="mx-auto max-w-[1220px] px-5 pt-8 pb-8 sm:px-8">
        <Reveal className="rounded-[28px] bg-[#0c0c0c] p-8 text-white sm:p-12">
          <p className="text-xs font-semibold tracking-widest text-[#12eb5b] uppercase">
            Curated Portfolio
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
            Architectural Residences
          </h1>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-white/65 sm:text-sm">
            Filter our handpicked collection by listing type, architecture,
            budget, and city. Click any residence for full specifications and
            private tour booking.
          </p>

          {/* Filter Bar */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex rounded-xl bg-white/5 p-1">
              {(["Buy", "Rent", "Sell"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setMode(tab)}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-all active:scale-95 cursor-pointer ${
                    mode === tab
                      ? "bg-[#12eb5b] text-[#0b0b0b]"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <select
              aria-label="Filter by property type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white outline-none focus:border-[#12eb5b] cursor-pointer"
            >
              <option value="All" className="bg-[#121212]">
                All Property Types
              </option>
              <option value="Villa" className="bg-[#121212]">
                Villa
              </option>
              <option value="Modern Home" className="bg-[#121212]">
                Modern Home
              </option>
              <option value="Townhouse" className="bg-[#121212]">
                Townhouse
              </option>
              <option value="Penthouse" className="bg-[#121212]">
                Penthouse
              </option>
            </select>

            <select
              aria-label="Filter by price range"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white outline-none focus:border-[#12eb5b] cursor-pointer"
            >
              <option value="All" className="bg-[#121212]">
                Any Price Range
              </option>
              <option value="under-450" className="bg-[#121212]">
                Under $450,000
              </option>
              <option value="450-600" className="bg-[#121212]">
                $450,000 – $600,000
              </option>
              <option value="over-600" className="bg-[#121212]">
                $600,000+
              </option>
            </select>

            <select
              aria-label="Filter by city"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white outline-none focus:border-[#12eb5b] cursor-pointer"
            >
              <option value="All" className="bg-[#121212]">
                All Cities
              </option>
              <option value="Malibu, CA" className="bg-[#121212]">
                Malibu, CA
              </option>
              <option value="Austin, TX" className="bg-[#121212]">
                Austin, TX
              </option>
              <option value="Seattle, WA" className="bg-[#121212]">
                Seattle, WA
              </option>
              <option value="Aspen, CO" className="bg-[#121212]">
                Aspen, CO
              </option>
              <option value="Miami, FL" className="bg-[#121212]">
                Miami, FL
              </option>
              <option value="New York, NY" className="bg-[#121212]">
                New York, NY
              </option>
            </select>
          </div>
        </Reveal>
      </section>

      <FeaturedHomes
        properties={filtered}
        activeTab={mode}
        hasActiveFilter={hasActiveFilter}
        onResetFilters={resetAll}
        showViewAllLink={false}
      />

      <Footer />
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white p-12 text-center text-sm text-neutral-500">
          Loading architectural listings...
        </div>
      }
    >
      <PropertiesContent />
    </Suspense>
  );
}
