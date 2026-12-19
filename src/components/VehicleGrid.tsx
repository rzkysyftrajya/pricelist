import { ClipboardList } from "lucide-react";
import type { PricedVehicle } from "@/lib/catalog";
import AnimatedContent from "@/components/AnimatedContent";
import { VehicleCard } from "./VehicleCard";

export function VehicleGrid({
  vehicles,
  cityName,
}: {
  vehicles: PricedVehicle[];
  cityName: string;
}) {
  if (vehicles.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center shadow-sm">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-secondary text-accent-gold-foreground">
          <ClipboardList
            className="size-8"
            strokeWidth={1.3}
            aria-hidden="true"
          />
        </span>
        <p className="mt-5 font-display text-2xl font-semibold text-primary">
          Data armada {cityName} belum tersedia
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          Daftar kendaraan dan harga akan ditampilkan setelah data final
          diterima.
        </p>
      </div>
    );
  }
  return (
    <div
      className={
        vehicles.length === 1
          ? "grid max-w-lg gap-5"
          : "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      }
    >
      {vehicles.map((v, index) => (
        <AnimatedContent
          key={v.id}
          className="h-full"
          distance={42}
          blur={7}
          tilt={2}
          duration={0.85}
          delay={index * 0.06}
          threshold={0.12}
          scrub={0.35}
          wipe="up"
        >
          <VehicleCard vehicle={v} />
        </AnimatedContent>
      ))}
    </div>
  );
}
