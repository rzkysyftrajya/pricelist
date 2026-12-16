import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { CitySelector } from "@/components/CitySelector";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { TermsSection } from "@/components/TermsSection";
import { VehicleGrid } from "@/components/VehicleGrid";
import { activeCities, vehiclesForCity } from "@/lib/catalog";

const title = "Price List Armada | PT. Vicky Rentcar Nusantara";
const description = "Daftar harga kendaraan dan layanan transportasi PT. Vicky Rentcar Nusantara berdasarkan kota tujuan.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const cities = activeCities();
  const [cityId, setCityId] = useState(cities[0]?.id ?? "");
  const [category, setCategory] = useState<string | null>(null);
  const city = cities.find((c) => c.id === cityId);
  const list = useMemo(() => vehiclesForCity(cityId), [cityId]);
  const categories = [...new Set(list.map((v) => v.category))];
  const shown = category ? list.filter((v) => v.category === category) : list;
  const cityName = city?.name ?? "";

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <HeroSection />
        <section id="harga" className="mx-auto max-w-6xl px-5 pb-20">
          <div className="-mt-7 relative z-10">
            <CitySelector cities={cities} selected={cityId} onSelect={(id) => { setCityId(id); setCategory(null); }} />
          </div>
          <div key={cityId} className="animate-in fade-in duration-300">
            <div className="mt-12">
              <p className="text-[11px] font-bold tracking-[0.22em] text-accent-gold-foreground">DAFTAR HARGA <span className="mx-1 text-border">/</span> FULL DAY</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">Price List {cityName}</h2>
              {city?.description && <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{city.description}</p>}
            </div>
            <div className="mb-8 mt-7"><CategoryFilter categories={categories} selected={category} onSelect={setCategory} /></div>
            <VehicleGrid vehicles={shown} cityName={cityName} />
          </div>
        </section>
        <TermsSection terms={city?.terms ?? null} cityName={cityName} />
      </main>
      <Footer />
    </div>
  );
}
