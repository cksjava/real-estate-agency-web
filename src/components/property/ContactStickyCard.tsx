import type { Property } from "../../types/property";
import { Icons } from "./icons";

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <div className="text-xs font-medium text-slate-600">{label}</div>
      <input
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-slate-400"
      />
    </div>
  );
}

export function ContactStickyCard({ property }: { property: Property }) {
  return (
    <div className="sticky top-[140px] space-y-4">
      <div className="rounded-3xl border bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-slate-900">Talk to an agent</div>
            <div className="mt-1 text-sm text-slate-600">
              Get availability, exact location, and a guided visit.
            </div>
          </div>
          <div className="rounded-2xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white">
            {property.priceLabel}
          </div>
        </div>

        <div className="mt-4 rounded-2xl border bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white">
              <Icons.Phone />
            </div>
            <div>
              <div className="text-xs text-slate-500">Call / WhatsApp</div>
              <div className="text-sm font-semibold text-slate-900">+91 98765 43210</div>
            </div>
          </div>

          <div className="mt-3 flex gap-2">
            <button
              type="button"
              className="flex-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
            >
              Call now
            </button>
            <button
              type="button"
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              WhatsApp
            </button>
          </div>
        </div>

        <div className="mt-5">
          <div className="text-sm font-semibold text-slate-900">Request a callback</div>
          <p className="mt-1 text-sm text-slate-600">
            Share your details and we’ll reach out quickly.
          </p>

          <form
            className="mt-4 grid gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              // Later: axios POST lead with propertyId
            }}
          >
            <Field label="Name" placeholder="Your name" />
            <Field label="Phone" placeholder="+91..." />
            <Field label="Email" placeholder="you@example.com" />

            <button
              type="submit"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-800"
            >
              <Icons.Calendar />
              Schedule visit
            </button>

            <p className="text-xs text-slate-500">
              By submitting, you agree to be contacted about this property.
            </p>
          </form>
        </div>
      </div>

      <div className="rounded-3xl border bg-gradient-to-br from-amber-50 via-white to-rose-50 p-5 shadow-sm">
        <div className="text-sm font-semibold text-slate-900">Agent tip</div>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          Ask for a comparative shortlist: 3 similar properties within ±10% budget.
          It improves negotiation and helps you decide faster.
        </p>
      </div>
    </div>
  );
}
