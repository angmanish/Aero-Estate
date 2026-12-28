"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bath, BedDouble, Heart, Maximize2, RotateCcw } from "lucide-react";
import type { Property } from "@/data/properties";
import { Reveal } from "./Reveal";

interface FeaturedHomesProps {
  properties: Property[];
  activeTab: "Buy" | "Rent" | "Sell";
  hasActiveFilter: boolean;
  onResetFilters: () => void;
  onSelectProperty?: (property: Property) => void;
  showViewAllLink?: boolean;
}

export function FeaturedHomes({
  properties,
  activeTab,
  hasActiveFilter,
  onResetFilters,
  showViewAllLink = true,
}: FeaturedHomesProps) {
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [poppedId, setPoppedId] = useState<string | null>(null);

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
    setPoppedId(id);
    setTimeout(() => setPoppedId(null), 350);
  };

  return (
    <section
      id="featured-homes"
      className="mx-auto max-w-[1220px] px-5 pt-4 pb-24 sm:px-8"
    >
      {/* Section Header */}
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium text-neutral-500">Discover</p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#0b0b0b] sm:text-4xl">
            Featured Home
          </h2>
        </div>

        <div className="flex flex-col items-start gap-3 md:items-end">
          <p className="max-w-sm text-xs leading-relaxed text-neutral-500 md:text-right">
            Each listing offers unique features, exceptional quality, and prime
            locations, ensuring an exclusive living experience.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 transition-all hover:bg-neutral-100 active:scale-95 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset filters ({activeTab})
              </button>
            )}
            {showViewAllLink && (
              <Link
                href="/properties"
                className="group inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-semibold text-[#0b0b0b] transition-all hover:border-[#0b0b0b] hover:bg-[#0b0b0b] hover:text-white active:scale-95"
              >
                Explore all listings
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            )}
          </div>
        </div>
      </Reveal>

      {/* 3x2 Property Grid */}
      {properties.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-neutral-300 bg-neutral-50 p-12 text-center">
          <p className="text-base font-semibold text-neutral-800">
            No properties match your current filter combination.
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            Try resetting your search filters to explore all featured homes.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="btn-accent mt-5 rounded-full bg-[#12eb5b] px-5 py-2 text-xs font-bold text-[#0b0b0b] hover:bg-[#22f56b] cursor-pointer"
          >
            Show All Listings
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, idx) => {
            const isSaved = Boolean(savedIds[property.id]);
            return (
              <Reveal key={property.id} delay={(idx % 3) * 90}>
                <Link
                  href={`/properties/${property.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:border-neutral-300 hover:shadow-[0_22px_44px_-16px_rgba(0,0,0,0.14)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                    <Image
                      src={property.image}
                      alt={property.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white backdrop-blur-sm">
                      {property.location}
                    </span>

                    {/* Favorite Heart Micro-interaction */}
                    <button
                      type="button"
                      onClick={(e) => toggleSave(e, property.id)}
                      aria-label={
                        isSaved
                          ? `Remove ${property.title} from saved`
                          : `Save ${property.title}`
                      }
                      aria-pressed={isSaved}
                      className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-black/80 active:scale-90 cursor-pointer ${
                        poppedId === property.id ? "animate-heart-pop" : ""
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 transition-colors ${
                          isSaved
                            ? "fill-[#12eb5b] text-[#12eb5b]"
                            : "text-white"
                        }`}
                      />
                    </button>

                    {/* Hover View Details Pill */}
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex translate-y-2 items-center gap-1 rounded-full bg-[#12eb5b] px-3 py-1 text-[10px] font-bold text-[#0b0b0b] opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      View Details
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold text-[#0b0b0b] transition-colors group-hover:text-[#0ba840]">
                          {property.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          {property.subtitle}
                        </p>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#0b0b0b]">
                        {property.price}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-4 border-t border-neutral-100 pt-3 text-[11px] font-medium text-neutral-500">
                      <span className="inline-flex items-center gap-1">
                        <BedDouble className="h-3.5 w-3.5 text-neutral-400 transition-colors group-hover:text-[#0ba840]" />
                        {property.beds} Beds
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Bath className="h-3.5 w-3.5 text-neutral-400 transition-colors group-hover:text-[#0ba840]" />
                        {property.baths} Baths
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="h-3.5 w-3.5 text-neutral-400 transition-colors group-hover:text-[#0ba840]" />
                        {property.sqft}
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
