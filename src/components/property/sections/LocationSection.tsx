import type { Property } from "../../../types/property";
import { Icons } from "../icons";

export function LocationSection({
  property,
  onPin,
}: {
  property: Property;
  onPin: () => void;
}) {
  return (
    <section id="location" className="scroll-mt-28 space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Location</h2>
          <p className="mt-1 text-slate-600">Connectivity, commute, and nearby essentials.</p>
        </div>
        <button
          type="button"
          onClick={onPin}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          Focus on map
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="col-span-12 min-w-0 lg:col-span-5">
          <div className="rounded-3xl border bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-900 text-white">
                <Icons.Location />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">Address</div>
                <div className="mt-1 text-sm text-slate-600">
                  {property.addressLine}, {property.locality}, {property.city}
                </div>
                <div className="mt-2 text-xs text-slate-500">
                  Coordinates: {property.coordinates.lat.toFixed(4)}, {property.coordinates.lng.toFixed(4)}
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border bg-slate-50 p-4">
              <div className="text-xs font-medium text-slate-600">Nearby</div>
              <div className="mt-2 grid gap-2 text-sm text-slate-700">
                {[
                  { k: "Metro/Transit", v: "10–18 min" },
                  { k: "Schools", v: "12–20 min" },
                  { k: "Hospital", v: "8–15 min" },
                  { k: "Groceries", v: "5–10 min" },
                ].map((x) => (
                  <div key={x.k} className="flex items-center justify-between">
                    <span className="text-slate-600">{x.k}</span>
                    <span className="font-semibold text-slate-900">{x.v}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="mt-4 w-full rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
            >
              Get exact location & route
            </button>
          </div>
        </div>

        <div className="col-span-12 min-w-0 lg:col-span-7">
          <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
            <div className="border-b bg-white px-5 py-4">
              <div className="text-sm font-semibold text-slate-900">Map</div>
              <div className="mt-1 text-xs text-slate-600">
                Placeholder map — we’ll swap to Mapbox/Google later.
              </div>
            </div>
            <div className="relative">
              <img
                src="https://placehold.co/1200x650/png?text=Map+Placeholder+%28Property+Location%29"
                alt="Map placeholder"
                className="h-[340px] w-full object-cover"
              />
              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur">
                <Icons.Location />
                {property.priceLabel}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
