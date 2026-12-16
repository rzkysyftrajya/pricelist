import { cities, cityPrices, vehicles } from "@/data/catalog";
import type { Vehicle } from "@/types/catalog";

export interface PricedVehicle extends Vehicle {
  price: number | null;
}

export const activeCities = () => cities.filter((c) => c.isActive);

export function vehiclesForCity(cityId: string): PricedVehicle[] {
  return cityPrices
    .filter((p) => p.cityId === cityId && p.availability && p.serviceType === "full-day")
    .flatMap((p) => {
      const v = vehicles.find((x) => x.id === p.vehicleId);
      return v ? [{ ...v, price: p.price }] : [];
    });
}

export const formatRupiah = (n: number | null) =>
  n === null
    ? "Harga belum tersedia"
    : new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
