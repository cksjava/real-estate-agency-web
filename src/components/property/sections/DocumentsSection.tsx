import type { Property } from "../../../types/property";
import { Icons } from "../icons";

function DocRow({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white">
          <Icons.Doc />
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-900">{title}</div>
          <div className="mt-1 text-xs text-slate-500">{meta}</div>
        </div>
      </div>

      <button
        type="button"
        className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100"
      >
        Request
      </button>
    </div>
  );
}

export function DocumentsSection({ property }: { property: Property }) {
  return (
    <section id="documents" className="scroll-mt-28 space-y-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Documents</h2>
        <p className="mt-1 text-slate-600">
          Request verified documents before paying any token amount.
        </p>
      </div>

      <div className="rounded-3xl border bg-gradient-to-br from-amber-50 via-white to-rose-50 p-5 shadow-sm">
        <div className="grid gap-3">
          <DocRow title="Ownership / Title proof" meta="Ask for latest clear title checks" />
          <DocRow title="Society NOC / Maintenance" meta="Confirm dues and transfer charges" />
          <DocRow title="Floor plan & area statement" meta="Carpet vs built-up clarification" />
          <DocRow title="Rental agreement draft" meta="Applicable if purpose is RENT" />
        </div>

        <div className="mt-4 rounded-2xl border bg-white/80 p-4 text-sm text-slate-700">
          Agent note: For <span className="font-semibold">{property.title}</span>, we can prepare a
          checklist customized to your financing and timeline.
        </div>
      </div>
    </section>
  );
}
