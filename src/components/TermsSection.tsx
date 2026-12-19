import { Check, Info, X } from "lucide-react";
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
          <h3 id="kontak" className="scroll-mt-24 font-semibold text-primary">
            Informasi Pemesanan &amp; Kontak
          </h3>
          <p className="mt-3 text-sm text-muted-foreground">
            Hubungi admin untuk mengonfirmasi durasi, fasilitas, area
            penggunaan, dan ketentuan pemesanan.
          </p>
          <div className="mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:gap-6">
            <a
              href="https://wa.me/6282363389893"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              WhatsApp: 0823-6338-9893
            </a>
          </div>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <a
              href="mailto:vickeycky@gmail.com"
              className="text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
            >
              vickeycky@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
