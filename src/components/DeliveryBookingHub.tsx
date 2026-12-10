import { MessageCircle, MapPin, ArrowUpRight, Bike, UtensilsCrossed } from 'lucide-react';
import { CAFE_CONFIG } from '../data/cafeData';

interface DeliveryBookingHubProps {
  onOpenCart: () => void;
  cartCount: number;
}

export function DeliveryBookingHub({
  onOpenCart,
  cartCount,
}: DeliveryBookingHubProps) {
  return (
    <section
      id="order-hub"
      aria-labelledby="hub-heading"
      className="border-y border-[#1E1611]/10 bg-[#EDE4D6]/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2
              id="hub-heading"
              className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#1E1611] sm:text-4xl"
            >
              Order Direct or Find Us Anywhere
            </h2>
            <p className="mt-2.5 text-base text-[#5E4E43]">
              Keep your Swiggy and Zomato links accessible for new discovery while nudging regulars toward 0% fee direct WhatsApp orders.
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-full border border-[#4A5D4E]/25 bg-[#4A5D4E]/10 px-3.5 py-1.5 text-xs font-semibold text-[#4A5D4E]">
            0% Aggregator Fee on Direct Orders
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Direct WhatsApp Order */}
          <button
            type="button"
            onClick={onOpenCart}
            className="card-lift btn-tactile group flex flex-col justify-between rounded-2xl border border-[#1E1611]/12 bg-[#1E1611] p-5 text-left text-[#F6F1E9] shadow-lg shadow-[#1E1611]/10 cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4A5D4E] text-[#F6F1E9]">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-[#C85A32] px-2.5 py-1 text-[11px] font-semibold text-[#F6F1E9]">
                0% Fee
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-xl font-semibold">
                Direct WhatsApp Order
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#EDE4D6]/80">
                {cartCount > 0
                  ? `${cartCount} items ready in your tray — send straight to kitchen.`
                  : 'Skip app markups. Order for table service or self-pickup.'}
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E58A68]">
              <span>{cartCount > 0 ? 'Open Order Tray' : 'Start Direct Order'}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </button>

          {/* 2. Order on Swiggy */}
          <a
            href={CAFE_CONFIG.swiggyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-lift btn-tactile group flex flex-col justify-between rounded-2xl border border-[#1E1611]/12 bg-[#F6F1E9] p-5 text-left text-[#1E1611]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FC8019] text-white">
                <Bike className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5E4E43]">
                Delivery Partner
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-xl font-semibold">
                Order on Swiggy
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5E4E43]">
                Connects directly to your cafe&apos;s Swiggy storefront for 30-min citywide dispatch.
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C85A32]">
              <span>Open Swiggy Menu</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </a>

          {/* 3. Order on Zomato */}
          <a
            href={CAFE_CONFIG.zomatoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-lift btn-tactile group flex flex-col justify-between rounded-2xl border border-[#1E1611]/12 bg-[#F6F1E9] p-5 text-left text-[#1E1611]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E23744] text-white">
                <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5E4E43]">
                Delivery &amp; Dining
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-xl font-semibold">
                Order on Zomato
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5E4E43]">
                Links guests straight to your Zomato delivery page, menu ratings, and table check-ins.
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C85A32]">
              <span>Open Zomato Page</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </a>

          {/* 4. Get Directions on Google Maps */}
          <a
            href={CAFE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="card-lift btn-tactile group flex flex-col justify-between rounded-2xl border border-[#1E1611]/12 bg-[#F6F1E9] p-5 text-left text-[#1E1611]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4A5D4E] text-[#F6F1E9]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5E4E43]">
                Walk-In Route
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-xl font-semibold">
                Get Directions
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#5E4E43]">
                {CAFE_CONFIG.neighborhood}, {CAFE_CONFIG.city} — launches turn-by-turn Google Maps.
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A5D4E]">
              <span>Open Google Maps</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
