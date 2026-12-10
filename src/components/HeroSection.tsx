import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ShoppingBag, Calendar, ArrowDownRight, MapPin } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeData';

interface HeroSectionProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReserve: () => void;
}

export function HeroSection({
  cartCount,
  onOpenCart,
  onOpenReserve,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
        tl.from('.hero-word', {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          clearProps: 'transform,opacity',
        })
          .from(
            '.hero-meta',
            {
              y: 16,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
              clearProps: 'transform,opacity',
            },
            '-=0.5'
          );
      });
    },
    { scope: heroRef }
  );

  return (
    <header
      ref={heroRef}
      id="top"
      className="relative isolate flex min-h-[90svh] flex-col justify-between overflow-hidden bg-[#1E1611] text-[#F6F1E9]"
    >
      {/* Full-bleed architectural veranda photograph */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/veranda-interior.jpg"
          alt="Sunlit veranda interior of Veranda Brews featuring limewash walls, terracotta tiles, and oak espresso bar"
          className="h-full w-full object-cover object-center"
          fetchPriority="high"
          decoding="async"
        />
        {/* Warm espresso vignette preserving bright interior center while guaranteeing crisp legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1E1611]/78 via-[#1E1611]/35 to-[#1E1611]/90"
        />
      </div>

      {/* Top Casa Momo–inspired split header */}
      <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-5 px-5 pt-6 sm:px-8 sm:pt-8 lg:flex-row lg:items-start">
        <div className="space-y-3">
          <div className="hero-meta inline-flex items-center gap-2 rounded-full border border-[#F6F1E9]/25 bg-[#4A5D4E]/95 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#F6F1E9] shadow-sm backdrop-blur-[2px]">
            <span
              className="h-2 w-2 rounded-full bg-[#B9E2BF]"
              aria-hidden="true"
            />
            <span>{CAFE_CONFIG.hoursSummary}</span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-3 lg:block">
            <h1 className="hero-word font-display text-[clamp(3.15rem,9vw,7.75rem)] font-semibold leading-[0.88] tracking-[-0.03em] text-[#F6F1E9]">
              Veranda
            </h1>
            <span
              aria-hidden="true"
              className="hero-word font-display text-[clamp(3.15rem,9vw,7.75rem)] font-semibold leading-[0.88] tracking-[-0.03em] text-[#F6F1E9] lg:hidden"
            >
              Brews
            </span>
          </div>
        </div>

        {/* Minimal Navigation Bar */}
        <nav
          aria-label="Primary sections"
          className="hero-meta flex flex-wrap items-center gap-2 sm:gap-3 lg:pt-2"
        >
          <a
            href="#signature-craft"
            className="link-editorial px-2.5 py-2 text-sm font-medium text-[#F6F1E9]/90 hover:text-[#F6F1E9]"
          >
            Signature Roast
          </a>
          <a
            href="#menu"
            className="link-editorial px-2.5 py-2 text-sm font-medium text-[#F6F1E9]/90 hover:text-[#F6F1E9]"
          >
            Menu
          </a>
          <a
            href="#reserve"
            className="link-editorial px-2.5 py-2 text-sm font-medium text-[#F6F1E9]/90 hover:text-[#F6F1E9]"
          >
            Reserve
          </a>
          <a
            href="#story"
            className="link-editorial px-2.5 py-2 text-sm font-medium text-[#F6F1E9]/90 hover:text-[#F6F1E9]"
          >
            Atmosphere
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="btn-tactile ml-1 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F6F1E9]/25 bg-[#F6F1E9]/12 px-4 py-2 text-sm font-semibold text-[#F6F1E9] backdrop-blur-xs hover:bg-[#F6F1E9] hover:text-[#1E1611] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">
              Order {cartCount > 0 ? `(${cartCount})` : ''}
            </span>
          </button>
        </nav>
      </div>

      {/* Bottom Split: Action Copy Left + Display Counterweight Right */}
      <div className="mx-auto flex w-full max-w-7xl flex-col-reverse items-start justify-between gap-8 px-5 pb-8 pt-16 sm:px-8 sm:pb-12 lg:flex-row lg:items-end">
        <div className="hero-meta max-w-xl space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#EDE4D6]/90">
            <MapPin className="h-3.5 w-3.5 text-[#E58A68]" aria-hidden="true" />
            <span>
              {CAFE_CONFIG.neighborhood}, {CAFE_CONFIG.city} • Sample Cafe Prototype
            </span>
          </div>

          <p className="text-lg font-normal leading-relaxed text-[#F6F1E9]/95 sm:text-xl">
            Specialty Chikmagalur pour-overs, 48-hour cultured butter croissants, and all-day sourdough brunch—crafted as a customizable interactive demo for independent cafes.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenReserve}
              className="btn-tactile inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#C85A32] px-6 py-3 text-sm font-semibold text-[#F6F1E9] shadow-lg shadow-[#1E1611]/30 hover:bg-[#D6683F] cursor-pointer"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Reserve a Table</span>
            </button>

            <a
              href="#menu"
              className="btn-tactile inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F6F1E9] px-6 py-3 text-sm font-semibold text-[#1E1611] shadow-lg shadow-[#1E1611]/25 hover:bg-[#EDE4D6]"
            >
              <span>Order Direct (0% Fee)</span>
              <ArrowDownRight className="h-4 w-4 text-[#C85A32]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-word hidden flex-col items-start lg:flex lg:items-end">
          <span className="mb-1 inline-flex items-center rounded-full border border-[#F6F1E9]/25 bg-[#1E1611]/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EDE4D6]">
            {CAFE_CONFIG.demoTagline}
          </span>
          <p
            aria-hidden="true"
            className="font-display text-[clamp(3.35rem,9vw,7.75rem)] font-semibold leading-[0.86] tracking-[-0.03em] text-[#F6F1E9]"
          >
            Brews
          </p>
        </div>
      </div>
    </header>
  );
}
