import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Star, Quote } from 'lucide-react';
import { GALLERY_SHOTS, SAMPLE_REVIEWS } from '../data/cafeData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StoryReviewsSectionProps {
  onOpenCustomize: () => void;
}

export function StoryReviewsSection({ onOpenCustomize }: StoryReviewsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isTabletUp: '(min-width: 768px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isTabletUp, reduceMotion } = context.conditions ?? {};
          if (!isTabletUp || reduceMotion) return;

          const items = gsap.utils.toArray<HTMLElement>('.parallax-tile');
          items.forEach((tile) => {
            const speed = Number(tile.dataset.speed ?? 0);
            gsap.to(tile, {
              y: speed,
              ease: 'none',
              scrollTrigger: {
                trigger: tile,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            });
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="story-heading"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28"
    >
      {/* Editorial Story + Parallax Gallery */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-5">
          <h2
            id="story-heading"
            className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#1E1611] sm:text-5xl"
          >
            Sunlit mornings, slow levain &amp; neighborhood craft.
          </h2>
          <p className="text-base leading-relaxed text-[#5E4E43] sm:text-lg">
            Veranda Brews pairs single-estate Indian coffees with long-fermented sourdough and unhurried veranda seating. Every morning starts at 5:30 AM with stone-hearth loaves and dialed-in espresso before the doors open at 8:00.
          </p>
          <p className="text-base leading-relaxed text-[#5E4E43]">
            This interactive prototype is built to capture the warmth of an independent hospitality space—giving local cafes a bespoke digital presence without looking like a cookie-cutter delivery template.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenCustomize}
              className="btn-tactile inline-flex min-h-[46px] items-center rounded-full border border-[#1E1611]/20 bg-[#EDE4D6] px-6 py-2.5 text-sm font-semibold text-[#1E1611] hover:border-[#1E1611] hover:bg-[#1E1611] hover:text-[#F6F1E9] cursor-pointer"
            >
              Adapt This Story to Your Cafe
            </button>
          </div>
        </div>

        {/* Asymmetric Parallax Gallery */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
          <div className="space-y-4 sm:space-y-6">
            {GALLERY_SHOTS.filter((_, i) => i % 2 === 0).map((shot) => (
              <div
                key={shot.id}
                data-speed={shot.speed}
                className={`parallax-tile photo-zoom overflow-hidden rounded-2xl border border-[#1E1611]/10 bg-[#EDE4D6] ${shot.aspect}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                />
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-6 sm:space-y-6 sm:pt-12">
            {GALLERY_SHOTS.filter((_, i) => i % 2 === 1).map((shot) => (
              <div
                key={shot.id}
                data-speed={shot.speed}
                className={`parallax-tile photo-zoom overflow-hidden rounded-2xl border border-[#1E1611]/10 bg-[#EDE4D6] ${shot.aspect}`}
              >
                <img
                  src={shot.src}
                  alt={shot.alt}
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sample Reviews Strip (Clearly labeled as Sample Demo Reviews) */}
      <div className="mt-20 border-t border-[#1E1611]/12 pt-16 lg:mt-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#1E1611] sm:text-3xl">
              Guest Impressions
            </h3>
            <p className="mt-1.5 text-sm text-[#5E4E43]">
              Sample demo reviews illustrating how real Google Maps &amp; regular guest stories appear on your live site.
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-[#1E1611]/15 bg-[#EDE4D6] px-3.5 py-1.5 text-xs font-semibold text-[#5E4E43]">
            Sample Demo Reviews
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#1E1611]/10 bg-[#EDE4D6]/65 p-6"
            >
              <div>
                <div className="flex items-center justify-between text-[#C85A32]">
                  <div className="flex items-center gap-0.5" aria-label="Sample 5 out of 5 rating">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#C85A32] text-[#C85A32]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="h-4 w-4 text-[#1E1611]/25" aria-hidden="true" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#1E1611]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#1E1611]/10 pt-4">
                <p className="text-sm font-semibold text-[#1E1611]">
                  {review.author}
                </p>
                <p className="mt-0.5 text-xs text-[#5E4E43]">
                  {review.visitContext}
                </p>
                <p className="mt-2 text-xs font-medium text-[#4A5D4E]">
                  Ordered: {review.favoriteOrder}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
