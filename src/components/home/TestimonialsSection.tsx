const testimonials = [
  {
    name: "Aditi S.",
    role: "First-time buyer",
    quote:
      "They filtered out noise and shared only serious options. The negotiation support saved us real money.",
    imageUrl: "https://placehold.co/96x96/png?text=AS",
  },
  {
    name: "Rahul K.",
    role: "Tenant",
    quote:
      "Fast responses and clear paperwork. I moved in within a week without any confusion.",
    imageUrl: "https://placehold.co/96x96/png?text=RK",
  },
  {
    name: "Nikhil P.",
    role: "Investor",
    quote:
      "Great locality insights and pricing rationale. The data-driven approach was refreshing.",
    imageUrl: "https://placehold.co/96x96/png?text=NP",
  },
];

export function TestimonialsSection() {
  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">Testimonials</h2>
        <p className="mt-1 text-slate-600">What clients say after working with us.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="rounded-3xl border bg-white p-6 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <img
                src={t.imageUrl}
                alt={t.name}
                className="h-12 w-12 rounded-2xl border bg-slate-50 object-cover"
              />
              <div>
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-xs text-slate-600">{t.role}</div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              “{t.quote}”
            </p>

            <div className="mt-4 flex gap-1 text-xs text-slate-500">
              <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
