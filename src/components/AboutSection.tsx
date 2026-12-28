"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { STATS } from "@/data/properties";
import { Reveal } from "./Reveal";
import { AnimatedCounter } from "./AnimatedCounter";

interface AboutSectionProps {
  onOpenMatchModal: () => void;
}

export function AboutSection({ onOpenMatchModal }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1220px] px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28"
    >
      {/* Centered Editorial Heading */}
      <Reveal className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-normal tracking-tight text-[#111111] sm:text-[42px] sm:leading-[1.18]">
          Helping you <strong className="font-bold">find home</strong>
          <br />
          that elevate your life
        </h2>
      </Reveal>

      {/* Asymmetric 3-Column Bento Grid */}
      <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:mt-16 lg:grid-cols-[240px_1fr_240px] lg:gap-12">
        {/* Left Column: 26+ Card + Personalized Matches */}
        <Reveal
          direction="left"
          delay={80}
          className="flex flex-col items-start gap-10 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start lg:gap-14"
        >
          <div className="group w-full max-w-[200px] rounded-2xl border border-neutral-200/90 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#12eb5b]/60 hover:shadow-[0_14px_34px_rgba(18,235,91,0.12)]">
            <div className="text-4xl font-bold tracking-tight text-[#12eb5b] transition-transform duration-300 group-hover:scale-105 origin-left">
              <AnimatedCounter target={26} suffix="+" />
            </div>
            <p className="mt-1.5 text-xs font-medium text-neutral-600">
              Year of Experience
            </p>
          </div>

          <div className="group max-w-[230px] rounded-2xl p-2 -m-2 transition-colors duration-200 hover:bg-neutral-50">
            <h3 className="text-base font-bold leading-snug text-[#0b0b0b] transition-colors group-hover:text-[#0ba840]">
              Personalized
              <br />
              Property Matches
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-neutral-500">
              We listen to your needs and connect you with homes that truly fit
              you.
            </p>
          </div>
        </Reveal>

        {/* Center Architectural Image + Floating Green Match Card */}
        <Reveal delay={140} className="relative mx-auto w-full max-w-[460px] pb-6 sm:pr-6">
          <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[26px] bg-neutral-100 shadow-lg">
            <Image
              src="/images/about-home.jpg"
              alt="Warm-lit modern glass home surrounded by trees at dusk"
              fill
              sizes="(max-width: 768px) 100vw, 460px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          {/* Overlapping Neon Green Action Card */}
          <button
            type="button"
            onClick={onOpenMatchModal}
            className="btn-accent group absolute right-0 bottom-0 flex w-[162px] flex-col justify-between rounded-[20px] bg-[#12eb5b] p-4 text-left text-[#0b0b0b] shadow-[0_20px_45px_-10px_rgba(18,235,91,0.5)] hover:-translate-y-1.5 hover:bg-[#22f56b] cursor-pointer sm:w-[205px] sm:rounded-[22px] sm:p-5"
          >
            <span className="text-sm font-bold leading-snug tracking-tight sm:text-base">
              Find Your
              <br />
              Match
              <br />
              Personally
              <br />
              With Us
            </span>
            <span className="mt-4 inline-flex h-8 w-8 items-center justify-center self-end rounded-full border border-[#0b0b0b]/25 bg-white/30 transition-all duration-200 group-hover:translate-x-1 group-hover:bg-white/60">
              <ArrowRight className="h-4 w-4 text-[#0b0b0b]" />
            </span>
          </button>
        </Reveal>

        {/* Right Column: Expert Guidance */}
        <Reveal
          direction="right"
          delay={200}
          className="flex flex-col items-start lg:self-start lg:pt-8"
        >
          <div className="group max-w-[230px] rounded-2xl p-2 -m-2 transition-colors duration-200 hover:bg-neutral-50">
            <h3 className="text-base font-bold leading-snug text-[#0b0b0b] transition-colors group-hover:text-[#0ba840]">
              Expert Guidance
              <br />
              at Every Step
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-neutral-500">
              From your first search to your final offer, we&apos;re here to
              make it simple.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Signature Horizontal Stats Row with Overlapping Obsidian Pills */}
      <div className="mt-20 grid grid-cols-2 gap-y-10 gap-x-4 border-t border-neutral-100 pt-14 sm:grid-cols-4 sm:gap-6">
        {STATS.map((stat, idx) => {
          const numeric = parseInt(stat.value, 10);
          const suffix = stat.value.replace(String(numeric), "");
          return (
            <Reveal
              key={stat.label}
              delay={idx * 90}
              className="group relative flex items-center justify-center"
            >
              <AnimatedCounter
                target={numeric}
                suffix={suffix}
                className="select-none text-6xl font-bold tracking-tighter text-neutral-200 transition-colors duration-300 group-hover:text-neutral-300 sm:text-7xl"
              />
              <span className="relative -ml-6 rounded-lg bg-[#0d0d0d] px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#12eb5b] group-hover:text-[#0b0b0b] sm:-ml-7 sm:text-[11px]">
                {stat.label}
              </span>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
