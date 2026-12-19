import { createFileRoute } from "@tanstack/react-router";
import { Download, LoaderCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { CategoryFilter } from "@/components/CategoryFilter";
import { CitySelector } from "@/components/CitySelector";
import { CinematicIntro } from "@/components/CinematicIntro";
import {
  CompanyCredibilitySection,
  CompanyProfileSection,
  FleetShowcase,
  ServiceShowcase,
} from "@/components/CompanyProfileSections";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import Magnet from "@/components/Magnet";
import ClickSpark from "@/components/ClickSpark";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TermsSection } from "@/components/TermsSection";
import { VehicleGrid } from "@/components/VehicleGrid";
import { activeCities, vehiclesForCity } from "@/lib/catalog";
import { savePriceListPdf } from "@/lib/price-list-pdf";

const title = "Vicky Rentcar Nusantara | Company Profile & Price List";
const description =
  "Kenali Vicky Rentcar Nusantara, jelajahi pilihan armada, dan lihat daftar harga rental kendaraan berdasarkan kota tujuan.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const cities = activeCities();
  const [cityId, setCityId] = useState(cities[0]?.id ?? "");
  const [category, setCategory] = useState<string | null>(null);
  const [isSavingPdf, setIsSavingPdf] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const city = cities.find((c) => c.id === cityId);
  const list = useMemo(() => vehiclesForCity(cityId), [cityId]);
  const categories = [...new Set(list.map((v) => v.category))];
  const featuredGroups = categories.slice(0, 3).map((category) => ({
    category,
    vehicles: list.filter((vehicle) => vehicle.category === category),
  }));
  const shown = category ? list.filter((v) => v.category === category) : list;
  const cityName = city?.name ?? "";

  const handleSavePdf = async () => {
    setIsSavingPdf(true);
    setPdfError(null);
    try {
      await savePriceListPdf(city?.slug ?? "", cityName, list);
    } catch (error) {
      console.error("Failed to generate the price list PDF.", error);
      setPdfError("PDF gagal dibuat. Silakan coba lagi.");
    } finally {
      setIsSavingPdf(false);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      <CinematicIntro />
      <Header />
      <main>
        <HeroSection />
        <ScrollReveal>
          <CompanyProfileSection
            cityCount={cities.length}
            vehicleCount={list.length}
          />
        </ScrollReveal>
        <ScrollReveal>
          <ServiceShowcase />
        </ScrollReveal>
        <ScrollReveal>
          <CompanyCredibilitySection />
        </ScrollReveal>
        <ScrollReveal>
          <FleetShowcase groups={featuredGroups} cityName={cityName} />
        </ScrollReveal>
        <ScrollReveal>
          <section id="harga" className="mx-auto max-w-6xl px-5 pb-20">
            <div className="-mt-7 relative z-10">
              <CitySelector
                cities={cities}
                selected={cityId}
                onSelect={(id) => {
                  setCityId(id);
                  setCategory(null);
                }}
              />
            </div>
            <div key={cityId} className="animate-in fade-in duration-300">
              <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.22em] text-accent-gold-foreground">
                    DAFTAR HARGA ARMADA
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                    Price List {cityName}
                  </h2>
                  {city?.description && (
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                      {city.description}
                    </p>
                  )}
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                    Harga yang tercantum adalah harga Full Day. Konfirmasi
                    durasi, area layanan, dan fasilitas kepada admin sebelum
                    pemesanan.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-2">
                  <ClickSpark
                    sparkColor={["#D6A94B", "#FFF4D6"]}
                    sparkCount={6}
                    sparkSize={7}
                    sparkRadius={26}
                    duration={380}
                    shape="star"
                    glow={0.3}
                    style={{
                      display: "inline-block",
                      width: "fit-content",
                      height: "auto",
                    }}
                  >
                    <Magnet
                      wrapperClassName="w-fit"
                      padding={48}
                      magnetStrength={5}
                      maxOffset={8}
                      tilt={2}
                    >
                      <button
                        type="button"
                        aria-label="Simpan daftar harga sebagai PDF"
                        onClick={handleSavePdf}
                        disabled={isSavingPdf}
                        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
                      >
                        {isSavingPdf ? (
                          <LoaderCircle
                            className="size-4 animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          <Download className="size-4" aria-hidden="true" />
                        )}
                        {isSavingPdf ? "Menyiapkan PDF..." : "Simpan PDF"}
                      </button>
                    </Magnet>
                  </ClickSpark>
                  {pdfError && (
                    <p role="alert" className="text-sm text-destructive">
                      {pdfError}
                    </p>
                  )}
                </div>
              </div>
              <div className="mb-8 mt-7">
                <CategoryFilter
                  categories={categories}
                  selected={category}
                  onSelect={setCategory}
                />
              </div>
              <VehicleGrid vehicles={shown} cityName={cityName} />
            </div>
          </section>
        </ScrollReveal>
        <ScrollReveal>
          <TermsSection terms={city?.terms ?? null} cityName={cityName} />
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
