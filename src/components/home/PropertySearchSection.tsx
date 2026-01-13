import { useMemo, useState } from "react";
import { useUiActions } from "../../ui/UiActionsContext";

type SearchState = {
  q: string;
  location: string;
  purpose: "buy" | "rent";
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
  bathrooms?: string;
  propertyType?: string;
  minArea?: string;
  maxArea?: string;
};

export function PropertySearchSection() {
  const [expanded, setExpanded] = useState(false);
  const [state, setState] = useState<SearchState>({
    q: "",
    location: "",
    purpose: "buy",
  });
  const ui = useUiActions();

  const canSearch = useMemo(() => {
    return state.q.trim().length > 0 || state.location.trim().length > 0;
  }, [state.q, state.location]);

  function update<K extends keyof SearchState>(key: K, value: SearchState[K]) {
    setState((s) => ({ ...s, [key]: value }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    ui.goSearchResults({
      q: state.q || undefined,
      location: state.location || undefined,
      purpose: state.purpose,
      minPrice: state.minPrice || undefined,
      maxPrice: state.maxPrice || undefined,
      bedrooms: state.bedrooms || undefined,
      bathrooms: state.bathrooms || undefined,
      propertyType: state.propertyType || undefined,
    });
  }

  return (
    <section id="search" className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Search properties</h2>
          <p className="mt-1 text-slate-600">
            Start with a few fields, then expand for more filters.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          {expanded ? "Fewer filters" : "More filters"}
        </button>
      </div>

      <form
        onSubmit={onSubmit}
        className="rounded-3xl border bg-white p-5 shadow-sm md:p-6"
      >
        <div className="grid gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label className="text-xs font-medium text-slate-600">Keyword</label>
            <input
              value={state.q}
              onChange={(e) => update("q", e.target.value)}
              placeholder="e.g., sea view, near metro…"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
            />
          </div>

          <div className="md:col-span-3">
            <label className="text-xs font-medium text-slate-600">Location</label>
            <input
              value={state.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="City / locality"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-xs font-medium text-slate-600">Purpose</label>
            <select
              value={state.purpose}
              onChange={(e) => update("purpose", e.target.value as SearchState["purpose"])}
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
            >
              <option value="buy">Buy</option>
              <option value="rent">Rent</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="text-xs font-medium text-slate-600">Budget</label>
            <div className="mt-1 grid grid-cols-2 gap-2">
              <input
                value={state.minPrice ?? ""}
                onChange={(e) => update("minPrice", e.target.value)}
                placeholder="Min"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
              />
              <input
                value={state.maxPrice ?? ""}
                onChange={(e) => update("maxPrice", e.target.value)}
                placeholder="Max"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
              />
            </div>
          </div>

          {expanded && (
            <>
              <div className="md:col-span-3">
                <label className="text-xs font-medium text-slate-600">Property type</label>
                <select
                  value={state.propertyType ?? ""}
                  onChange={(e) => update("propertyType", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
                >
                  <option value="">Any</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                  <option value="plot">Plot</option>
                  <option value="office">Office</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-medium text-slate-600">Bedrooms</label>
                <select
                  value={state.bedrooms ?? ""}
                  onChange={(e) => update("bedrooms", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                  <option value="4">4+</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-medium text-slate-600">Bathrooms</label>
                <select
                  value={state.bathrooms ?? ""}
                  onChange={(e) => update("bathrooms", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
                >
                  <option value="">Any</option>
                  <option value="1">1+</option>
                  <option value="2">2+</option>
                  <option value="3">3+</option>
                </select>
              </div>

              <div className="md:col-span-5">
                <label className="text-xs font-medium text-slate-600">Area (sq ft)</label>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <input
                    value={state.minArea ?? ""}
                    onChange={(e) => update("minArea", e.target.value)}
                    placeholder="Min"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
                  />
                  <input
                    value={state.maxArea ?? ""}
                    onChange={(e) => update("maxArea", e.target.value)}
                    placeholder="Max"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-slate-400"
                  />
                </div>
              </div>
            </>
          )}

          <div className="md:col-span-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-slate-600">
                Tip: Try “near metro” or “gated community”.
              </div>

              <button
                type="submit"
                disabled={!canSearch}
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Search properties
              </button>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}
