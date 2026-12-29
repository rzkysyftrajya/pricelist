import { describe, expect, it } from "vitest";
import { activeCities, formatRupiah, vehiclesForCity } from "@/lib/catalog";
import { cityPrices, rentalTerms, vehicles } from "@/data/catalog";
import { createPriceListPdf } from "@/lib/price-list-pdf";

describe("formatRupiah", () => {
  it("shows missing prices as unavailable, never zero", () => {
    expect(formatRupiah(null)).toBe("Harga belum tersedia");
  });
  it("formats Rupiah", () => {
    expect(formatRupiah(450000).replace(/\s/g, " ")).toMatch(/Rp.?450\.000/);
  });
  it("loads the catalog prices for all 23 cities", () => {
    expect(activeCities().map((city) => city.id)).toEqual([
      "bali",
      "bandung",
      "batam",
      "jakarta",
      "jogja",
      "semarang",
      "solo",
      "surabaya",
      "malang",
      "banda-aceh",
      "medan",
      "padang",
      "pekanbaru",
      "palembang",
      "lampung",
      "lombok",
      "banjarmasin",
      "makassar",
      "balikpapan",
      "bengkulu",
      "pontianak",
      "samarinda",
      "banyuwangi",
    ]);
    expect(cityPrices).toHaveLength(270);
    expect(
      Object.fromEntries(activeCities().map((city) => [city.id, vehiclesForCity(city.id).length])),
    ).toEqual({
      bali: 12,
      bandung: 12,
      batam: 12,
      jakarta: 12,
      jogja: 12,
      semarang: 12,
      solo: 11,
      surabaya: 13,
      malang: 11,
      "banda-aceh": 12,
      medan: 13,
      padang: 10,
      pekanbaru: 12,
      palembang: 13,
      lampung: 10,
      lombok: 12,
      banjarmasin: 11,
      makassar: 13,
      balikpapan: 11,
      bengkulu: 13,
      pontianak: 10,
      samarinda: 11,
      banyuwangi: 12,
    });
  });

  it("uses the listed price for each city and only shows available vehicles", () => {
    expect(vehiclesForCity("bali").find((vehicle) => vehicle.id === "avanza-fwd")?.price).toBe(
      850_000,
    );
    expect(
      Object.fromEntries(vehiclesForCity("malang").map(({ id, price }) => [id, price])),
    ).toEqual({
      "avanza-fwd": 850_000,
      "innova-reborn": 1_050_000,
      "innova-zenix-g": 1_300_000,
      "innova-zenix-q": 1_850_000,
      "fortuner-gr": 1_900_000,
      pajero: 1_900_000,
      "hiace-premio": 1_650_000,
      "hiace-commuter": 1_500_000,
      "hiace-luxury": 2_600_000,
      "elf-long": 1_700_000,
      "alphard-hybrid": 4_700_000,
    });
    expect(vehiclesForCity("banda-aceh").find((vehicle) => vehicle.id === "alphard")?.price).toBe(
      4_500_000,
    );
    expect(vehiclesForCity("solo").find((vehicle) => vehicle.id === "new-alphard-hev")?.price).toBe(
      3_900_000,
    );
    expect(vehiclesForCity("solo").some((vehicle) => vehicle.id === "innova-zenix-v")).toBe(false);
    expect(vehiclesForCity("medan").find((vehicle) => vehicle.id === "alphard-gen3")?.price).toBe(
      2_900_000,
    );
    expect(
      vehiclesForCity("pekanbaru").find((vehicle) => vehicle.id === "alphard-gen4")?.price,
    ).toBe(4_500_000);
    expect(vehiclesForCity("palembang").find((vehicle) => vehicle.id === "big-bus")?.price).toBe(
      3_700_000,
    );
    expect(vehiclesForCity("makassar").find((vehicle) => vehicle.id === "xpander")?.price).toBe(
      850_000,
    );
    expect(
      Object.fromEntries(
        vehiclesForCity("surabaya").map(({ id, price }) => [id, price]),
      ),
    ).toEqual({
      avanza: 800_000,
      "innova-reborn": 1_050_000,
      "innova-zenix-g": 1_300_000,
      "innova-zenix-v": 1_500_000,
      "innova-zenix-q": 1_650_000,
      "hiace-premio": 1_750_000,
      "hiace-commuter": 1_550_000,
      "elf-long": 1_700_000,
      "avanza-fwd": 800_000,
      "fortuner-gr": 1_850_000,
      pajero: 1_850_000,
      "alphard-hybrid": 3_550_000,
      "hiace-luxury": 3_000_000,
    });
  });

  it("uses available photos for matching armada", () => {
    expect(
      vehicles.every((vehicle) => vehicle.image === null || vehicle.image.startsWith("/armada/")),
    ).toBe(true);
    expect(vehicles.find((vehicle) => vehicle.id === "pajero")?.image).toBe("/armada/pajero.webp");
    expect(vehicles.find((vehicle) => vehicle.id === "hiace-premio-lux-7-8-seat")?.image).toBe(
      "/armada/hiace-premio-luxury.png",
    );
    expect(vehicles.find((vehicle) => vehicle.id === "xpander")?.image).toBe(
      "/armada/mitsubishi-xpander.png",
    );
    expect(vehicles.find((vehicle) => vehicle.id === "big-bus")?.image).toBe(
      "/armada/big-bus-pariwisata.png",
    );
    expect(vehicles.find((vehicle) => vehicle.id === "medium-bus")?.image).toBe(
      "/armada/medium-bus.png",
    );
  });

  it("creates an A4 PDF using the selected city's current price data", () => {
    const pdf = createPriceListPdf("Medan", vehiclesForCity("medan"));

    expect(rentalTerms.include).toContain("Makan driver");
    expect(rentalTerms.exclude).not.toContain("Makan driver");
    expect(pdf.internal.pageSize.getWidth()).toBeCloseTo(210);
    expect(pdf.internal.pageSize.getHeight()).toBeCloseTo(297);
    expect(pdf.getNumberOfPages()).toBe(2);
    expect(pdf.output()).toContain("Medan");
    expect(pdf.output()).toContain("2.900.000");
    const pdfTextCommands = pdf.internal.pages.flat().join(" ").toUpperCase();
    expect(pdfTextCommands).toContain("UNIT KENDARAAN");
    expect(pdfTextCommands).toContain("TIKET MASUK WISATA");
    expect(pdfTextCommands).toContain("KETENTUAN PEMESANAN DIKONFIRMASI KEPADA ADMIN");
    expect(pdfTextCommands).toContain("0823-6338-9893");
    expect(pdfTextCommands).toContain("VICKEYCKY@GMAIL.COM");
    expect(pdfTextCommands).not.toContain("EDELWEISS");
    expect(pdfTextCommands).toContain("FULL DAY");
    expect(activeCities().every((city) => city.terms === rentalTerms)).toBe(true);
  });
});
