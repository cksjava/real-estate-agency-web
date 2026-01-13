import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { mockProperties } from "../data/mockProperties";
import type { Property } from "../types/property";
import { SearchCriteriaBar } from "../components/search/SearchCriteriaBar";
import { SearchInsightsPanel } from "../components/search/SearchInsightsPanel";
import { ResultsMapPanel } from "../components/search/ResultsMapPanel";
import { ResultsList } from "../components/search/ResultsList";

function filterByCriteria(props: Property[], params: URLSearchParams) {
  const q = (params.get("q") ?? "").toLowerCase().trim();
  const location = (params.get("location") ?? "").toLowerCase().trim();
  const purpose = (params.get("purpose") ?? "").toLowerCase().trim();

  const minPrice = params.get("minPrice") ? Number(params.get("minPrice")) : undefined;
  const maxPrice = params.get("maxPrice") ? Number(params.get("maxPrice")) : undefined;

  const bedrooms = params.get("bedrooms") ? Number(params.get("bedrooms")) : undefined;
  const bathrooms = params.get("bathrooms") ? Number(params.get("bathrooms")) : undefined;
  const propertyType = (params.get("propertyType") ?? "").toUpperCase().trim();

  return props.filter((p) => {
    if (purpose) {
      const want = purpose === "buy" ? "BUY" : purpose === "rent" ? "RENT" : "";
      if (want && p.purpose !== want) return false;
    }

    if (propertyType && p.type !== propertyType) return false;

    if (minPrice !== undefined && p.price < minPrice) return false;
    if (maxPrice !== undefined && p.price > maxPrice) return false;

    if (bedrooms !== undefined && (p.beds ?? 0) < bedrooms) return false;
    if (bathrooms !== undefined && (p.baths ?? 0) < bathrooms) return false;

    if (q) {
      const hay = `${p.title} ${p.tagline} ${p.locality} ${p.city} ${p.addressLine}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    if (location) {
      const hay = `${p.locality} ${p.city}`.toLowerCase();
      if (!hay.includes(location)) return false;
    }

    return true;
  });
}

export function SearchResultsPage() {
  const [params] = useSearchParams();
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const results = useMemo(() => filterByCriteria(mockProperties, params), [params]);

  return (
    <div className="space-y-6">
      <SearchCriteriaBar params={params} />

      {/* Top: left insights + right map */}
      <div className="grid gap-5 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SearchInsightsPanel results={results} />
        </div>

        <div className="lg:col-span-8">
          <ResultsMapPanel
            results={results}
            focusedId={focusedId}
            onPinClick={(id) => setFocusedId(id)}
            onClearFocus={() => setFocusedId(null)}
          />
        </div>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Results</h2>
          <p className="mt-1 text-slate-600">
            Showing <span className="font-semibold text-slate-900">{results.length}</span> properties.
          </p>
        </div>

        <div className="hidden md:flex gap-2">
          <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">
            Sort: Relevance
          </button>
          <button className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50">
            View: List
          </button>
        </div>
      </div>

      <ResultsList results={results} focusedId={focusedId} onFocus={setFocusedId} />
    </div>
  );
}
