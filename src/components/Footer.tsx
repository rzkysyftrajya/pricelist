import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-night text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:py-12">
        <div className="flex flex-col gap-7 border-b border-foreground/15 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-accent-gold">
              VICKY RENTCAR NUSANTARA
            </p>
            <div className="mt-3 flex items-center gap-3">
              <img
                src="/logoVRN.png"
                alt=""
                width={48}
                height={48}
                className="size-11 rounded-xl bg-white p-0.5 object-contain"
              />
              <p className="font-display text-xl font-semibold">
                Teman perjalanan Anda.
              </p>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-foreground/65">
              Profil perusahaan, pilihan armada, dan daftar harga rental
              kendaraan berdasarkan kota tujuan.
            </p>
          </div>
          <a
            href="#top"
            className="w-fit rounded-full border border-foreground/20 px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Kembali ke atas ↑
          </a>
        </div>
        <div className="flex flex-col gap-2 pt-5 text-xs text-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} PT. Vicky Rental Nusantara</p>
          <a
            href="https://wa.me/6282363389893"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-1 transition-colors hover:text-accent-gold"
          >
            Hubungi perusahaan
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
