"use client";

import Image from "next/image";
import { Bath, BedDouble, Maximize2, RotateCcw } from "lucide-react";
import type { Property } from "@/data/properties";

interface FeaturedHomesProps {
  properties: Property[];
  activeTab: "Buy" | "Rent" | "Sell";
  hasActiveFilter: boolean;
  onResetFilters: () => void;
  onSelectProperty: (property: Property) => void;
}

export function FeaturedHomes({
  properties,
  activeTab,
  hasActiveFilter,
  onResetFilters,
  onSelectProperty,
}: FeaturedHomesProps) {
  return (
    <section
      id="featured-homes"
      className="mx-auto max-w-[1220px] px-5 pt-4 pb-24 sm:px-8"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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
          {hasActiveFilter && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters ({activeTab})
            </button>
          )}
        </div>
      </div>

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
            className="mt-5 rounded-full bg-[#12eb5b] px-5 py-2 text-xs font-bold text-[#0b0b0b] transition-colors hover:bg-[#22f56b] cursor-pointer"
          >
            Show All Listings
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <article
              key={property.id}
              onClick={() => onSelectProperty(property)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-15px_rgba(0,0,0,0.12)] cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white backdrop-blur-sm">
                  {property.location}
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
                    <BedDouble className="h-3.5 w-3.5 text-neutral-400" />
                    {property.beds} Beds
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Bath className="h-3.5 w-3.5 text-neutral-400" />
                    {property.baths} Baths
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Maximize2 className="h-3.5 w-3.5 text-neutral-400" />
                    {property.sqft}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
