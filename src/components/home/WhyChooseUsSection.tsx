const items = [
  {
    title: "Verified listings",
    desc: "We screen properties for accuracy so you don’t waste visits on outdated info.",
  },
  {
    title: "Local expertise",
    desc: "Neighborhood-level insights: schools, commute, pricing trends, and hidden tradeoffs.",
  },
  {
    title: "End-to-end support",
    desc: "From shortlist → site visits → negotiation → paperwork, we stay with you.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why" className="space-y-6">
      <div className="rounded-3xl border bg-gradient-to-br from-amber-50 via-white to-rose-50 p-6 md:p-10">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Why choose us
          </h2>
          <p className="mt-2 text-slate-600">
            A modern agency experience: fewer calls, better shortlists, faster closures.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-3xl border bg-white/80 p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-slate-900" />
                <div className="text-base font-semibold">{it.title}</div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
