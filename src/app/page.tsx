"use client";

import { useMemo, useState } from "react";
import { PROPERTIES, type Property } from "@/data/properties";
import { HeroSection, type SearchFilters } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { FeaturedHomes } from "@/components/FeaturedHomes";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { JoinCommunityCta } from "@/components/JoinCommunityCta";
import { Footer } from "@/components/Footer";
import { AuthModal, PropertyModal } from "@/components/Modals";

const INITIAL_FILTERS: SearchFilters = {
  type: "All",
  priceRange: "All",
  location: "All",
};

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<"Buy" | "Rent" | "Sell">("Buy");
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null
  );
  const [authMode, setAuthMode] = useState<"signin" | "join" | "match" | null>(
    null
  );

  const hasActiveFilter =
    filters.type !== "All" ||
    filters.priceRange !== "All" ||
    filters.location !== "All";

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((item) => {
      if (filters.type !== "All" && item.type !== filters.type) {
        return false;
      }
      if (filters.location !== "All" && item.location !== filters.location) {
        return false;
      }
      if (filters.priceRange === "under-450" && item.priceNumeric >= 450000) {
        return false;
      }
      if (
        filters.priceRange === "450-600" &&
        (item.priceNumeric < 450000 || item.priceNumeric > 600000)
      ) {
        return false;
      }
      if (filters.priceRange === "over-600" && item.priceNumeric <= 600000) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const handleSearchSubmit = () => {
    const el = document.getElementById("featured-homes");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-white">
      <HeroSection
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        filters={filters}
        onChangeFilters={setFilters}
        onSearchSubmit={handleSearchSubmit}
        onOpenSignIn={() => setAuthMode("signin")}
      />

      <AboutSection onOpenMatchModal={() => setAuthMode("match")} />

      <FeaturedHomes
        properties={filteredProperties}
        activeTab={activeTab}
        hasActiveFilter={hasActiveFilter}
        onResetFilters={() => setFilters(INITIAL_FILTERS)}
        onSelectProperty={setSelectedProperty}
      />

      <TestimonialsSection />

      <JoinCommunityCta onOpenJoin={() => setAuthMode("join")} />

      <Footer />

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />

      <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />
    </main>
  );
}
