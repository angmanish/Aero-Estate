"use client";

import { useState } from "react";
import { Calendar, CheckCircle2 } from "lucide-react";

interface PropertyTourFormProps {
  propertyTitle: string;
  agentName: string;
  agentRole: string;
  agentPhone: string;
}

export function PropertyTourForm({
  propertyTitle,
  agentName,
  agentRole,
  agentPhone,
}: PropertyTourFormProps) {
  const [booked, setBooked] = useState(false);

  if (booked) {
    return (
      <div className="animate-fade-up rounded-2xl border border-[#12eb5b]/40 bg-[#12eb5b]/10 p-6 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-[#0ba840]" />
        <h3 className="mt-3 text-base font-bold text-[#0b0b0b]">
          Private Tour Requested
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-neutral-600">
          {agentName} will reach out shortly to confirm your private viewing of{" "}
          <strong>{propertyTitle}</strong>.
        </p>
        <button
          type="button"
          onClick={() => setBooked(false)}
          className="mt-4 rounded-full bg-[#0b0b0b] px-4 py-2 text-xs font-semibold text-white transition-transform active:scale-95 cursor-pointer"
        >
          Book Another Date
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setBooked(true);
      }}
      className="rounded-3xl border border-neutral-200 bg-neutral-50/70 p-6 shadow-sm"
    >
      <div className="border-b border-neutral-200 pb-4">
        <p className="text-xs font-semibold text-[#0ba840] uppercase tracking-wider">
          Listing Advisor
        </p>
        <h3 className="mt-1 text-lg font-bold text-[#0b0b0b]">{agentName}</h3>
        <p className="text-xs text-neutral-500">
          {agentRole} &middot; {agentPhone}
        </p>
      </div>

      <div className="mt-5 space-y-3.5">
        <div>
          <label
            htmlFor="tour-name"
            className="block text-xs font-semibold text-neutral-700"
          >
            Your Name
          </label>
          <input
            id="tour-name"
            type="text"
            required
            placeholder="Alex Morgan"
            className="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#0b0b0b]"
          />
        </div>

        <div>
          <label
            htmlFor="tour-email"
            className="block text-xs font-semibold text-neutral-700"
          >
            Email Address
          </label>
          <input
            id="tour-email"
            type="email"
            required
            placeholder="alex@example.com"
            className="mt-1 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#0b0b0b]"
          />
        </div>

        <div>
          <label
            htmlFor="tour-date"
            className="block text-xs font-semibold text-neutral-700"
          >
            Preferred Date
          </label>
          <div className="relative mt-1">
            <input
              id="tour-date"
              type="date"
              required
              className="w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#0b0b0b]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-accent mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#12eb5b] py-3 text-xs font-bold text-[#0b0b0b] hover:bg-[#22f56b] cursor-pointer"
        >
          <Calendar className="h-4 w-4" />
          Schedule Private Tour
        </button>
      </div>
    </form>
  );
}
