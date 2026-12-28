"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Bath, BedDouble, CheckCircle2, MapPin, Maximize2, X } from "lucide-react";
import type { Property } from "@/data/properties";

function useModalDialog(isOpen: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without <dialog closedby="any">
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  return dialogRef;
}

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

export function PropertyModal({ property, onClose }: PropertyModalProps) {
  const dialogRef = useModalDialog(Boolean(property), onClose);
  const [tourBooked, setTourBooked] = useState(false);
  const [prevId, setPrevId] = useState<string | null>(null);

  if (property && property.id !== prevId) {
    setPrevId(property.id);
    setTourBooked(false);
  }

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="property-modal-title"
      className="m-auto w-[94%] max-w-2xl rounded-[28px] border border-neutral-200 bg-white p-0 text-[#0b0b0b] shadow-2xl open:flex open:flex-col"
    >
      {property && (
        <div className="relative">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-[28px] bg-neutral-100">
            <Image
              src={property.image}
              alt={property.title}
              fill
              sizes="(max-width: 672px) 100vw, 672px"
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close property details"
              autoFocus
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0ba840]">
                  <MapPin className="h-3.5 w-3.5" />
                  {property.location} &middot; {property.type}
                </div>
                <h1
                  id="property-modal-title"
                  className="mt-1 text-2xl font-bold text-[#0b0b0b]"
                >
                  {property.title}
                </h1>
                <p className="text-xs text-neutral-500">{property.subtitle}</p>
              </div>
              <div className="font-mono text-2xl font-bold text-[#0b0b0b]">
                {property.price}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-5 border-y border-neutral-100 py-3.5 text-xs font-semibold text-neutral-700">
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-4 w-4 text-neutral-400" />
                {property.beds} Bedrooms
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Bath className="h-4 w-4 text-neutral-400" />
                {property.baths} Bathrooms
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 className="h-4 w-4 text-neutral-400" />
                {property.sqft}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-600">
              {property.description}
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {property.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2 text-xs font-medium text-neutral-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#12eb5b]" />
                  {feat}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-neutral-50 p-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold text-[#0b0b0b]">
                  {property.agent.name}
                </p>
                <p className="text-[11px] text-neutral-500">
                  {property.agent.role} &middot; {property.agent.phone}
                </p>
              </div>

              {tourBooked ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12eb5b]/20 px-4 py-2 text-xs font-bold text-[#087a2e]">
                  <CheckCircle2 className="h-4 w-4" />
                  Private tour requested!
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setTourBooked(true)}
                  className="rounded-full bg-[#12eb5b] px-5 py-2.5 text-xs font-bold text-[#0b0b0b] transition-colors hover:bg-[#22f56b] cursor-pointer"
                >
                  Schedule Private Tour
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

interface AuthModalProps {
  mode: "signin" | "join" | "match" | null;
  onClose: () => void;
}

export function AuthModal({ mode, onClose }: AuthModalProps) {
  const dialogRef = useModalDialog(Boolean(mode), onClose);
  const [submitted, setSubmitted] = useState(false);
  const [prevMode, setPrevMode] = useState<AuthModalProps["mode"]>(null);

  if (mode && mode !== prevMode) {
    setPrevMode(mode);
    setSubmitted(false);
  }

  const title =
    mode === "signin"
      ? "Sign In to Agents"
      : mode === "match"
        ? "Find Your Personal Match"
        : "Join Our Community";

  const subtitle =
    mode === "signin"
      ? "Access saved architectural listings and private tour schedules."
      : mode === "match"
        ? "Tell us your preferences and an advisor will curate off-market homes for you."
        : "Receive early access to newly listed luxury residences and market insights.";

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="auth-modal-title"
      className="m-auto w-[92%] max-w-md rounded-[26px] border border-neutral-200 bg-white p-7 text-[#0b0b0b] shadow-2xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 id="auth-modal-title" className="text-xl font-bold">
            {title}
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-neutral-500">
            {subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close modal"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {submitted ? (
        <div className="mt-6 rounded-2xl bg-[#12eb5b]/15 p-5 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-[#0ba840]" />
          <p className="mt-2 text-sm font-bold text-[#0b0b0b]">
            You&apos;re all set!
          </p>
          <p className="mt-1 text-xs text-neutral-600">
            We&apos;ve received your request and will reach out shortly.
          </p>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="mt-4 rounded-full bg-[#0b0b0b] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-6 space-y-4"
        >
          {mode !== "signin" && (
            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-semibold text-neutral-700"
              >
                Full Name
              </label>
              <input
                id="modal-name"
                type="text"
                required
                placeholder="Alex Morgan"
                className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0b0b0b]"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="modal-email"
              className="block text-xs font-semibold text-neutral-700"
            >
              Email Address
            </label>
            <input
              id="modal-email"
              type="email"
              required
              autoFocus={mode === "signin"}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0b0b0b]"
            />
          </div>

          {mode === "signin" && (
            <div>
              <label
                htmlFor="modal-password"
                className="block text-xs font-semibold text-neutral-700"
              >
                Password
              </label>
              <input
                id="modal-password"
                type="password"
                required
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0b0b0b]"
              />
            </div>
          )}

          {mode === "match" && (
            <div>
              <label
                htmlFor="modal-prefs"
                className="block text-xs font-semibold text-neutral-700"
              >
                Preferred City &amp; Budget
              </label>
              <input
                id="modal-prefs"
                type="text"
                required
                placeholder="e.g. Malibu, $450k – $700k"
                className="mt-1.5 w-full rounded-xl border border-neutral-200 px-3.5 py-2.5 text-sm outline-none focus:border-[#0b0b0b]"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-[#12eb5b] py-3 text-xs font-bold text-[#0b0b0b] transition-colors hover:bg-[#22f56b] cursor-pointer"
          >
            {mode === "signin"
              ? "Sign In"
              : mode === "match"
                ? "Request Personal Match"
                : "Join Community"}
          </button>
        </form>
      )}
    </dialog>
  );
}
