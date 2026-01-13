import type { Property } from "../../../types/property";
import { Icons } from "../icons";

function Card({
  icon,
  title,
  value,
  note,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  note?: string;
}) {
  return (
    <div className="rounded-3xl border bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-900 text-white">
          {icon}
        </div>
        <div>
          <div className="text-xs font-medium text-slate-500">{title}</div>
          <div className="text-base font-semibold text-slate-900">{value}</div>
        </div>
      </div>
      {note && <div className="mt-3 text-sm text-slate-600">{note}</div>}
    </div>
  );
}

export function KeyFactsSection({ property }: { property: Property }) {
  return (
    <section id="key-facts" className="scroll-mt-28 space-y-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Key facts</h2>
        <p className="mt-1 text-slate-600">A quick, structured snapshot of this home.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card
          icon={<Icons.Home />}
          title="Property type"
          value={`${property.type} • ${property.purpose}`}
          note={property.verified ? "Verified listing with vetted basic details." : "Standard listing (verification optional)."}
        />
        <Card
          icon={<Icons.Location />}
          title="Location"
          value={`${property.locality}, ${property.city}`}
          note={property.addressLine}
        />
        <Card
          icon={<Icons.Bed />}
          title="Bedrooms"
          value={typeof property.beds === "number" ? `${property.beds}` : "—"}
          note="Ideal for families and work-from-home setups."
        />
        <Card
          icon={<Icons.Bath />}
          title="Bathrooms"
          value={typeof property.baths === "number" ? `${property.baths}` : "—"}
          note="Good utility with comfortable spacing."
        />
        <Card
          icon={<Icons.Area />}
          title="Carpet / Built-up"
          value={typeof property.areaSqFt === "number" ? `${property.areaSqFt} sq ft` : "—"}
          note="Area details can be confirmed during visit."
        />
        <Card
          icon={<Icons.Shield />}
          title="Availability"
          value="Visit slots available"
          note={`Posted ${property.postedDaysAgo} days ago. Ask for latest availability.`}
        />
      </div>
    </section>
  );
}
