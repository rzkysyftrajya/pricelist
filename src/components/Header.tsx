import logo from "@/assets/vicky-rentcar-nusantara.png.asset.json";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className="group flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
          <img src={logo.url} alt="Logo PT. Vicky Rentcar Nusantara" width={44} height={44} className="size-11 shrink-0 rounded-xl border border-border/70 bg-card p-1 shadow-sm" />
          <span className="truncate font-display text-sm font-semibold tracking-tight text-primary sm:text-base">PT. Vicky Rentcar Nusantara</span>
        </a>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 text-sm font-medium text-muted-foreground sm:flex">
          <a href="#harga" className="rounded-full px-4 py-2 transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Price List</a>
          <a href="#ketentuan" className="rounded-full px-4 py-2 transition-colors hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">Ketentuan</a>
        </nav>
      </div>
    </header>
  );
}
