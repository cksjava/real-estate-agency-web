import React, { useEffect, useMemo } from "react";
import type { Property } from "../../types/property";
import { Icons } from "./icons";
import { useUiRuntime } from "../../ui/UiRuntimeContext";

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
      {children}
    </span>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-white p-4">
      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white">
        {icon}
      </div>
      <div className="min-w-0">
        <div className="text-xs font-medium text-slate-500">{label}</div>
        <div className="truncate text-sm font-semibold text-slate-900">{value}</div>
      </div>
    </div>
  );
}

function Gallery({ images }: { images: string[] }) {
  const runtime = useUiRuntime();
  const safeImages = useMemo(() => (images?.length ? images : []), [images]);

  const idx = runtime.galleryIndex;
  const setIdx = runtime.setGalleryIndex;

  useEffect(() => {
    if (safeImages.length === 0) return;
    if (idx >= safeImages.length) setIdx(0);
  }, [safeImages.length, idx, setIdx]);

  const current =
    safeImages[idx] ?? "https://placehold.co/1000x700/png?text=No+Image";

  function prev() {
    if (safeImages.length <= 1) return;
    setIdx((idx - 1 + safeImages.length) % safeImages.length);
  }

  function next() {
    if (safeImages.length <= 1) return;
    setIdx((idx + 1) % safeImages.length);
  }

  return (
    <div className="rounded-3xl border bg-white shadow-sm">
      <div className="relative overflow-hidden rounded-3xl bg-slate-100">
        <img
          src={current}
          alt="Property"
          className="h-[320px] w-full object-cover md:h-[420px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/15 to-transparent" />

        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur">
          <Icons.Camera />
          {safeImages.length ? `${idx + 1}/${safeImages.length}` : "—"}
        </div>

        <div className="absolute bottom-4 right-4 flex gap-2">
          <button
            type="button"
            onClick={prev}
            className="grid h-10 w-10 place-items-center rounded-2xl bg-white/90 text-slate-900 shadow-sm backdrop-blur hover:bg-white"
            aria-label="Previous image"
          >
            <Icons.ChevronLeft />
          </button>
          <button
            type="button"
            onClick={next}
            className="grid h-10 w-10 place-items-center rounded-2xl bg-white/90 text-slate-900 shadow-sm backdrop-blur hover:bg-white"
            aria-label="Next image"
          >
            <Icons.ChevronRight />
          </button>
        </div>
      </div>

      <div className="grid gap-2 p-4 md:grid-cols-4">
        {(safeImages.length ? safeImages : [current, current, current, current])
          .slice(0, 4)
          .map((url, i) => (
            <button
              key={`${url}-${i}`}
              type="button"
              onClick={() => setIdx(i)}
              className={`overflow-hidden rounded-2xl border bg-slate-50 ${
                i === idx ? "ring-2 ring-slate-900/20" : ""
              }`}
              title="Select image"
            >
              <img
                src={url}
                alt={`Thumb ${i + 1}`}
                className="h-20 w-full object-cover"
              />
            </button>
          ))}
      </div>
    </div>
  );
}

export function PropertyHero({ property }: { property: Property }) {
  const summary = useMemo(() => {
    const bits: string[] = [];
    if (property.beds) bits.push(`${property.beds} bed`);
    if (property.baths) bits.push(`${property.baths} bath`);
    if (property.areaSqFt) bits.push(`${property.areaSqFt} sq ft`);
    return bits.join(" • ");
  }, [property]);

  return (
    <section className="rounded-3xl border bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-5 shadow-sm md:p-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left column */}
        <div className="col-span-12 min-w-0 space-y-5 lg:col-span-5">
          <div className="flex flex-wrap gap-2">
            <Pill>{property.purpose}</Pill>
            <Pill>{property.type}</Pill>

            {property.verified && (
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                <Icons.Shield />
                Verified
              </span>
            )}

            <Pill>Posted {property.postedDaysAgo}d ago</Pill>
          </div>

          <div>
            <h1 className="text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
              {property.title}
            </h1>
            <p className="mt-2 text-slate-700">{property.tagline}</p>

            <div className="mt-3 text-sm text-slate-600">
              <span className="inline-flex items-center gap-2">
                <Icons.Location />
                {property.addressLine}, {property.locality}, {property.city}
              </span>
            </div>
          </div>

          <div className="rounded-3xl border bg-white/80 p-5">
            <div className="text-xs font-medium text-slate-500">About this property</div>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {property.title} is designed for comfortable living with a focus on light,
              ventilation, and day-to-day convenience. Expect well-planned spaces,
              practical storage, and a layout that works for both quiet evenings and hosting.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Best for:{" "}
              <span className="font-semibold">
                {property.purpose === "BUY"
                  ? "end-use + long-term value"
                  : "fast move-in + location advantage"}
              </span>
              .
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {property.highlights.slice(0, 4).map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                >
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-slate-900 text-white">
                    <Icons.Check />
                  </span>
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <Stat icon={<Icons.Home />} label="Price" value={property.priceLabel} />
            <Stat icon={<Icons.Area />} label="Summary" value={summary || "—"} />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
            >
              Schedule a visit
            </button>
            <button
              type="button"
              className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Get WhatsApp details
            </button>
          </div>
        </div>

        {/* Right column */}
        <div className="col-span-12 min-w-0 lg:col-span-7">
          <Gallery images={property.images} />
        </div>
      </div>
    </section>
  );
}
