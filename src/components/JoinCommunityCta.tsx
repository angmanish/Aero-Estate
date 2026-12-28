"use client";

import { ArrowUpRight } from "lucide-react";

interface JoinCommunityCtaProps {
  onOpenJoin: () => void;
}

export function JoinCommunityCta({ onOpenJoin }: JoinCommunityCtaProps) {
  return (
    <section className="mx-auto max-w-[1220px] px-5 pt-6 pb-20 sm:px-8 sm:pt-10 sm:pb-28">
      <div className="flex flex-col items-center text-center">
        {/* Top Line: JOIN OUR + Inline Green Pill */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <span className="text-5xl font-bold tracking-tight text-neutral-300 sm:text-7xl md:text-[88px] md:leading-none">
            JOIN OUR
          </span>

          <button
            type="button"
            onClick={onOpenJoin}
            className="group inline-flex items-center gap-4 rounded-xl bg-[#12eb5b] p-3 pl-4 text-left text-[#0b0b0b] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#22f56b] cursor-pointer"
          >
            <span className="max-w-[190px] text-[10px] leading-snug font-semibold sm:text-[11px]">
              Explore our exclusive collection of listings, each offering unique
              features, prime locations.
            </span>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0b0b0b] text-white transition-transform duration-200 group-hover:scale-105">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </button>
        </div>

        {/* Bottom Line: COMMUNITY */}
        <h2 className="mt-2 text-5xl font-extrabold tracking-tight text-[#0b0b0b] sm:text-7xl md:text-[104px] md:leading-none">
          COMMUNITY
        </h2>
      </div>
    </section>
  );
}
