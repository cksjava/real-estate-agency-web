import type { Property } from "../../../types/property";
import { Icons } from "../icons";

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-slate-600">{k}</span>
      <span className="font-semibold text-slate-900">{v}</span>
    </div>
  );
}

export function PricingSection({ property }: { property: Property }) {
  const isRent = property.purpose === "RENT";

  return (
    <section id="pricing" className="scroll-mt-28 space-y-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Pricing</h2>
        <p className="mt-1 text-slate-600">
          Transparent breakdown. Confirm final numbers during negotiation.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-900 text-white">
              <Icons.Home />
            </div>
            <div>
              <div className="text-xs font-medium text-slate-500">
                {isRent ? "Monthly rent" : "Expected price"}
              </div>
              <div className="text-xl font-semibold text-slate-900">{property.priceLabel}</div>
            </div>
          </div>

          <div className="mt-5 space-y-3 rounded-2xl border bg-slate-50 p-4">
            <Row k={isRent ? "Deposit (est.)" : "Booking amount (est.)"} v={isRent ? "2–3 months" : "5–10%" } />
            <Row k="Negotiation scope" v="Medium" />
            <Row k="Best offer strategy" v="Compare 3 similar units" />
          </div>

          <button
            type="button"
            className="mt-4 w-full rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
          >
            Request negotiation help
          </button>
        </div>

        <div className="rounded-3xl border bg-white p-5 shadow-sm">
          <div className="text-sm font-semibold text-slate-900">What’s included</div>
          <p className="mt-1 text-sm text-slate-600">
            Typical inclusions. Actual items may vary by owner/builder.
          </p>

          <div className="mt-4 grid gap-3">
            {[
              { t: "Maintenance", d: "Often included for new rentals; verify for resale." },
              { t: "Parking", d: "Covered/open depends on society." },
              { t: "Furnishing", d: "Confirm appliances, beds, wardrobes." },
              { t: "Utilities", d: "Electricity/water billed as per usage." },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl border bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <span className="text-emerald-600"><Icons.Check /></span>
                  {x.t}
                </div>
                <div className="mt-1 text-sm text-slate-600">{x.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
