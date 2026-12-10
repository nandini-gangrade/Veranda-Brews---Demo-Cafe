import { useState } from 'react';
import { MapPin, Clock, Instagram, ArrowUpRight, Sparkles } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeData';

interface FooterSectionProps {
  onOpenCustomize: () => void;
}

export function FooterSection({ onOpenCustomize }: FooterSectionProps) {
  const [showLiveEmbed, setShowLiveEmbed] = useState(false);

  return (
    <footer className="border-t border-[#1E1611]/12 bg-[#EDE4D6] text-[#1E1611]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Embedded Google Maps Preview Card */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#1E1611]/12 bg-[#F6F1E9] shadow-sm">
              {showLiveEmbed ? (
                <div className="relative aspect-[16/10] w-full bg-[#EDE4D6]">
                  <iframe
                    title="Veranda Brews Location Map — Indiranagar, Bengaluru"
                    src="https://maps.google.com/maps?q=12th%20Main%20Road%20Indiranagar%20Bengaluru&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                /* Reliable, fast-loading architectural neighborhood map preview card */
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E7DEC9] p-5">
                  {/* Stylized crisp vector street geometry */}
                  <svg
                    viewBox="0 0 640 360"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full text-[#1E1611]/12"
                    fill="none"
                  >
                    <path d="M0 95 H640 M0 190 H640 M0 285 H640" stroke="currentColor" strokeWidth="14" />
                    <path d="M135 0 V360 M320 0 V360 M505 0 V360" stroke="currentColor" strokeWidth="14" />
                    <path d="M0 190 L640 110" stroke="#F6F1E9" strokeWidth="22" />
                    <path d="M320 0 V360" stroke="#F6F1E9" strokeWidth="20" />
                    <rect x="160" y="112" width="135" height="62" rx="8" fill="#4A5D4E" fillOpacity="0.16" />
                    <rect x="345" y="205" width="140" height="64" rx="8" fill="#C85A32" fillOpacity="0.14" />
                  </svg>

                  {/* Street Label Badges */}
                  <span className="relative z-10 inline-block rounded-md bg-[#F6F1E9]/90 px-2.5 py-1 text-[11px] font-semibold text-[#5E4E43] shadow-xs">
                    100 Feet Road • Indiranagar Metro (4 min walk)
                  </span>

                  {/* Cafe Pin */}
                  <div className="relative z-10 mt-10 flex flex-col items-center justify-center">
                    <div className="flex items-center gap-2 rounded-full border border-[#1E1611]/15 bg-[#1E1611] px-4 py-2 text-xs font-semibold text-[#F6F1E9] shadow-xl">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#C85A32]" />
                      <span>Veranda Brews • 12th Main</span>
                    </div>
                    <div className="mt-1 h-3 w-0.5 bg-[#1E1611]" />
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E1611]/10 px-5 py-4">
                <div>
                  <p className="text-sm font-semibold text-[#1E1611]">
                    {CAFE_CONFIG.fullAddress}
                  </p>
                  <p className="text-xs text-[#5E4E43]">
                    Valet bicycle &amp; two-wheeler bay available
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowLiveEmbed((prev) => !prev)}
                    className="btn-tactile min-h-[38px] rounded-full border border-[#1E1611]/15 bg-[#EDE4D6] px-3.5 py-1.5 text-xs font-semibold text-[#1E1611] hover:bg-[#E2D5C1] cursor-pointer"
                  >
                    {showLiveEmbed ? 'Preview Card' : 'Load Live Map'}
                  </button>
                  <a
                    href={CAFE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#4A5D4E] px-3.5 py-1.5 text-xs font-semibold text-[#F6F1E9] hover:opacity-95"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Google Maps</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Hours, Socials, Quick Links & Agency Pitch */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#5E4E43]">
                  <Clock className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
                  <span>Opening Hours</span>
                </h3>
                <dl className="mt-3 space-y-2.5 text-sm">
                  {CAFE_CONFIG.openHoursDetail.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between border-b border-[#1E1611]/10 pb-2"
                    >
                      <dt className="font-medium text-[#1E1611]">{row.days}</dt>
                      <dd className="tabular-nums text-[#5E4E43]">{row.time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#4A5D4E]">
                  <span className="h-2 w-2 rounded-full bg-[#4A5D4E]" aria-hidden="true" />
                  <span>Kitchen &amp; Espresso Bar Open Daily</span>
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5E4E43]">
                  Navigate &amp; Connect
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm font-medium">
                  <li>
                    <a
                      href="#signature-craft"
                      className="link-editorial text-[#1E1611]"
                    >
                      Signature Roast Craft
                    </a>
                  </li>
                  <li>
                    <a href="#menu" className="link-editorial text-[#1E1611]">
                      Digital Menu &amp; Direct Order
                    </a>
                  </li>
                  <li>
                    <a href="#reserve" className="link-editorial text-[#1E1611]">
                      Table Reservations
                    </a>
                  </li>
                  <li>
                    <a
                      href={CAFE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#C85A32] hover:underline"
                    >
                      <Instagram className="h-4 w-4" aria-hidden="true" />
                      <span>@verandabrews.demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Agency Pitch Card */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#1E1611]/12 bg-[#F6F1E9] p-5 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C85A32]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>White-Label Cafe Prototype</span>
                </p>
                <p className="text-sm font-semibold text-[#1E1611]">
                  Sample Demo Crafted for Local Cafes — Ready to Customize for Your Brand.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenCustomize}
                className="btn-tactile shrink-0 min-h-[44px] rounded-full bg-[#1E1611] px-5 py-2.5 text-xs font-semibold text-[#F6F1E9] hover:bg-[#33271F] cursor-pointer"
              >
                Customize Now
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Display Wordmark Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1E1611]/12 pt-8 text-xs text-[#5E4E43] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CAFE_CONFIG.brandName} ({CAFE_CONFIG.demoTagline}). All sample prices in INR.
          </p>
          <p>
            Photographs via Wikimedia Commons (CC0 / CC BY) &amp; bespoke studio renders.
          </p>
        </div>
      </div>
    </footer>
  );
}
