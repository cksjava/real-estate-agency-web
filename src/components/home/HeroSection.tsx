export function HeroSection() {
  return (
    <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-sky-50 via-white to-emerald-50">
      <div className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-sky-200/30 blur-2xl" />
      <div className="absolute -right-16 -bottom-16 h-72 w-72 rounded-full bg-emerald-200/30 blur-2xl" />

      <div className="relative grid gap-10 px-6 py-12 md:grid-cols-2 md:items-center md:px-10 md:py-16">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-slate-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Trusted by home buyers & renters
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Find a home that fits your life, not just your budget.
          </h1>

          <p className="mt-4 max-w-xl text-base text-slate-600 md:text-lg">
            Search listings, compare neighborhoods, and talk to a real agent when you’re ready.
            Simple, fast, and transparent.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#search"
              className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
            >
              Start searching
            </a>
            <a
              href="#featured"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              View featured
            </a>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 rounded-2xl border bg-white/70 p-4">
            {[
              { label: "Listings", value: "2,400+" },
              { label: "Cities", value: "18" },
              { label: "Avg. response", value: "< 10 min" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-lg font-semibold">{s.value}</div>
                <div className="text-xs text-slate-600">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
            <img
              className="h-full w-full object-cover"
              src="https://placehold.co/900x700/png?text=Modern+Home+Photo"
              alt="Modern home"
            />
          </div>

          <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border bg-white/90 p-4 shadow-sm backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">Handpicked neighborhoods</div>
                <div className="text-sm text-slate-600">Shortlist homes with local insights.</div>
              </div>
              <div className="h-10 w-10 rounded-2xl bg-slate-900" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
