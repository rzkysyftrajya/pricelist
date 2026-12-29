import {
  ArrowDownRight,
  BriefcaseBusiness,
  Building2,
  MapPinned,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import GlareHover from "@/components/GlareHover";
import Magnet from "@/components/Magnet";
import type { PricedVehicle } from "@/lib/catalog";

interface FleetGroup {
  category: string;
  vehicles: PricedVehicle[];
}

export function CompanyProfileSection({ cityCount }: { cityCount: number }) {
  return (
    <section id="tentang" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="section-eyebrow">PROFIL PERUSAHAAN</p>
          <h2 className="mt-4 max-w-md font-display text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
            Mitra perjalanan yang tumbuh bersama Indonesia.
          </h2>
          <p className="mt-7 text-[10px] font-bold tracking-[0.2em] text-accent-gold-foreground">
            VISI KAMI
          </p>
          <p className="mt-3 max-w-md border-l-2 border-accent-gold pl-4 font-display text-base italic leading-7 text-muted-foreground sm:text-lg">
            “Menjadi perusahaan rental mobil terdepan di Indonesia yang dikenal
            karena integritas, inovasi layanan, dan kontribusi positif bagi
            pariwisata berkelanjutan.”
          </p>
        </div>
        <div className="lg:pt-2">
          <p className="text-base leading-8 text-foreground/75 sm:text-lg">
            Berdiri pada 2020 di Sumatera Utara, PT. Vicky Rental Nusantara
            dengan brand VICKY RENTCAR NUSANTARA melayani kebutuhan rental mobil
            dan transportasi darat. Kami mengutamakan kendaraan yang terawat,
            pelayanan profesional, dan informasi yang transparan untuk
            perjalanan pribadi maupun kebutuhan perusahaan.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground">
                BADAN USAHA
              </p>
              <p className="mt-2 font-display text-base font-semibold text-primary">
                PT. Vicky Rental Nusantara
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4">
              <p className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground">
                DOMISILI
              </p>
              <p className="mt-2 font-display text-base font-semibold text-primary">
                Medan, Sumatera Utara
              </p>
            </div>
          </div>
          <AnimatedContent
            className="mt-8 grid gap-3 sm:grid-cols-3"
            distance={24}
            blur={4}
            duration={0.75}
            stagger={0.1}
            staggerFrom="center"
            threshold={0.15}
            scrub={0.4}
            wipe="up"
          >
            <div className="rounded-2xl border border-border bg-card p-5 transition-transform duration-300 hover:-translate-y-1">
              <BriefcaseBusiness
                className="size-5 text-accent-gold-foreground"
                aria-hidden="true"
              />
              <p className="mt-5 font-display text-2xl font-semibold text-primary">
                2020
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Tahun berdiri
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 transition-transform duration-300 hover:-translate-y-1">
              <UsersRound
                className="size-5 text-accent-gold-foreground"
                aria-hidden="true"
              />
              <p className="mt-5 font-display text-xl font-semibold text-primary">
                5 layanan
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Untuk kebutuhan perjalanan
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5 transition-transform duration-300 hover:-translate-y-1">
              <MapPinned
                className="size-5 text-accent-gold-foreground"
                aria-hidden="true"
              />
              <p className="mt-5 font-display text-2xl font-semibold text-primary">
                {cityCount} kota
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Tujuan dalam daftar layanan
              </p>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    name: "Sewa lepas kunci",
    description:
      "Berkendara mandiri dengan pilihan unit yang siap menemani perjalanan Anda.",
  },
  {
    name: "Layanan sopir",
    description:
      "Pengemudi profesional untuk perjalanan yang nyaman dan tepat waktu.",
  },
  {
    name: "Antar-jemput bandara",
    description:
      "Perjalanan dari dan menuju bandara dengan jadwal yang terencana.",
  },
  {
    name: "Transportasi pernikahan",
    description:
      "Kendaraan bersih dan terawat untuk hari istimewa Anda dan keluarga.",
  },
  {
    name: "Sewa bulanan perusahaan",
    description:
      "Solusi kendaraan operasional untuk mendukung kebutuhan perusahaan.",
  },
];

export function ServiceShowcase() {
  return (
    <section
      id="layanan"
      className="brand-pattern-surface relative isolate scroll-mt-24 overflow-hidden bg-brand-night py-20 text-foreground sm:py-28"
    >
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="section-eyebrow">LAYANAN KAMI</p>
          <h2 className="mt-4 max-w-md font-display text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Solusi perjalanan untuk setiap kebutuhan.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-foreground/70 sm:text-base">
            Dari perjalanan mandiri hingga kebutuhan transportasi perusahaan,
            kami siap membantu Anda tiba dengan nyaman.
          </p>
        </div>

        <AnimatedContent
          className="service-list-reveal"
          distance={32}
          blur={5}
          duration={0.8}
          threshold={0.12}
          scrub={0.4}
          wipe="up"
        >
          <ol className="divide-y divide-foreground/15 border-y border-foreground/15">
            {services.map((service, index) => (
              <li
                key={service.name}
                className="grid grid-cols-[2.5rem_1fr] gap-3 py-5 sm:grid-cols-[3rem_1fr] sm:py-6"
              >
                <span className="font-display text-xl font-semibold text-accent-gold sm:text-2xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold sm:text-xl">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-foreground/65">
                    {service.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </AnimatedContent>
      </div>
    </section>
  );
}

const commitments = [
  {
    title: "Armada terawat",
    description: "Unit keluaran 2023–2025 dengan perawatan yang terjaga.",
  },
  {
    title: "Bersih & nyaman",
    description: "Interior bersih dan nyaman untuk setiap perjalanan.",
  },
  {
    title: "Pelayanan profesional",
    description: "Layanan ramah, sopan, dan profesional.",
  },
  {
    title: "Dukungan pelanggan 24/7",
    description: "Tim siap membantu kebutuhan perjalanan Anda.",
  },
  {
    title: "Layanan transparan",
    description: "Informasi layanan yang jelas dan terbuka.",
  },
];

const corporateClients = [
  "BPKH",
  "Kementerian Pertanian",
  "KPU",
  "Edelweiss Tour & Travel",
  "Medika Plaza Indonesia",
  "PT Interbat",
  "PT New Asia International",
  "PT Pratama Daya Cahya Manunggal",
  "PT Agrinas Palma Nusantara",
  "PT Propelan Space",
];

export function CompanyCredibilitySection() {
  return (
    <section className="relative isolate overflow-hidden bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="section-eyebrow">KOMITMEN &amp; PORTOFOLIO</p>
            <h2 className="mt-4 max-w-md font-display text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-5xl">
              Kepercayaan dibangun di setiap perjalanan.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
              Vicky Rentcar Nusantara melayani kebutuhan transportasi instansi,
              korporasi, dan pelaku industri perjalanan.
            </p>
            <div className="mt-8 flex items-center gap-3 rounded-2xl border border-border bg-card p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-accent-gold-foreground">
                <Building2 className="size-5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-6 text-foreground/75">
                Berbasis di Medan, Sumatera Utara, dengan arah pengembangan
                layanan antarwilayah di Indonesia.
              </p>
            </div>
          </div>

          <div>
            <AnimatedContent
              className="grid gap-3 sm:grid-cols-2"
              distance={26}
              blur={4}
              duration={0.75}
              stagger={0.08}
              staggerFrom="center"
              threshold={0.12}
              scrub={0.35}
              wipe="up"
            >
              {commitments.map((commitment) => (
                <article
                  key={commitment.title}
                  className="rounded-2xl border border-border bg-card p-5 transition-transform duration-300 hover:-translate-y-1"
                >
                  <ShieldCheck
                    className="size-5 text-accent-gold-foreground"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-lg font-semibold text-primary">
                    {commitment.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {commitment.description}
                  </p>
                </article>
              ))}
            </AnimatedContent>
          </div>
        </div>

        <div className="mt-16 border-t border-border pt-10 sm:mt-20">
          <p className="section-eyebrow">ORGANISASI &amp; MITRA PERJALANAN</p>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
            Pengalaman melayani beragam sektor
          </h3>
          <AnimatedContent
            className="mt-6 flex flex-wrap gap-2"
            distance={20}
            blur={3}
            duration={0.65}
            stagger={0.04}
            threshold={0.12}
            scrub={0.3}
            wipe="up"
          >
            {corporateClients.map((client) => (
              <span
                key={client}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:border-accent-gold/60 hover:text-primary"
              >
                {client}
              </span>
            ))}
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}

export function FleetShowcase({
  groups,
  cityName,
}: {
  groups: FleetGroup[];
  cityName: string;
}) {
  if (groups.length === 0) return null;

  return (
    <section
      id="armada"
      className="scroll-mt-24 border-y border-border/70 bg-secondary/45 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-eyebrow">PORTOFOLIO ARMADA</p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-primary sm:text-5xl">
              Pilihan untuk perjalanan Anda
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Beberapa kategori armada yang tercantum untuk {cityName}. Pilih
              kendaraan untuk melihat harga dan informasi lengkapnya.
            </p>
          </div>
          <a
            href="#harga"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary underline-offset-4 transition-colors hover:text-accent-gold-foreground hover:underline"
          >
            Lihat daftar harga
            <ArrowDownRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {groups.map(({ category, vehicles }, index) => {
            const featuredVehicle = vehicles[0];
            if (!featuredVehicle) return null;

            return (
              <AnimatedContent
                key={category}
                distance={38}
                blur={6}
                tilt={2}
                duration={0.85}
                delay={index * 0.08}
                threshold={0.12}
                scrub={0.35}
                wipe="up"
              >
                <Magnet
                  wrapperClassName="w-full"
                  padding={72}
                  magnetStrength={8}
                  maxOffset={12}
                  tilt={4}
                  scale={1.025}
                >
                  <GlareHover
                    width="100%"
                    borderRadius="1.5rem"
                    glareColor="oklch(0.82 0.14 82)"
                    glareOpacity={0.4}
                    glareSize={42}
                    softness={0.72}
                    variant="twin"
                    mode="follow"
                    className="fleet-card-glare"
                  >
                    <a
                      href="#harga"
                      className="group block h-full overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-elegant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <div className="vehicle-placeholder-surface relative flex aspect-[1.4/1] items-center justify-center overflow-hidden p-5">
                        {featuredVehicle.image ? (
                          <img
                            src={featuredVehicle.image}
                            alt={featuredVehicle.name}
                            loading="lazy"
                            className="size-full object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <span className="font-display text-xl font-semibold text-primary">
                            {featuredVehicle.name}
                          </span>
                        )}
                        <span className="absolute left-4 top-4 rounded-full border border-border/80 bg-card/90 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-primary backdrop-blur">
                          {category}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 p-5">
                        <div>
                          <h3 className="font-display text-xl font-semibold text-primary">
                            {featuredVehicle.name}
                          </h3>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {vehicles.length} pilihan armada
                          </p>
                        </div>
                        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                          <ArrowDownRight
                            className="size-4"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </a>
                  </GlareHover>
                </Magnet>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
