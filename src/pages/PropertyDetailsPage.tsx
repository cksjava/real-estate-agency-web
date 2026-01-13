import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { mockProperties } from "../data/mockProperties";
import type { Property } from "../types/property";
import { SectionNav } from "../components/property/SectionNav";
import { PropertyHero } from "../components/property/PropertyHero";
import { KeyFactsSection } from "../components/property/sections/KeyFactsSection";
import { AmenitiesSection } from "../components/property/sections/AmenitiesSection";
import { LocationSection } from "../components/property/sections/LocationSection";
import { PricingSection } from "../components/property/sections/PricingSection";
import { NeighborhoodSection } from "../components/property/sections/NeighborhoodSection";
import { DocumentsSection } from "../components/property/sections/DocumentsSection";
import { ContactStickyCard } from "../components/property/ContactStickyCard";
import { useUiActions } from "../ui/UiActionsContext";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "key-facts", label: "Key facts" },
  { id: "amenities", label: "Amenities" },
  { id: "location", label: "Location" },
  { id: "pricing", label: "Pricing" },
  { id: "neighborhood", label: "Neighborhood" },
  { id: "documents", label: "Documents" },
] as const;

export function PropertyDetailsPage() {
  const { propertyId } = useParams();
  const navigate = useNavigate();
  const ui = useUiActions();

  const property = useMemo<Property | undefined>(() => {
    return mockProperties.find((p) => p.id === propertyId);
  }, [propertyId]);

  if (!property) {
    return (
      <div className="rounded-3xl border bg-white p-10 text-center">
        <div className="text-lg font-semibold">Property not found</div>
        <p className="mt-2 text-slate-600">It may have been removed or the link is incorrect.</p>
        <button
          className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
          onClick={() => navigate("/search")}
        >
          Back to search
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb-ish top row */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
          type="button"
        >
          <span className="text-lg leading-none">‹</span>
          Back
        </button>

        <div className="text-sm text-slate-600">
          <span className="font-medium text-slate-900">{property.locality}</span>, {property.city} •{" "}
          <span className="text-slate-700">{property.type}</span>
        </div>
      </div>

      {/* HERO */}
      <PropertyHero property={property} />

      {/* Section nav (sticky) */}
      <SectionNav
        sections={sections.map((s) => ({ ...s }))}
        onGo={(id) => ui.scrollToSection(id)}
      />

      {/* Main content: left sections + right sticky contact card */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="col-span-12 min-w-0 space-y-6 lg:col-span-8">
          {/* Overview anchor */}
          <div id="overview" className="scroll-mt-28" />

          <KeyFactsSection property={property} />
          <AmenitiesSection property={property} />
          <LocationSection property={property} onPin={() => ui.scrollToSection("location")} />
          <PricingSection property={property} />
          <NeighborhoodSection property={property} />
          <DocumentsSection property={property} />
        </div>

        <div className="col-span-12 min-w-0 lg:col-span-4">
          <ContactStickyCard property={property} />
        </div>
      </div>
    </div>
  );
}
