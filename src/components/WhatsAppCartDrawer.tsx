import { useEffect, useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Copy,
  Check,
  ShoppingBag,
  Utensils,
  Package,
} from 'lucide-react';
import {
  CartLine,
  buildWhatsAppOrderUrl,
  formatInr,
} from '../utils/whatsapp';

interface WhatsAppCartDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpen: () => void;
  lines: CartLine[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onClearCart: () => void;
}

export function WhatsAppCartDrawer({
  open,
  onClose,
  onOpen,
  lines,
  onUpdateQty,
  onClearCart,
}: WhatsAppCartDrawerProps) {
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [tableNumber, setTableNumber] = useState('04');
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const totalItems = lines.reduce((sum, l) => sum + l.quantity, 0);
  const subtotal = lines.reduce(
    (sum, l) => sum + l.item.priceInr * l.quantity,
    0
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const { url: whatsappUrl, message } = buildWhatsAppOrderUrl({
    lines,
    orderType,
    tableNumber,
    customerName,
    notes,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <>
      {/* Floating Sticky Bottom Order Bar when cart has items & drawer is closed */}
      {totalItems > 0 && !open && (
        <div className="fixed inset-x-0 bottom-4 z-40 mx-auto flex max-w-xl justify-center px-4">
          <button
            type="button"
            onClick={onOpen}
            className="btn-tactile flex min-h-[54px] w-full items-center justify-between gap-4 rounded-full border border-[#F6F1E9]/15 bg-[#1E1611] px-5 py-3 text-[#F6F1E9] shadow-2xl shadow-[#1E1611]/35 hover:bg-[#2A1F18] cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C85A32] text-xs font-bold tabular-nums text-[#F6F1E9]">
                {totalItems}
              </span>
              <div className="text-left">
                <p className="text-sm font-semibold leading-tight">
                  Direct WhatsApp Order
                </p>
                <p className="text-xs text-[#EDE4D6]/75">
                  0% platform markup • Ready in 12 mins
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="tabular-nums text-sm font-bold text-[#F6F1E9]">
                {formatInr(subtotal)}
              </span>
              <span className="rounded-full bg-[#F6F1E9] px-3 py-1 text-xs font-semibold text-[#1E1611]">
                Checkout
              </span>
            </div>
          </button>
        </div>
      )}

      {/* Slide-Over Drawer */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1E1611]/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <aside className="drawer-panel flex h-full w-full max-w-md flex-col bg-[#F6F1E9] text-[#1E1611] shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#1E1611]/12 px-5 py-4 sm:px-6">
              <div>
                <h2
                  id="cart-drawer-title"
                  className="font-display text-2xl font-semibold text-[#1E1611]"
                >
                  Your Direct Order
                </h2>
                <p className="text-xs text-[#5E4E43]">
                  Sends straight to Veranda Brews&apos; WhatsApp kitchen desk
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order drawer"
                className="btn-tactile inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1E1611]/70 hover:bg-[#EDE4D6] hover:text-[#1E1611] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EDE4D6] text-[#C85A32]">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-4 text-xl font-semibold text-[#1E1611]">
                    Your order tray is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#5E4E43]">
                    Add espresso, ceremonial matcha, or warm sourdough bakes from the menu to test the live WhatsApp checkout flow.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="btn-tactile mt-6 inline-flex min-h-[44px] items-center rounded-full bg-[#1E1611] px-5 py-2.5 text-sm font-semibold text-[#F6F1E9]"
                  >
                    Browse Menu
                  </a>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Order Mode Toggle */}
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#5E4E43]">
                      Order Mode
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2 rounded-xl bg-[#EDE4D6] p-1">
                      <button
                        type="button"
                        onClick={() => setOrderType('dine-in')}
                        className={`btn-tactile flex min-h-[42px] items-center justify-center gap-2 rounded-lg text-sm font-semibold cursor-pointer ${
                          orderType === 'dine-in'
                            ? 'bg-[#1E1611] text-[#F6F1E9] shadow-sm'
                            : 'text-[#1E1611]/80 hover:text-[#1E1611]'
                        }`}
                      >
                        <Utensils className="h-4 w-4" aria-hidden="true" />
                        <span>Dine-In</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setOrderType('takeaway')}
                        className={`btn-tactile flex min-h-[42px] items-center justify-center gap-2 rounded-lg text-sm font-semibold cursor-pointer ${
                          orderType === 'takeaway'
                            ? 'bg-[#1E1611] text-[#F6F1E9] shadow-sm'
                            : 'text-[#1E1611]/80 hover:text-[#1E1611]'
                        }`}
                      >
                        <Package className="h-4 w-4" aria-hidden="true" />
                        <span>Takeaway</span>
                      </button>
                    </div>
                  </div>

                  {/* Guest & Table Details */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className={orderType === 'takeaway' ? 'sm:col-span-2' : ''}>
                      <label
                        htmlFor="cart-guest-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#5E4E43]"
                      >
                        Your Name
                      </label>
                      <input
                        id="cart-guest-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g., Ananya"
                        className="mt-1.5 w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-3.5 py-2.5 text-sm text-[#1E1611] placeholder:text-[#5E4E43]/60 focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                      />
                    </div>

                    {orderType === 'dine-in' && (
                      <div>
                        <label
                          htmlFor="cart-table-no"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#5E4E43]"
                        >
                          Table Number
                        </label>
                        <input
                          id="cart-table-no"
                          type="text"
                          value={tableNumber}
                          onChange={(e) => setTableNumber(e.target.value)}
                          placeholder="e.g., 04 or Patio-2"
                          className="mt-1.5 w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-3.5 py-2.5 text-sm text-[#1E1611] placeholder:text-[#5E4E43]/60 focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {/* Itemized List */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#5E4E43]">
                        Selected Items ({totalItems})
                      </span>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#C85A32] hover:underline cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Clear tray</span>
                      </button>
                    </div>

                    <ul className="mt-2.5 divide-y divide-[#1E1611]/10 rounded-2xl border border-[#1E1611]/10 bg-[#EDE4D6]/55 px-4">
                      {lines.map(({ item, quantity }) => (
                        <li
                          key={item.id}
                          className="flex items-center justify-between gap-3 py-3.5"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#1E1611]">
                              {item.name}
                            </p>
                            <p className="tabular-nums text-xs text-[#5E4E43]">
                              {formatInr(item.priceInr)} each
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="flex items-center rounded-lg border border-[#1E1611]/15 bg-[#F6F1E9]">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label={`Decrease ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-[#1E1611] hover:bg-[#EDE4D6] cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="tabular-nums w-6 text-center text-xs font-bold">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label={`Increase ${item.name}`}
                                className="inline-flex h-8 w-8 items-center justify-center text-[#1E1611] hover:bg-[#EDE4D6] cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="tabular-nums w-14 text-right text-sm font-semibold text-[#1E1611]">
                              {formatInr(item.priceInr * quantity)}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Kitchen Notes */}
                  <div>
                    <label
                      htmlFor="cart-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5E4E43]"
                    >
                      Barista / Kitchen Notes (Optional)
                    </label>
                    <input
                      id="cart-notes"
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., Oat milk, less ice, serve croissant warm"
                      className="mt-1.5 w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-3.5 py-2.5 text-sm text-[#1E1611] placeholder:text-[#5E4E43]/60 focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                    />
                  </div>

                  {/* Live Formatted WhatsApp Preview */}
                  <div className="rounded-xl border border-[#1E1611]/10 bg-[#EDE4D6]/40 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5E4E43]">
                        WhatsApp Message Preview
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#C85A32] hover:underline cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Text</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#5E4E43]">
                      {message}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Checkout Footer */}
            {lines.length > 0 && (
              <div className="border-t border-[#1E1611]/12 bg-[#EDE4D6]/75 px-5 py-4 sm:px-6">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-[#5E4E43]">
                    Total ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                  </span>
                  <span className="tabular-nums font-display text-2xl font-bold text-[#1E1611]">
                    {formatInr(subtotal)}
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#4A5D4E] px-6 py-3 text-sm font-semibold text-[#F6F1E9] shadow-lg hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Order on WhatsApp</span>
                </a>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
