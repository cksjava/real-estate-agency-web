import type { NavigateFunction } from "react-router-dom";

export type SearchCriteria = {
  q?: string;
  location?: string;
  purpose?: "buy" | "rent";
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
  bathrooms?: string;
  propertyType?: string;
};

export type UiActions = {
  goHome(): void;
  goSearchResults(criteria?: SearchCriteria): void;
  openProperty(propertyId: string): void;
  focusProperty(propertyId: string): void; // highlight in list & map
  clearFocus(): void;

  scrollToSection(sectionId: string): void; // used on details page
};

export function createUiActions(opts: {
  navigate: NavigateFunction;
  setFocusedPropertyId: (id: string | null) => void;
}): UiActions {
  const { navigate, setFocusedPropertyId } = opts;

  return {
    goHome() {
      navigate("/");
    },

    goSearchResults(criteria) {
      // keep it simple: pass criteria via query string for now
      const params = new URLSearchParams();
      if (criteria?.q) params.set("q", criteria.q);
      if (criteria?.location) params.set("location", criteria.location);
      if (criteria?.purpose) params.set("purpose", criteria.purpose);
      if (criteria?.minPrice) params.set("minPrice", criteria.minPrice);
      if (criteria?.maxPrice) params.set("maxPrice", criteria.maxPrice);
      if (criteria?.bedrooms) params.set("bedrooms", criteria.bedrooms);
      if (criteria?.bathrooms) params.set("bathrooms", criteria.bathrooms);
      if (criteria?.propertyType) params.set("propertyType", criteria.propertyType);

      navigate(`/search?${params.toString()}`);
    },

    openProperty(propertyId) {
      navigate(`/property/${propertyId}`);
    },

    focusProperty(propertyId) {
      setFocusedPropertyId(propertyId);
      // optional: could also set in query string later
    },

    clearFocus() {
      setFocusedPropertyId(null);
    },

    scrollToSection(sectionId) {
      const el = document.getElementById(sectionId);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
  };
}
