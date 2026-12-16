import { Banknote, CarFront, MapPin, Route } from "lucide-react";
import { formatRupiah } from "@/lib/catalog";

interface Props {
  cityName: string;
  vehicleCount: number;
  startingPrice: number | null;
}

export function HeroSection({ cityName, vehicleCount, startingPrice }: Props) {
  const summary = [
    { label: "Kota tujuan", value: cityName || "Pilih kota", Icon: MapPin },
    {
      label: "Armada tersedia",
      value: vehicleCount ? `${vehicleCount} tipe kendaraan` : "Belum tersedia",
      Icon: CarFront,
    },
    { label: "Harga mulai dari", value: formatRupiah(startingPrice), Icon: Banknote },
  ];

  return (
    <section id="top" className="hero-surface relative overflow-hidden text-foreground">
      <Route aria-hidden className="pointer-events-none absolute -right-12 -top-20 size-[28rem] rotate-12 text-accent-gold/10" strokeWidth={0.65} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.78fr)] lg:gap-16">
        <div className="relative">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent-gold/25 bg-foreground/5 px-4 py-2 text-[11px] font-semibold tracking-[0.24em] text-accent-gold">
            <MapPin className="size-4" aria-hidden="true" /> KATALOG TRANSPORTASI
          </p>
          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">PRICE LIST <span className="text-accent-gold">ARMADA</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-foreground/75 sm:text-lg sm:leading-8">Pilih kota untuk melihat daftar armada dan harga rental Full Day yang tersedia.</p>
          <div className="mt-8 flex items-center gap-3 text-sm font-medium text-foreground/70">
            <span className="h-px w-10 bg-accent-gold" />
            PT. Vicky Rentcar Nusantara
          </div>
        </div>

        <aside aria-label="Ringkasan harga dan armada" className="relative mx-auto w-full max-w-md rounded-[1.75rem] border border-foreground/15 bg-foreground/5 p-3 shadow-elegant backdrop-blur-sm">
          <div className="rounded-[1.25rem] border border-foreground/10 bg-card/95 p-6 text-foreground sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-accent-gold-foreground">RINGKASAN KATALOG</p>
                <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-primary">Harga &amp; armada</h2>
              </div>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Tarif Full Day untuk kota yang dipilih.</p>
            <div className="mt-6 divide-y divide-border/70 border-y border-border/70">
              {summary.map(({ label, value, Icon }) => (
                <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 py-4">
                  <span className="grid size-9 place-items-center rounded-xl bg-secondary text-primary"><Icon className="size-4" aria-hidden="true" /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">{label}</p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-primary">{value}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs leading-5 text-muted-foreground">Harga dapat dikonfirmasi kembali kepada admin saat pemesanan.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
