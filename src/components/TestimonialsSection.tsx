"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/properties";

export function TestimonialsSection() {
  return (
    <section className="mx-auto max-w-[1380px] px-3 pb-16 sm:px-6 sm:pb-24">
      <div className="rounded-[28px] bg-[#12eb5b] px-6 py-14 sm:rounded-[36px] sm:px-12 sm:py-20">
        {/* Top Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="text-3xl font-semibold tracking-tight text-[#0b0b0b] sm:text-5xl">
            What Buyers Are Saying
          </h2>
          <p className="max-w-sm text-xs leading-relaxed font-medium text-[#0b0b0b]/75 sm:text-sm">
            Discover a handpicked selection of homes that combine style,
            comfort, and location, built to elevate your lifestyle.
          </p>
        </div>

        {/* 3 Dark Testimonial Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#0e0e0e] p-7 text-white shadow-xl"
            >
              {/* Top Quote Mark + Rating */}
              <div>
                <div className="flex items-start justify-between">
                  <span
                    aria-hidden="true"
                    className="font-serif text-5xl leading-none font-bold text-[#12eb5b]"
                  >
                    &ldquo;
                  </span>
                  <span className="font-mono text-[11px] font-medium text-white/60">
                    {item.rating}
                  </span>
                </div>

                <p className="mt-4 max-w-[92%] text-xs leading-relaxed text-white/80 sm:text-[13px]">
                  {item.quote}
                </p>
              </div>

              {/* Bottom Buyer Info + Portrait */}
              <div className="relative z-10 mt-10 flex items-end justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">{item.name}</h3>
                  <p className="text-[11px] text-white/55">{item.role}</p>
                  <div
                    className="mt-2.5 flex items-center gap-1"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#12eb5b] text-[#12eb5b]"
                      />
                    ))}
                  </div>
                </div>

                <div className="relative -mr-3 -mb-7 h-36 w-32 overflow-hidden rounded-tl-2xl sm:h-40 sm:w-36">
                  <Image
                    src={item.image}
                    alt={`${item.name}, ${item.role}`}
                    fill
                    sizes="144px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
