import { describe, expect, it } from "vitest";
import { activeCities, formatRupiah, vehiclesForCity } from "@/lib/catalog";

describe("formatRupiah", () => {
  it("shows missing prices as unavailable, never zero", () => {
    expect(formatRupiah(null)).toBe("Harga belum tersedia");
  });
  it("formats Rupiah", () => {
    expect(formatRupiah(450000).replace(/\s/g, " ")).toMatch(/Rp.?450\.000/);
  });
  it("keeps city, vehicle, and Full Day price clearly marked as placeholders", () => {
    const [city] = activeCities();
    expect(city?.name).toBe("Nama kota");

    const [vehicle] = vehiclesForCity(city!.id);
    expect(vehicle?.name).toBe("Nama armada");
    expect(vehicle?.price).toBeNull();
    expect(formatRupiah(vehicle!.price)).toBe("Harga belum tersedia");
  });
});
