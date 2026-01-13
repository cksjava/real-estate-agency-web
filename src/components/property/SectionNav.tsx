export function SectionNav({
  sections,
  onGo,
}: {
  sections: { id: string; label: string }[];
  onGo: (id: string) => void;
}) {
  return (
    <div className="sticky top-[72px] z-20 -mx-4 border-y bg-white/80 px-4 py-3 backdrop-blur">
      <div className="flex items-center gap-2 overflow-x-auto">
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onGo(s.id)}
            className="whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
