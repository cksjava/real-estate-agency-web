import type { Property } from "../../types/property";
import { PropertyRowCard } from "./PropertyRowCard";

export function ResultsList({
  results,
  focusedId,
  onFocus,
}: {
  results: Property[];
  focusedId: string | null;
  onFocus: (id: string) => void;
}) {
  return (
    <div className="space-y-4">
      {results.length === 0 ? (
        <div className="rounded-3xl border bg-white p-10 text-center text-slate-600">
          No properties match these filters.
        </div>
      ) : (
        results.map((p) => (
          <PropertyRowCard
            key={p.id}
            p={p}
            focused={focusedId === p.id}
            onFocus={() => onFocus(p.id)}
          />
        ))
      )}
    </div>
  );
}
