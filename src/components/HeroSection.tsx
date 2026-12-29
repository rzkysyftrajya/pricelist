import { ArrowDown, MapPin, MoveRight } from "lucide-react";
import SplitText from "@/components/SplitText";
import Magnet from "@/components/Magnet";
import ClickSpark from "@/components/ClickSpark";
import ProfileCard from "@/components/ProfileCard";

export function HeroSection() {
  return (
    <section
      id="top"
      className="hero-surface brand-pattern-surface relative isolate overflow-hidden text-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-32 size-[34rem] rounded-full border border-foreground/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-8 size-[24rem] rounded-full border border-accent-gold/15"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 pb-16 pt-14 sm:pb-20 sm:pt-20 lg:min-h-[590px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="hero-copy relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/5 px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-accent-gold sm:text-xs">
            <MapPin className="size-3.5" aria-hidden="true" />
            COMPANY PROFILE · RENTAL &amp; TRANSPORT
          </p>
          <h1
            className="cinematic-heading mt-7 max-w-2xl"
            aria-label="Vicky Rentcar Nusantara"
          >
            <SplitText
              text="PT.VICKY"
              tag="span"
              splitType="chars"
              effect="skew"
              trigger="load"
              delay={35}
              duration={1}
              staggerFrom="edges"
              mask
              textAlign="left"
              hoverEffect="lift"
              className="cinematic-heading-primary"
              color="oklch(0.955 0.01 86)"
              accentColor="oklch(0.82 0.14 82)"
            />
            <SplitText
              text="RENTCAR NUSANTARA"
              tag="span"
              splitType="chars"
              effect="blur"
              trigger="load"
              delay={28}
              duration={1.15}
              staggerFrom="center"
              mask
              textAlign="left"
              hoverEffect="lift"
              className="cinematic-heading-accent"
              color="oklch(0.82 0.14 82)"
            />
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-foreground/70 sm:text-base sm:leading-8">
            PT. Vicky Rental Nusantara menghadirkan solusi rental kendaraan dan
            transportasi darat untuk perjalanan keluarga, wisata, bisnis, hingga
            kebutuhan perusahaan.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ClickSpark
              sparkColor={["#D6A94B", "#FFF4D6"]}
              sparkCount={7}
              sparkSize={8}
              sparkRadius={30}
              sparkWidth={2}
              duration={420}
              shape="star"
              glow={0.35}
              className="hero-cta-spark"
              style={{
                display: "inline-block",
                width: "fit-content",
                height: "auto",
              }}
            >
              <Magnet
                wrapperClassName="w-fit"
                padding={56}
                magnetStrength={4}
                maxOffset={10}
                tilt={3}
                scale={1.035}
              >
                <a
                  href="#tentang"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-gold px-5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-night"
                >
                  Kenali perusahaan
                  <MoveRight className="size-4" aria-hidden="true" />
                </a>
              </Magnet>
            </ClickSpark>
            <Magnet
              wrapperClassName="w-fit"
              padding={56}
              magnetStrength={5}
              maxOffset={7}
              tilt={1}
              scale={1.02}
            >
              <a
                href="#harga"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/20 px-5 text-sm font-semibold text-foreground/85 transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Lihat price list
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </Magnet>
          </div>
          <div className="mt-10 flex items-center gap-3 text-xs text-foreground/65 sm:text-sm">
            <span className="h-px w-9 bg-accent-gold" />
            Sejak 2020 · Berbasis di Medan · Melayani perjalanan antarkota
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-[500px] lg:ml-auto">
          <ProfileCard
            className="hero-profile-card"
            avatarUrl="/owner-vicky-rentcar-nusantara.png"
            iconUrl="/logoVRN.png"
            name="Vicky"
            title="Pendiri & Pemilik · PT. Vicky Rental Nusantara"
            showUserInfo={false}
            theme="dark"
            radius={24}
            holo={0.75}
            glare={0.55}
            tiltStrength={9}
            parallax={8}
            intro
          />
          <a
            href="#tentang"
            aria-label="Lanjut ke profil perusahaan"
            className="absolute -bottom-5 right-7 grid size-11 place-items-center rounded-full bg-accent-gold text-primary shadow-lg transition-transform hover:translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-brand-night"
          >
            <ArrowDown className="size-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
