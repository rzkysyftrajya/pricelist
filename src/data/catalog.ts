import type { City, CityPrice, Vehicle } from "@/types/catalog";

// Single source of truth. These generic entries are explicit placeholders,
// not actual cities, vehicles, prices, or service terms.
export const cities: City[] = [
  {
    id: "city-placeholder", name: "Nama kota", slug: "nama-kota", description: "", isActive: true,
    terms: null,
  },
];

export const vehicles: Vehicle[] = [
  { id: "vehicle-placeholder", name: "Nama armada", category: "Kategori armada", image: null, description: "" },
];

// The Full Day price stays null until VRN supplies a confirmed amount.
export const cityPrices: CityPrice[] = [
  { id: "city-placeholder-vehicle-placeholder", cityId: "city-placeholder", vehicleId: "vehicle-placeholder", price: null, serviceType: "full-day", availability: true },
];
