type FeaturedProperty = {
  id: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  area: string;
  imageUrl: string;
  tag: string;
};

const featured: FeaturedProperty[] = [
  {
    id: "p1",
    title: "Skyline Apartment",
    location: "Powai, Mumbai",
    price: "₹2.4 Cr",
    beds: 3,
    baths: 3,
    area: "1,450 sq ft",
    imageUrl: "https://placehold.co/900x600/png?text=Property+1",
    tag: "Featured",
  },
  {
    id: "p2",
    title: "Garden Villa",
    location: "Whitefield, Bengaluru",
    price: "₹3.1 Cr",
    beds: 4,
    baths: 4,
    area: "2,600 sq ft",
    imageUrl: "https://placehold.co/900x600/png?text=Property+2",
    tag: "Hot",
  },
  {
    id: "p3",
    title: "Modern Studio",
    location: "Hitech City, Hyderabad",
    price: "₹38k / mo",
    beds: 1,
    baths: 1,
    area: "620 sq ft",
    imageUrl: "https://placehold.co/900x600/png?text=Property+3",
    tag: "New",
  },
];

function Card({ p }: { p: FeaturedProperty }) {
  return (
    <div className="overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <img className="h-52 w-full object-cover" src={p.imageUrl} alt={p.title} />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-800 backdrop-blur">
          {p.tag}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-base font-semibold">{p.title}</div>
            <div className="mt-1 text-sm text-slate-600">{p.location}</div>
          </div>
          <div className="text-sm font-semibold text-slate-900">{p.price}</div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-700">
          <span className="rounded-full bg-slate-100 px-3 py-1">{p.beds} Beds</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">{p.baths} Baths</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">{p.area}</span>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            View details
          </button>
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export function FeaturedPropertiesSection() {
  return (
    <section id="featured" className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Featured properties</h2>
          <p className="mt-1 text-slate-600">
            Curated picks that match value, location, and demand.
          </p>
        </div>

        <a
          href="#search"
          className="hidden rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 md:inline-flex"
        >
          Explore more
        </a>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {featured.map((p) => (
          <Card key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}
