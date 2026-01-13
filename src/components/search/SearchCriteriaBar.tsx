type Chip = { label: string; value: string };

function buildChips(params: URLSearchParams): Chip[] {
  const chips: Chip[] = [];
  const q = params.get("q");
  const location = params.get("location");
  const purpose = params.get("purpose");
  const minPrice = params.get("minPrice");
  const maxPrice = params.get("maxPrice");
  const bedrooms = params.get("bedrooms");
  const bathrooms = params.get("bathrooms");
  const propertyType = params.get("propertyType");

  if (q) chips.push({ label: "Keyword", value: q });
  if (location) chips.push({ label: "Location", value: location });
  if (purpose) chips.push({ label: "Purpose", value: purpose });
  if (propertyType) chips.push({ label: "Type", value: propertyType });

  if (minPrice || maxPrice) {
    chips.push({ label: "Budget", value: `${minPrice ?? "0"} - ${maxPrice ?? "∞"}` });
  }
  if (bedrooms) chips.push({ label: "Beds", value: `${bedrooms}+` });
  if (bathrooms) chips.push({ label: "Baths", value: `${bathrooms}+` });

  return chips;
}

export function SearchCriteriaBar({ params }: { params: URLSearchParams }) {
  const chips = buildChips(params);

  return (
    <div className="rounded-3xl border bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="text-sm font-semibold text-slate-900">Search criteria</div>
          <div className="mt-1 text-sm text-slate-600">
            Quick view of the filters used for these results.
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {chips.length === 0 ? (
            <span className="text-sm text-slate-500">No filters applied (showing everything).</span>
          ) : (
            chips.map((c) => (
              <span
                key={`${c.label}:${c.value}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
              >
                <span className="text-slate-500">{c.label}</span>
                <span className="h-1 w-1 rounded-full bg-slate-300" />
                <span className="text-slate-900">{c.value}</span>
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
