import type { Property } from "../../../types/property";
import { Icons } from "../icons";

function AmenityPill({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm">
      <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-600 text-white">
        <Icons.Check />
      </span>
      <span className="font-medium text-slate-800">{label}</span>
    </div>
  );
}

export function AmenitiesSection({ property }: { property: Property }) {
  const items = property.amenities.length
    ? property.amenities
    : ["Security", "Parking", "Lift", "Power backup", "Water supply"];

  return (
    <section id="amenities" className="scroll-mt-28 space-y-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Amenities</h2>
        <p className="mt-1 text-slate-600">Comfort, convenience, and community features.</p>
      </div>

      <div className="rounded-3xl border bg-white p-5 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {items.map((a) => (
            <AmenityPill key={a} label={a} />
          ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl border bg-slate-50 p-5">
            <div className="text-sm font-semibold text-slate-900">Highlights</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {property.highlights.slice(0, 4).map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <span className="mt-0.5 text-emerald-600">
                    <Icons.Check />
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border bg-slate-50 p-5">
            <div className="text-sm font-semibold text-slate-900">Good to verify on visit</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {["Water pressure", "Sunlight in bedrooms", "Noise level", "Parking slot location"].map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <span className="mt-0.5 text-slate-900">
                    <Icons.Check />
                  </span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
