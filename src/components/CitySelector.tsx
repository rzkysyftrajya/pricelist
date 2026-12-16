import type { City } from "@/types/catalog";

interface Props { cities: City[]; selected: string; onSelect: (id: string) => void }

export function CitySelector({ cities, selected, onSelect }: Props) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/95 p-2 shadow-elegant backdrop-blur">
      <label htmlFor="city-mobile" className="sr-only">Pilih kota</label>
      <select id="city-mobile" value={selected} onChange={(e) => onSelect(e.target.value)} className="h-12 w-full rounded-xl bg-secondary px-4 text-base font-semibold text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:hidden">
        {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <div role="tablist" aria-label="Pilih kota" className="hidden flex-wrap gap-1 sm:flex">
        {cities.map((c) => (
          <button key={c.id} role="tab" aria-selected={c.id === selected} onClick={() => onSelect(c.id)}
            className="rounded-xl px-5 py-2.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:shadow-sm">
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}
