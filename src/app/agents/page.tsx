import Link from "next/link";
import { ArrowUpRight, Award, ShieldCheck, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { STATS } from "@/data/properties";

const ADVISORS = [
  {
    name: "Elena Vance",
    role: "Senior Luxury Advisor",
    specialty: "Coastal & Modern Villas",
    experience: "14 Years",
  },
  {
    name: "Marcus Sterling",
    role: "Architectural Specialist",
    specialty: "Custom Timber & Steel Estates",
    experience: "11 Years",
  },
  {
    name: "Claire Lin",
    role: "Urban Portfolio Lead",
    specialty: "Minimalist Townhouses & Lofts",
    experience: "9 Years",
  },
  {
    name: "Julian Brooks",
    role: "Mountain Estates Director",
    specialty: "Cantilevered & Hillside Homes",
    experience: "12 Years",
  },
  {
    name: "Sofia Alvarez",
    role: "Coastal Living Advisor",
    specialty: "Waterfront Pavilions",
    experience: "10 Years",
  },
];

export default function AgentsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar variant="page" />

      <main className="mx-auto max-w-[1220px] px-5 pt-8 pb-24 sm:px-8">
        <Reveal className="rounded-[28px] bg-[#0c0c0c] p-8 text-white sm:p-14">
          <p className="text-xs font-semibold tracking-widest text-[#12eb5b] uppercase">
            26+ Years of Excellence
          </p>
          <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-5xl sm:leading-[1.12]">
            Transparent Advisory for Discerning Buyers
          </h1>
          <p className="mt-4 max-w-xl text-xs leading-relaxed text-white/65 sm:text-sm">
            Our advisors pair deep architectural expertise with zero-pressure
            guidance—from private off-market previews to final closing.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-[#12eb5b]/40">
              <Award className="h-5 w-5 text-[#12eb5b]" />
              <h2 className="mt-3 text-sm font-bold">Curated Architecture</h2>
              <p className="mt-1 text-xs text-white/60">
                Every listing is vetted for structural quality, natural light,
                and timeless design.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-[#12eb5b]/40">
              <ShieldCheck className="h-5 w-5 text-[#12eb5b]" />
              <h2 className="mt-3 text-sm font-bold">100% Transparent</h2>
              <p className="mt-1 text-xs text-white/60">
                Clear valuation comps, inspection histories, and zero hidden
                advisory fees.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:border-[#12eb5b]/40">
              <Sparkles className="h-5 w-5 text-[#12eb5b]" />
              <h2 className="mt-3 text-sm font-bold">Private Access</h2>
              <p className="mt-1 text-xs text-white/60">
                Early invitations to off-market architectural residences before
                public launch.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-4">
          {STATS.map((stat, idx) => {
            const numeric = parseInt(stat.value, 10);
            const suffix = stat.value.replace(String(numeric), "");
            return (
              <Reveal
                key={stat.label}
                delay={idx * 80}
                className="group flex items-center justify-center"
              >
                <AnimatedCounter
                  target={numeric}
                  suffix={suffix}
                  className="select-none text-5xl font-bold tracking-tighter text-neutral-200 sm:text-6xl"
                />
                <span className="relative -ml-5 rounded-lg bg-[#0d0d0d] px-3 py-1.5 text-[10px] font-semibold text-white shadow-md transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#12eb5b] group-hover:text-[#0b0b0b]">
                  {stat.label}
                </span>
              </Reveal>
            );
          })}
        </div>

        {/* Team Grid */}
        <section className="mt-20">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#0ba840] uppercase tracking-wider">
                Meet The Team
              </p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#0b0b0b]">
                Lead Property Advisors
              </h2>
            </div>
            <Link
              href="/contact"
              className="btn-accent inline-flex items-center gap-2 rounded-full bg-[#12eb5b] px-5 py-2.5 text-xs font-bold text-[#0b0b0b] hover:bg-[#22f56b]"
            >
              Book a Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVISORS.map((advisor, idx) => (
              <Reveal key={advisor.name} delay={(idx % 3) * 80}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-neutral-200/90 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#12eb5b]/60 hover:shadow-lg">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0b0b0b] text-sm font-bold text-[#12eb5b] transition-transform duration-300 group-hover:scale-105">
                        {advisor.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                      <span className="rounded-full bg-neutral-100 px-3 py-1 font-mono text-[11px] font-semibold text-neutral-600">
                        {advisor.experience}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-[#0b0b0b]">
                      {advisor.name}
                    </h3>
                    <p className="text-xs font-medium text-[#0ba840]">
                      {advisor.role}
                    </p>
                    <p className="mt-3 text-xs text-neutral-500">
                      Specialty: {advisor.specialty}
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#0b0b0b] transition-colors group-hover:text-[#0ba840]"
                  >
                    Connect with {advisor.name.split(" ")[0]}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
