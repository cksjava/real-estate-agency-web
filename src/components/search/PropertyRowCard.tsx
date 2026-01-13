import { useUiActions } from "../../ui/UiActionsContext";
import type { Property } from "../../types/property";

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
      {children}
    </span>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-sm font-semibold text-slate-900">{value}</div>
    </div>
  );
}

export function PropertyRowCard({
  p,
  focused,
  onFocus,
}: {
  p: Property;
  focused: boolean;
  onFocus: () => void;
}) {
  const ui = useUiActions();

  return (
    <div
      className={`rounded-3xl border bg-white shadow-sm transition hover:shadow-md ${
        focused ? "ring-2 ring-slate-900/20" : ""
      }`}
    >
      <div className="grid gap-4 p-4 md:grid-cols-12 md:p-5">
        <button
          type="button"
          onClick={onFocus}
          className="relative overflow-hidden rounded-2xl border bg-slate-50 md:col-span-3"
          title="Highlight on map"
        >
          <img
            src={p.coverImage}
            alt={p.title}
            className="h-44 w-full object-cover md:h-full"
          />
          <div className="absolute left-3 top-3 flex gap-2">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold backdrop-blur">
              {p.purpose}
            </span>
            {p.verified && (
              <span className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                Verified
              </span>
            )}
          </div>
        </button>

        <div className="md:col-span-9">
          <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="text-lg font-semibold tracking-tight">{p.title}</div>
              <div className="mt-1 text-sm text-slate-600">
                {p.locality}, {p.city} • {p.addressLine}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge>{p.type}</Badge>
                {typeof p.beds === "number" && <Badge>{p.beds} Beds</Badge>}
                {typeof p.baths === "number" && <Badge>{p.baths} Baths</Badge>}
                {typeof p.areaSqFt === "number" && <Badge>{p.areaSqFt} sq ft</Badge>}
                <Badge>Posted {p.postedDaysAgo}d ago</Badge>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="text-right">
                <div className="text-xs text-slate-500">Price</div>
                <div className="text-lg font-semibold">{p.priceLabel}</div>
              </div>
              <button
                type="button"
                onClick={() => ui.openProperty(p.id)}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                View
              </button>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border bg-slate-50 p-4">
            <div className="text-sm font-medium text-slate-800">{p.tagline}</div>
            <div className="mt-3 grid gap-2 md:grid-cols-3">
              <Meta label="Highlights" value={p.highlights.slice(0, 2).join(" • ")} />
              <Meta label="Amenities" value={p.amenities.slice(0, 2).join(" • ")} />
              <Meta label="Best for" value={p.purpose === "BUY" ? "Long-term value" : "Quick move-in"} />
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onFocus}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Highlight on map
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                Save
              </button>
              <button
                type="button"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
              >
                Schedule visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
