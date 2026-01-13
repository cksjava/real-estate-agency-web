import type { Property } from "../../../types/property";
import { Icons } from "../icons";

function ScoreBar({ label, value }: { label: string; value: number }) {
  const width = Math.max(0, Math.min(100, value));
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-sm">
        <span className="text-slate-600">{label}</span>
        <span className="font-semibold text-slate-900">{width}/100</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100">
        <div className="h-2 rounded-full bg-slate-900" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

export function NeighborhoodSection({ property }: { property: Property }) {
  // Placeholder scores (later computed from data)
  const scores = [
    { label: "Connectivity", value: 82 },
    { label: "Lifestyle", value: 76 },
    { label: "Safety", value: 79 },
    { label: "Value", value: 74 },
  ];

  return (
    <section id="neighborhood" className="scroll-mt-28 space-y-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Neighborhood</h2>
        <p className="mt-1 text-slate-600">
          A richer view of what living here feels like.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="col-span-12 min-w-0 lg:col-span-5">
          <div className="rounded-3xl border bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-900 text-white">
                <Icons.Shield />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">Area snapshot</div>
                <div className="mt-1 text-sm text-slate-600">
                  {property.locality}, {property.city}
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-4">
              {scores.map((s) => (
                <ScoreBar key={s.label} label={s.label} value={s.value} />
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-12 min-w-0 lg:col-span-7">
          <div className="rounded-3xl border bg-white p-5 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">Nearby places</div>
            <p className="mt-1 text-sm text-slate-600">
              Curated essentials and leisure points. We can tailor this based on your preferences.
            </p>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {[
                { t: "Schools & childcare", d: "Strong options within 15–25 minutes." },
                { t: "Hospitals", d: "Multiple clinics and hospitals nearby." },
                { t: "Dining & cafes", d: "Balanced mix of casual + premium." },
                { t: "Parks & fitness", d: "Parks, gyms, and walkable routes." },
              ].map((x) => (
                <div key={x.t} className="rounded-2xl border bg-slate-50 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <span className="text-slate-900"><Icons.Check /></span>
                    {x.t}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">{x.d}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border bg-white">
              <img
                src="https://placehold.co/1200x420/png?text=Neighborhood+Photo"
                alt="Neighborhood"
                className="h-[220px] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
