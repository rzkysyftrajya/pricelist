import { ClipboardList } from "lucide-react";
import type { PricedVehicle } from "@/lib/catalog";
import { VehicleCard } from "./VehicleCard";

export function VehicleGrid({ vehicles, cityName }: { vehicles: PricedVehicle[]; cityName: string }) {
  if (vehicles.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center shadow-sm">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-secondary text-accent-gold-foreground"><ClipboardList className="size-8" strokeWidth={1.3} aria-hidden="true" /></span>
        <p className="mt-5 font-display text-2xl font-semibold text-primary">Data armada {cityName} belum tersedia</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">Daftar kendaraan dan harga Full Day akan ditampilkan setelah data final diterima.</p>
      </div>
    );
  }
  return (
    <div className={vehicles.length === 1 ? "grid max-w-lg gap-5" : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"}>
      {vehicles.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
    </div>
  );
}
