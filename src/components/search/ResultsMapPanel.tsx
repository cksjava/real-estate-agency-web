import type { Property } from "../../types/property";

function Pin({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold shadow-sm transition ${
        active
          ? "bg-slate-900 text-white"
          : "bg-white/90 text-slate-800 hover:bg-white"
      }`}
    >
      {label}
    </button>
  );
}

export function ResultsMapPanel({
  results,
  focusedId,
  onPinClick,
  onClearFocus,
}: {
  results: Property[];
  focusedId: string | null;
  onPinClick: (id: string) => void;
  onClearFocus: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 border-b bg-white px-5 py-4">
        <div>
          <div className="text-sm font-semibold text-slate-900">Map view</div>
          <div className="text-xs text-slate-600">
            Click pins to highlight a property.
          </div>
        </div>

        <button
          type="button"
          onClick={onClearFocus}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          Clear
        </button>
      </div>

      <div className="relative">
        <img
          src="https://placehold.co/1200x700/png?text=Map+Placeholder"
          alt="Map placeholder"
          className="h-[360px] w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent" />

        {/* Fake pin placement overlay */}
        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
          {results.map((p) => (
            <Pin
              key={p.id}
              active={focusedId === p.id}
              label={p.priceLabel}
              onClick={() => onPinClick(p.id)}
            />
          ))}
        </div>

        {focusedId && (
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl border bg-white/95 p-4 shadow-sm backdrop-blur">
            <div className="text-sm font-semibold text-slate-900">Highlighted</div>
            <div className="mt-1 text-sm text-slate-600">
              {results.find((r) => r.id === focusedId)?.title ?? "—"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
