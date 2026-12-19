import { useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import Magnet from "@/components/Magnet";

const navigation = [
  { href: "#tentang", label: "Tentang" },
  { href: "#layanan", label: "Layanan" },
  { href: "#armada", label: "Armada" },
  { href: "#harga", label: "Price List" },
  { href: "#ketentuan", label: "Informasi" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5">
        <a
          href="#top"
          className="group flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img
            src="/logoVRN.png"
            alt=""
            width={44}
            height={44}
            className="size-10 shrink-0 rounded-xl bg-white object-contain p-0.5 sm:size-11"
          />
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-semibold tracking-tight text-primary sm:text-base">
              VICKY RENTCAR
            </span>
            <span className="hidden text-[9px] font-medium tracking-[0.16em] text-muted-foreground sm:block">
              NUSANTARA
            </span>
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 text-sm font-medium text-muted-foreground lg:flex"
        >
          {navigation.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-3 py-2 transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {label}
            </a>
          ))}
        </nav>

        <Magnet
          wrapperClassName="hidden w-fit sm:inline-block"
          padding={48}
          magnetStrength={5}
          maxOffset={6}
          tilt={1}
          scale={1.02}
        >
          <a
            href="https://wa.me/6282363389893"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Hubungi kami
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </Magnet>

        <div className="relative lg:hidden">
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? "Tutup navigasi" : "Buka navigasi"}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="grid size-10 place-items-center rounded-full border border-border text-primary transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
          {isMenuOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Navigasi seluler"
              className="absolute right-0 top-12 z-40 grid w-52 gap-1 rounded-2xl border border-border bg-card p-2 shadow-xl"
            >
              {navigation.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary hover:text-primary"
                >
                  {label}
                </a>
              ))}
              <a
                href="https://wa.me/6282363389893"
                target="_blank"
                rel="noreferrer"
                className="mt-1 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
              >
                Hubungi via WhatsApp
              </a>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
