import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Bath,
  BedDouble,
  CheckCircle2,
  MapPin,
  Maximize2,
} from "lucide-react";
import { PROPERTIES } from "@/data/properties";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PropertyTourForm } from "@/components/PropertyTourForm";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return PROPERTIES.map((p) => ({ id: p.id }));
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = PROPERTIES.find((p) => p.id === id);

  if (!property) {
    notFound();
  }

  const related = PROPERTIES.filter((p) => p.id !== property.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      <Navbar variant="page" />

      <main className="mx-auto max-w-[1220px] px-5 pt-4 pb-20 sm:px-8">
        <Link
          href="/properties"
          className="group inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold text-neutral-700 transition-all hover:border-[#0b0b0b] hover:text-[#0b0b0b] active:scale-95"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to Properties
        </Link>

        {/* Hero Image */}
        <Reveal className="mt-6">
          <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-[28px] bg-neutral-100 shadow-xl">
            <Image
              src={property.image}
              alt={property.title}
              fill
              priority
              sizes="(max-width: 1220px) 100vw, 1220px"
              className="object-cover"
            />
            <div className="absolute top-5 left-5 flex items-center gap-2">
              <span className="rounded-full bg-[#12eb5b] px-3.5 py-1.5 text-xs font-bold text-[#0b0b0b] shadow-sm">
                For {property.listingMode}
              </span>
              <span className="rounded-full bg-black/75 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                {property.type}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Details Grid */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px]">
          <Reveal delay={80}>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-neutral-100 pb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0ba840]">
                  <MapPin className="h-3.5 w-3.5" />
                  {property.location}
                </div>
                <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#0b0b0b] sm:text-4xl">
                  {property.title}
                </h1>
                <p className="mt-1 text-sm text-neutral-500">
                  {property.subtitle}
                </p>
              </div>
              <div className="font-mono text-3xl font-bold text-[#0b0b0b]">
                {property.price}
              </div>
            </div>

            {/* Key Specs */}
            <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-neutral-200/80 bg-neutral-50/50 p-5">
              <div className="flex items-center gap-3">
                <BedDouble className="h-5 w-5 text-[#0ba840]" />
                <div>
                  <p className="text-sm font-bold text-[#0b0b0b]">
                    {property.beds}
                  </p>
                  <p className="text-[11px] text-neutral-500">Bedrooms</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Bath className="h-5 w-5 text-[#0ba840]" />
                <div>
                  <p className="text-sm font-bold text-[#0b0b0b]">
                    {property.baths}
                  </p>
                  <p className="text-[11px] text-neutral-500">Bathrooms</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Maximize2 className="h-5 w-5 text-[#0ba840]" />
                <div>
                  <p className="text-sm font-bold text-[#0b0b0b]">
                    {property.sqft}
                  </p>
                  <p className="text-[11px] text-neutral-500">Living Area</p>
                </div>
              </div>
            </div>

            <h2 className="mt-8 text-lg font-bold text-[#0b0b0b]">
              Architectural Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {property.description}
            </p>

            <h2 className="mt-8 text-lg font-bold text-[#0b0b0b]">
              Signature Features
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {property.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2.5 rounded-xl border border-neutral-100 bg-neutral-50/70 p-3.5 text-xs font-semibold text-neutral-800 transition-colors hover:border-[#12eb5b]/50"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#12eb5b]" />
                  {feat}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Sidebar Tour Form */}
          <Reveal delay={160}>
            <PropertyTourForm
              propertyTitle={property.title}
              agentName={property.agent.name}
              agentRole={property.agent.role}
              agentPhone={property.agent.phone}
            />
          </Reveal>
        </div>

        {/* Related Residences */}
        <section className="mt-20 border-t border-neutral-100 pt-14">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-[#0b0b0b]">
              More Architectural Homes
            </h2>
            <Link
              href="/properties"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-[#0ba840] hover:underline"
            >
              View all
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/properties/${item.id}`}
                className="group overflow-hidden rounded-2xl border border-neutral-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between p-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#0b0b0b] group-hover:text-[#0ba840]">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-neutral-500">
                      {item.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#0b0b0b]">
                    {item.price}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
