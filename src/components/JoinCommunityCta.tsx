"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

interface JoinCommunityCtaProps {
  onOpenJoin: () => void;
}

export function JoinCommunityCta({ onOpenJoin }: JoinCommunityCtaProps) {
  return (
    <section className="mx-auto max-w-[1220px] px-5 pt-6 pb-20 sm:px-8 sm:pt-10 sm:pb-28">
      <Reveal className="flex flex-col items-center text-center">
        {/* Top Line: JOIN OUR + Inline Green Pill */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <span className="text-4xl font-bold tracking-tight text-neutral-300 transition-colors duration-300 hover:text-neutral-400 sm:text-7xl md:text-[88px] md:leading-none">
            JOIN OUR
          </span>

          <button
            type="button"
            onClick={onOpenJoin}
            className="btn-accent group inline-flex items-center gap-3 rounded-xl bg-[#12eb5b] p-2.5 pl-3.5 text-left text-[#0b0b0b] shadow-lg hover:-translate-y-1 hover:bg-[#22f56b] cursor-pointer sm:gap-4 sm:p-3 sm:pl-4"
          >
            <span className="max-w-[165px] text-[10px] leading-snug font-semibold sm:max-w-[190px] sm:text-[11px]">
              Explore our exclusive collection of listings, each offering unique
              features, prime locations.
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0b0b0b] text-white transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12 sm:h-10 sm:w-10">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5" />
            </span>
          </button>
        </div>

        {/* Bottom Line: COMMUNITY */}
        <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-[#0b0b0b] sm:text-7xl md:text-[104px] md:leading-none">
          COMMUNITY
        </h2>
      </Reveal>
    </section>
  );
}
