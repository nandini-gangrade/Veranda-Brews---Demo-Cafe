import { useEffect, useState } from 'react';
import { X, CheckCircle2, MessageCircle, Palette, Mail } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/cafeData';
import {
  buildCustomizationEmailUrl,
  buildCustomizationWhatsAppUrl,
} from '../utils/whatsapp';

interface CustomizeModalProps {
  open: boolean;
  onClose: () => void;
}

const FEATURE_OPTIONS = [
  'Direct WhatsApp Menu & Cart',
  'Table Reservations',
  'Custom Brand Colors & Logo',
  'Swiggy / Zomato / Maps Hub',
];

export function CustomizeModal({ open, onClose }: CustomizeModalProps) {
  const [cafeName, setCafeName] = useState('');
  const [city, setCity] = useState('');
  const [ownerContact, setOwnerContact] = useState('');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([
    'Direct WhatsApp Menu & Cart',
    'Custom Brand Colors & Logo',
  ]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const toggleGoal = (goal: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const briefPayload = {
    cafeName: cafeName || 'My Local Cafe',
    city: city || 'Bengaluru',
    ownerContact: ownerContact || 'Not provided',
    goals: selectedGoals.join(', '),
  };

  const whatsappUrl = buildCustomizationWhatsAppUrl(briefPayload);
  const emailUrl = buildCustomizationEmailUrl(briefPayload);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1611]/70 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#1E1611]/12 bg-[#F6F1E9] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close customization modal"
          className="btn-tactile absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#1E1611]/70 hover:bg-[#EDE4D6] hover:text-[#1E1611] cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {!submitted ? (
          <>
            <div className="mb-4 flex items-center gap-2.5 text-[#C85A32]">
              <Palette className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                White-Label Prototype
              </span>
            </div>

            <h2
              id="customize-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#1E1611] sm:text-3xl"
            >
              Customize This Showcase for Your Cafe
            </h2>
            <p className="mt-2 text-sm text-[#5E4E43]">
              Swap in your cafe&apos;s logo, menu items, INR pricing, photography, and WhatsApp order number. Launch-ready in days.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="custom-cafe-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1E1611]/80"
                >
                  Cafe / Bakery Name
                </label>
                <input
                  id="custom-cafe-name"
                  type="text"
                  required
                  value={cafeName}
                  onChange={(e) => setCafeName(e.target.value)}
                  placeholder="e.g., Copper Kettle Roasters"
                  className="mt-1.5 w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-4 py-3 text-sm text-[#1E1611] placeholder:text-[#5E4E43]/60 focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="custom-city"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1E1611]/80"
                  >
                    Neighborhood &amp; City
                  </label>
                  <input
                    id="custom-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Bandra West, Mumbai"
                    className="mt-1.5 w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-4 py-3 text-sm text-[#1E1611] placeholder:text-[#5E4E43]/60 focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-contact"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#1E1611]/80"
                  >
                    Your WhatsApp / Phone
                  </label>
                  <input
                    id="custom-contact"
                    type="tel"
                    required
                    value={ownerContact}
                    onChange={(e) => setOwnerContact(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-4 py-3 text-sm text-[#1E1611] placeholder:text-[#5E4E43]/60 focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#1E1611]/80">
                  Features to Include
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {FEATURE_OPTIONS.map((goal) => {
                    const active = selectedGoals.includes(goal);
                    return (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => toggleGoal(goal)}
                        className={`btn-tactile min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                          active
                            ? 'border-[#1E1611] bg-[#1E1611] text-[#F6F1E9]'
                            : 'border-[#1E1611]/15 bg-[#EDE4D6] text-[#1E1611] hover:border-[#1E1611]/35'
                        }`}
                      >
                        {goal}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#4A5D4E] px-5 py-3 text-sm font-semibold text-[#F6F1E9] hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Brief on WhatsApp</span>
                </a>
                <a
                  href={emailUrl}
                  className="btn-tactile inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#1E1611]/20 bg-[#EDE4D6] px-5 py-3 text-sm font-semibold text-[#1E1611] hover:bg-[#E2D5C1]"
                >
                  <Mail className="h-4 w-4 text-[#C85A32]" aria-hidden="true" />
                  <span>Email via Gmail</span>
                </a>
              </div>

              <button
                type="submit"
                className="btn-tactile inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#C85A32] px-5 py-2.5 text-sm font-semibold text-[#F6F1E9] hover:bg-[#A84622] cursor-pointer"
              >
                Preview Saved Brief
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1E1611]/10 pt-4 text-xs text-[#5E4E43]">
              <span>
                Direct WhatsApp:{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums font-semibold text-[#1E1611] hover:underline"
                >
                  {AGENCY_CONTACT.displayPhone}
                </a>
              </span>
              <span>
                Gmail:{' '}
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="font-semibold text-[#1E1611] hover:underline"
                >
                  {AGENCY_CONTACT.email}
                </a>
              </span>
            </div>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4A5D4E]/15 text-[#4A5D4E]">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="font-display mt-4 text-2xl font-semibold text-[#1E1611]">
              Customization Brief Ready
            </h3>
            <p className="mt-2 text-sm text-[#5E4E43]">
              We&apos;ve prepared the custom website brief for{' '}
              <span className="font-semibold text-[#1E1611]">{cafeName}</span> ({city}). Send it directly via WhatsApp or Gmail below.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-tactile inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#4A5D4E] px-5 py-3 text-sm font-semibold text-[#F6F1E9] hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp ({AGENCY_CONTACT.displayPhone})</span>
              </a>
              <a
                href={emailUrl}
                className="btn-tactile inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#C85A32] px-5 py-3 text-sm font-semibold text-[#F6F1E9] hover:bg-[#A84622]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send via Gmail ({AGENCY_CONTACT.email})</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="btn-tactile min-h-[44px] w-full rounded-full border border-[#1E1611]/20 px-5 py-2.5 text-sm font-semibold text-[#1E1611] hover:bg-[#EDE4D6] cursor-pointer"
              >
                Back to Demo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
