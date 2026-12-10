import { useState } from 'react';
import { Plus, Minus, ShoppingBag } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  MenuItem,
} from '../data/cafeData';
import { formatInr } from '../utils/whatsapp';

interface MenuSectionProps {
  cart: Record<string, number>;
  onAddItem: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onOpenCart: () => void;
  cartCount: number;
  cartTotal: number;
}

export function MenuSection({
  cart,
  onAddItem,
  onUpdateQty,
  onOpenCart,
  cartCount,
  cartTotal,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>('signature-coffees');

  const visibleItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#1E1611]/12 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <h2
            id="menu-heading"
            className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#1E1611] sm:text-5xl"
          >
            Seasonal Menu &amp; Direct Order
          </h2>
          <p className="mt-3 text-base text-[#5E4E43] sm:text-lg">
            Tap items below to build your table or takeaway order—formatted straight for WhatsApp with zero third-party fees.
          </p>
        </div>

        {cartCount > 0 && (
          <button
            type="button"
            onClick={onOpenCart}
            className="btn-tactile inline-flex min-h-[46px] shrink-0 items-center gap-2.5 rounded-full bg-[#1E1611] px-5 py-2.5 text-sm font-semibold text-[#F6F1E9] hover:bg-[#33271F] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#E58A68]" aria-hidden="true" />
            <span className="tabular-nums">
              View Order ({cartCount}) • {formatInr(cartTotal)}
            </span>
          </button>
        )}
      </div>

      {/* Category Filter Tabs with crisp Emil Kowalski tactile transitions */}
      <div
        role="tablist"
        aria-label="Menu categories"
        className="mt-8 flex gap-2 overflow-x-auto pb-2"
      >
        {MENU_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(cat.id)}
              className={`btn-tactile relative inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold cursor-pointer ${
                isActive
                  ? 'border-[#1E1611] bg-[#1E1611] text-[#F6F1E9] shadow-sm'
                  : 'border-[#1E1611]/15 bg-[#EDE4D6]/70 text-[#1E1611] hover:border-[#1E1611]/35 hover:bg-[#EDE4D6]'
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`tabular-nums rounded-full px-2 py-0.5 text-xs ${
                  isActive
                    ? 'bg-[#F6F1E9]/15 text-[#F6F1E9]'
                    : 'bg-[#1E1611]/8 text-[#5E4E43]'
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Menu Grid */}
      <div
        key={activeCategory}
        className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {visibleItems.map((item) => {
          const qty = cart[item.id] ?? 0;

          return (
            <article
              key={item.id}
              className="card-lift photo-zoom group flex flex-col overflow-hidden rounded-2xl border border-[#1E1611]/10 bg-[#EDE4D6]/65 sm:flex-row"
            >
              {/* Dish Thumbnail */}
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#1E1611]/10 sm:aspect-auto sm:w-44 md:w-48">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                />
                {item.badge && (
                  <span className="absolute left-3 top-3 rounded-full bg-[#1E1611]/88 px-2.5 py-1 text-[11px] font-semibold text-[#F6F1E9] backdrop-blur-[2px]">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Dish Content */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold leading-snug text-[#1E1611]">
                      {item.name}
                    </h3>
                    <span className="tabular-nums shrink-0 text-lg font-bold text-[#1E1611]">
                      {formatInr(item.priceInr)}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-[#5E4E43]">
                    {item.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-medium text-[#C85A32]">
                      {item.notes}
                    </span>
                    {item.dietary && (
                      <span className="rounded-full border border-[#4A5D4E]/30 bg-[#4A5D4E]/10 px-2.5 py-0.5 font-semibold text-[#4A5D4E]">
                        {item.dietary}
                      </span>
                    )}
                  </div>
                </div>

                {/* Add / Quantity Controls */}
                <div className="mt-5 flex items-center justify-between pt-2">
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddItem(item)}
                      className="btn-tactile inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#1E1611]/15 bg-[#F6F1E9] px-4 py-2 text-sm font-semibold text-[#1E1611] hover:border-[#C85A32] hover:bg-[#C85A32] hover:text-[#F6F1E9] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add to Order</span>
                    </button>
                  ) : (
                    <div className="flex w-full items-center justify-between rounded-xl bg-[#1E1611] px-2 py-1 text-[#F6F1E9]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Remove one ${item.name}`}
                        className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[#F6F1E9]/15 cursor-pointer"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>

                      <span className="tabular-nums text-sm font-semibold">
                        {qty} in order • {formatInr(qty * item.priceInr)}
                      </span>

                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Add one more ${item.name}`}
                        className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[#F6F1E9]/15 cursor-pointer"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
