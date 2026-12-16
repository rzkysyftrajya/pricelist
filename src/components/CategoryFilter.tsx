interface Props { categories: string[]; selected: string | null; onSelect: (c: string | null) => void }

export function CategoryFilter({ categories, selected, onSelect }: Props) {
  if (categories.length < 2) return null;
  const items: (string | null)[] = [null, ...categories];
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((c) => (
        <button key={c ?? "all"} aria-pressed={selected === c} onClick={() => onSelect(c)}
          className="rounded-full border px-4 py-1.5 text-sm font-medium aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground">
          {c ?? "Semua"}
        </button>
      ))}
    </div>
  );
}
