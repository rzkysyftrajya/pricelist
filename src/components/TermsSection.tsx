import { Check, Info, Mail, MapPin, Phone, X } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import type { Terms } from "@/types/catalog";

const groups = [
  { key: "include", title: "Include", Icon: Check },
  { key: "exclude", title: "Exclude", Icon: X },
  { key: "rules", title: "Syarat & Ketentuan Sewa", Icon: Info },
] as const;

export function TermsSection({
  terms,
  cityName,
}: {
  terms: Terms | null;
  cityName: string;
}) {
  return (
    <section
      id="ketentuan"
      className="border-y border-border/60 bg-secondary/65 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-[11px] font-bold tracking-[0.22em] text-accent-gold-foreground">
          INFORMASI LAYANAN
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
          Syarat &amp; Ketentuan{" "}
          <span className="text-muted-foreground">— {cityName}</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Syarat &amp; ketentuan berlaku untuk layanan rental kendaraan.
        </p>
        <AnimatedContent
          className="mt-8 grid gap-4 md:grid-cols-3"
          distance={30}
          blur={5}
          duration={0.8}
          stagger={0.1}
          threshold={0.12}
          scrub={0.4}
          wipe="up"
        >
          {groups.map(({ key, title, Icon }) => {
            const items = terms?.[key] ?? [];
            return (
              <div
                key={key}
                className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-shadow hover:shadow-elegant"
              >
                <h3 className="flex items-center gap-3 font-semibold text-primary">
                  <span className="grid size-10 place-items-center rounded-xl bg-secondary text-accent-gold-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  {title}
                </h3>
                {items.length ? (
                  <ul className="mt-5 space-y-3 text-sm leading-6 text-foreground">
                    {items.map((i) => (
                      <li key={i} className="flex gap-2">
                        <span
                          className="text-accent-gold-foreground"
                          aria-hidden="true"
                        >
                          •
                        </span>
                        <span>{i}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-sm leading-6 text-muted-foreground">
                    Menunggu ketentuan final.
                  </p>
                )}
              </div>
            );
          })}
        </AnimatedContent>
        <div className="mt-6 rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="section-eyebrow">VICKY RENTCAR NUSANTARA</p>
              <h3
                id="kontak"
                className="mt-2 scroll-mt-24 font-display text-xl font-semibold text-primary"
              >
                Mari rencanakan perjalanan Anda
              </h3>
            </div>
            <a
              href="https://wa.me/6282363389893"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Phone className="size-4" aria-hidden="true" />
              Hubungi via WhatsApp
            </a>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Tim kami siap membantu kebutuhan transportasi Anda. Konfirmasi
            durasi, fasilitas, area penggunaan, dan ketentuan pemesanan sebelum
            perjalanan.
          </p>
          <div className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
            <a
              href="https://wa.me/6282363389893"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-start gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone
                className="mt-0.5 size-4 shrink-0 text-accent-gold-foreground"
                aria-hidden="true"
              />
              0823-6338-9893
            </a>
            <a
              href="mailto:vickeycky@gmail.com"
              className="inline-flex items-start gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail
                className="mt-0.5 size-4 shrink-0 text-accent-gold-foreground"
                aria-hidden="true"
              />
              vickeycky@gmail.com
            </a>
            <a
              href="https://maps.google.com/?q=Jl.+Sempurna+Gg.+Mawar+No.12+Sambirejo+Timur+Deli+Serdang+Sumatera+Utara"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-start gap-2 text-muted-foreground transition-colors hover:text-primary"
            >
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-accent-gold-foreground"
                aria-hidden="true"
              />
              Deli Serdang, Sumatera Utara
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
