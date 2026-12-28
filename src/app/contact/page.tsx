"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar variant="page" />

      <main className="mx-auto max-w-[1220px] px-5 pt-8 pb-24 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal direction="left">
            <p className="text-xs font-semibold tracking-widest text-[#0ba840] uppercase">
              Get In Touch
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0b0b0b] sm:text-5xl">
              Let&apos;s Find Your Next Residence
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-500">
              Whether you are buying, selling, or exploring off-market
              architectural homes, our advisors respond within two business
              hours.
            </p>

            <div className="mt-10 space-y-5">
              <div className="group flex items-center gap-4 rounded-2xl border border-neutral-200/80 p-4 transition-all hover:border-[#12eb5b]/60 hover:shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#12eb5b] text-[#0b0b0b] transition-transform group-hover:scale-105">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Email</p>
                  <p className="text-sm font-bold text-[#0b0b0b]">
                    support@agentsestate.com
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-4 rounded-2xl border border-neutral-200/80 p-4 transition-all hover:border-[#12eb5b]/60 hover:shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#12eb5b] text-[#0b0b0b] transition-transform group-hover:scale-105">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Phone</p>
                  <p className="text-sm font-bold text-[#0b0b0b]">
                    +1 (310) 555-0199
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-4 rounded-2xl border border-neutral-200/80 p-4 transition-all hover:border-[#12eb5b]/60 hover:shadow-sm">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b0b0b] text-[#12eb5b] transition-transform group-hover:scale-105">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Studio</p>
                  <p className="text-sm font-bold text-[#0b0b0b]">
                    2450 Pacific Coast Hwy, Malibu, CA
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120}>
            <div className="rounded-[28px] border border-neutral-200 bg-neutral-50/60 p-7 shadow-sm sm:p-10">
              {sent ? (
                <div className="animate-fade-up py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#0ba840]" />
                  <h2 className="mt-4 text-2xl font-bold text-[#0b0b0b]">
                    Message Received
                  </h2>
                  <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-neutral-600">
                    Thank you for reaching out. A dedicated advisor will contact
                    you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="btn-accent mt-6 rounded-full bg-[#12eb5b] px-6 py-2.5 text-xs font-bold text-[#0b0b0b] cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-4"
                >
                  <h2 className="text-xl font-bold text-[#0b0b0b]">
                    Private Consultation
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-neutral-700"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Alex Morgan"
                        className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0b0b0b]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-neutral-700"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="alex@example.com"
                        className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0b0b0b]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-xs font-semibold text-neutral-700"
                    >
                      I am interested in
                    </label>
                    <select
                      id="contact-interest"
                      className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0b0b0b] cursor-pointer"
                    >
                      <option>Buying a Residence</option>
                      <option>Renting a Residence</option>
                      <option>Selling a Property</option>
                      <option>Private Architectural Tour</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-neutral-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell us about your preferred city, architecture style, or timeline..."
                      className="mt-1.5 w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#0b0b0b]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-accent flex w-full items-center justify-center gap-2 rounded-full bg-[#12eb5b] py-3.5 text-xs font-bold text-[#0b0b0b] hover:bg-[#22f56b] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
