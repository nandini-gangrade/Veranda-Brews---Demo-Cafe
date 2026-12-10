import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Coffee, Flame, Leaf } from 'lucide-react';
import { SIGNATURE_SHOWCASE_HIGHLIGHTS } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PinnedShowcaseProps {
  onAddFeatured: () => void;
}

const EXTRA_CRAFT_NOTES = [
  {
    step: '04',
    title: 'Cultured Normandy-Style Lamination',
    detail:
      'Croissants and morning knots proofed for 48 hours and baked in small waves from 7:00 AM.',
  },
];

export function PinnedShowcase({ onAddFeatured }: PinnedShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (
            !isDesktop ||
            reduceMotion ||
            !pinTargetRef.current ||
            !rightColRef.current
          ) {
            return;
          }

          // Pin the floating card beside the scrolling story column (zero dead empty spacer)
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinTargetRef.current,
              start: 'top 14%',
              endTrigger: rightColRef.current,
              end: 'bottom 84%',
              scrub: 0.7,
              pin: true,
              pinSpacing: false,
            },
          });

          tl.fromTo(
            '.showcase-card',
            { y: 12, rotation: -3.5, scale: 0.97 },
            { y: -12, rotation: 3.5, scale: 1.02, ease: 'none', duration: 1 }
          )
            .fromTo(
              '.showcase-badge-left',
              { x: -12, y: 8 },
              { x: 6, y: -12, ease: 'none', duration: 1 },
              0
            )
            .fromTo(
              '.showcase-badge-right',
              { x: 10, y: -6 },
              { x: -8, y: 12, ease: 'none', duration: 1 },
              0
            );
        }
      );
    },
    { scope: sectionRef }
  );

  const allHighlights = [...SIGNATURE_SHOWCASE_HIGHLIGHTS, ...EXTRA_CRAFT_NOTES];

  return (
    <section
      ref={sectionRef}
      id="signature-craft"
      aria-labelledby="signature-craft-heading"
      className="bg-[#EDE4D6] py-20 text-[#1E1611] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Agrumea-inspired pinned floating & rotating card */}
          <div className="lg:col-span-6">
            <div
              ref={pinTargetRef}
              className="relative flex items-center justify-center py-4"
            >
              {/* Warm architectural circle backdrop */}
              <div
                aria-hidden="true"
                className="absolute h-[300px] w-[300px] rounded-full bg-[#C85A32]/12 sm:h-[400px] sm:w-[400px]"
              />

              {/* Floating tasting note chips */}
              <div className="showcase-badge-left absolute -left-1 top-6 z-20 hidden rounded-full border border-[#1E1611]/12 bg-[#F6F1E9] px-4 py-2 text-xs font-semibold text-[#1E1611] shadow-md sm:inline-flex sm:items-center sm:gap-2">
                <Leaf className="h-3.5 w-3.5 text-[#4A5D4E]" aria-hidden="true" />
                <span>1,350m Chikmagalur Washed</span>
              </div>

              <div className="showcase-badge-right absolute -right-1 bottom-10 z-20 hidden rounded-full border border-[#1E1611]/12 bg-[#1E1611] px-4 py-2 text-xs font-semibold text-[#F6F1E9] shadow-md sm:inline-flex sm:items-center sm:gap-2">
                <Flame className="h-3.5 w-3.5 text-[#E58A68]" aria-hidden="true" />
                <span>93°C Pour • Roasted Fig &amp; Cacao</span>
              </div>

              {/* Floating Pour-Over Card */}
              <article className="showcase-card relative z-10 w-full max-w-[390px] overflow-hidden rounded-2xl border border-[#1E1611]/12 bg-[#F6F1E9] p-4 shadow-2xl shadow-[#1E1611]/12 will-change-transform">
                <div className="aspect-[4/4.2] overflow-hidden rounded-xl bg-[#1E1611]">
                  <img
                    src="/images/photo-m61713103.jpg"
                    alt="Chikmagalur Estate V60 pour-over dripping into a glass server on a scale"
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                  />
                </div>

                <div className="mt-4 flex items-start justify-between gap-4 px-1 pb-1">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C85A32]">
                      Signature Pour-Over
                    </p>
                    <h3 className="font-display mt-1 text-xl font-semibold text-[#1E1611]">
                      Ratnagiri Estate V60
                    </h3>
                    <p className="mt-1 text-xs text-[#5E4E43]">
                      Roasted Fig • Dark Cacao • Bergamot Finish
                    </p>
                  </div>
                  <span className="tabular-nums shrink-0 rounded-full bg-[#EDE4D6] px-3 py-1 text-sm font-bold text-[#1E1611]">
                    ₹280
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onAddFeatured}
                  className="btn-tactile mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E1611] px-4 py-2.5 text-sm font-semibold text-[#F6F1E9] hover:bg-[#33271F] cursor-pointer"
                >
                  <Coffee className="h-4 w-4 text-[#E58A68]" aria-hidden="true" />
                  <span>Add Signature Brew to Order</span>
                </button>
              </article>
            </div>
          </div>

          {/* Right: Editorial Roast Notes & Highlights */}
          <div ref={rightColRef} className="space-y-8 lg:col-span-6 lg:py-6">
            <div>
              <h2
                id="signature-craft-heading"
                className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#1E1611] sm:text-5xl"
              >
                Small-batch estate roasts, poured slow &amp; ordered direct.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5E4E43] sm:text-lg">
                Designed to showcase your cafe&apos;s flagship drink or seasonal bake with tactile scroll motion—turning casual visitors into direct table bookings and zero-commission orders.
              </p>
            </div>

            <div className="divide-y divide-[#1E1611]/12 border-y border-[#1E1611]/12">
              {allHighlights.map((item) => (
                <div
                  key={item.step}
                  className="showcase-step flex items-start gap-5 py-6"
                >
                  <span className="tabular-nums font-display text-xl font-semibold text-[#C85A32]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#1E1611] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E4E43]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
