import type { Property } from "../../types/property";

function formatPrice(n: number) {
  // simple formatting; we can switch to INR formatting later
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}

export function SearchInsightsPanel({ results }: { results: Property[] }) {
  const count = results.length;

  const prices = results.map((r) => r.price).sort((a, b) => a - b);
  const min = prices[0];
  const max = prices[prices.length - 1];

  const avg =
    prices.length > 0 ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length) : 0;

  const verifiedCount = results.filter((r) => r.verified).length;

  const byType = results.reduce<Record<string, number>>((acc, p) => {
    acc[p.type] = (acc[p.type] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="rounded-3xl border bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm font-semibold text-slate-900">Overview</div>
          <div className="mt-1 text-sm text-slate-600">
            Bird’s-eye summary of these results.
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white">
          {count} found
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <div className="rounded-2xl border bg-slate-50 p-4">
          <div className="text-xs font-medium text-slate-600">Price range</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">
            {count === 0 ? "—" : `${formatPrice(min)} → ${formatPrice(max)}`}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            Avg: {count === 0 ? "—" : formatPrice(avg)}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border bg-white p-4">
            <div className="text-xs font-medium text-slate-600">Verified</div>
            <div className="mt-1 text-lg font-semibold">{verifiedCount}</div>
            <div className="text-xs text-slate-600">Listings vetted by us</div>
          </div>

          <div className="rounded-2xl border bg-white p-4">
            <div className="text-xs font-medium text-slate-600">Freshness</div>
            <div className="mt-1 text-lg font-semibold">
              {count === 0 ? "—" : `${Math.min(...results.map((r) => r.postedDaysAgo))}d`}
            </div>
            <div className="text-xs text-slate-600">Newest listing</div>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-4">
          <div className="text-xs font-medium text-slate-600">Property mix</div>
          <div className="mt-3 grid gap-2">
            {Object.keys(byType).length === 0 ? (
              <div className="text-sm text-slate-500">—</div>
            ) : (
              Object.entries(byType).map(([k, v]) => (
                <div key={k} className="flex items-center justify-between text-sm">
                  <span className="text-slate-700">{k}</span>
                  <span className="font-semibold text-slate-900">{v}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <button
          type="button"
          className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-800"
        >
          Request agent shortlist
        </button>
      </div>
    </div>
  );
}
