import { useState } from "react";

const faqs = [
  {
    q: "Do you help with home loans and paperwork?",
    a: "Yes. We can connect you with loan partners and handle documentation support through the process.",
  },
  {
    q: "Are your listings verified?",
    a: "We validate key details (availability, photos, pricing) before featuring listings. Some third-party listings may still vary; we flag those clearly.",
  },
  {
    q: "What are your brokerage charges?",
    a: "It depends on buy vs rent and property type. We’ll share a transparent breakdown before scheduling visits.",
  },
  {
    q: "Can I schedule a visit this week?",
    a: "Yes. Share your preferences and preferred time windows; we’ll coordinate with owners/builders.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faqs" className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight">FAQs</h2>
        <p className="mt-1 text-slate-600">Quick answers to common questions.</p>
      </div>

      <div className="rounded-3xl border bg-white p-2 shadow-sm">
        {faqs.map((f, idx) => {
          const isOpen = open === idx;
          return (
            <div key={f.q} className="border-b last:border-b-0">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
              >
                <span className="text-sm font-semibold text-slate-900">{f.q}</span>
                <span className="text-slate-500">{isOpen ? "–" : "+"}</span>
              </button>

              <div
                className={`grid overflow-hidden px-4 transition-all duration-300 ${
                  isOpen ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr] pb-0"
                }`}
              >
                <div className="min-h-0 text-sm leading-relaxed text-slate-600">
                  {f.a}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
