import { CalendarDays, CarFront } from "lucide-react";
import { formatRupiah, type PricedVehicle } from "@/lib/catalog";
import GlareHover from "@/components/GlareHover";

export function VehicleCard({ vehicle }: { vehicle: PricedVehicle }) {
  return (
    <GlareHover
      width="100%"
      borderRadius="1rem"
      glareColor="oklch(0.82 0.14 82)"
      glareOpacity={0.38}
      glareSize={42}
      softness={0.7}
      variant="sheen"
      mode="follow"
      className="vehicle-card-glare"
    >
      <article className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-elegant">
        <div className="vehicle-placeholder-surface relative aspect-[4/3] overflow-hidden">
          {vehicle.image ? (
            <img
              src={vehicle.image}
              alt={vehicle.name}
              loading="lazy"
              className="size-full object-contain p-2"
            />
          ) : (
            <div className="relative grid size-full place-items-center text-muted-foreground">
              <div className="flex flex-col items-center gap-3">
                <span className="grid size-20 place-items-center rounded-full border border-border/80 bg-card/80 text-primary shadow-sm transition-transform duration-300 group-hover:scale-105">
                  <CarFront
                    className="size-9"
                    strokeWidth={1.25}
                    aria-hidden="true"
                  />
                </span>
                <span className="rounded-full border border-border/70 bg-card/80 px-3 py-1 text-[10px] font-semibold tracking-[0.16em]">
                  FOTO ARMADA MENYUSUL
                </span>
              </div>
            </div>
          )}
        </div>
        <div className="p-5 sm:p-6">
          <p className="inline-flex rounded-full bg-secondary px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-accent-gold-foreground">
            {vehicle.category}
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-primary">
            {vehicle.name}
          </h3>
          <div className="mt-5 border-t border-border/70 pt-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[10px] font-bold tracking-[0.18em] text-muted-foreground">
                HARGA FULL DAY
              </p>
              <CalendarDays
                className="size-4 shrink-0 text-accent-gold-foreground"
                aria-hidden="true"
              />
            </div>
            <p
              className={
                vehicle.price === null
                  ? "mt-2 text-base font-semibold text-muted-foreground"
                  : "mt-2 text-2xl font-bold text-primary"
              }
            >
              {formatRupiah(vehicle.price)}
            </p>
          </div>
          {vehicle.description && (
            <p className="mt-4 border-t border-border/70 pt-4 text-sm leading-6 text-muted-foreground">
              {vehicle.description}
            </p>
          )}
        </div>
      </article>
    </GlareHover>
  );
}
