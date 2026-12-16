export function Footer() {
  return (
    <footer className="bg-brand-night text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-9 sm:py-10">
        <div className="flex flex-col gap-6 border-b border-foreground/15 pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.22em] text-accent-gold">KATALOG RESMI</p>
            <div className="mt-2 flex items-center gap-3">
              <img src="/logoVRN.png" alt="Logo VRN" width={48} height={48} className="size-12 rounded-lg bg-white p-1 object-contain" />
              <p className="font-display text-xl font-semibold">PT. Vicky Rentcar Nusantara</p>
            </div>
            <p className="mt-1 text-sm text-foreground/70">Katalog harga layanan transportasi dan rental kendaraan.</p>
          </div>
          <a href="#top" className="w-fit rounded-full border border-foreground/20 px-4 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Kembali ke atas ↑</a>
        </div>
        <p className="pt-5 text-xs text-foreground/60">© {new Date().getFullYear()} PT. Vicky Rentcar Nusantara</p>
      </div>
    </footer>
  );
}
