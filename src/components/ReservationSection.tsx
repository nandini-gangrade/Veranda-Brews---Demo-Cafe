import { useState } from 'react';
import {
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { SEATING_VIBES, TIME_SLOTS } from '../data/cafeData';
import { buildWhatsAppReservationUrl } from '../utils/whatsapp';

const GUEST_OPTIONS = ['2 Guests', '4 Guests', '6+ Guests'];

function getTodayIso(): string {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

export function ReservationSection() {
  const [date, setDate] = useState(getTodayIso);
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [guests, setGuests] = useState('2 Guests');
  const [vibe, setVibe] = useState(SEATING_VIBES[1].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setConfirmedCode(`VB-${randomNum}`);
  };

  const { url: whatsappReserveUrl } = buildWhatsAppReservationUrl({
    date,
    timeSlot,
    guests,
    vibe,
    name,
    phone,
    notes,
  });

  return (
    <section
      id="reserve"
      aria-labelledby="reserve-heading"
      className="bg-[#1E1611] py-20 text-[#F6F1E9] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Column */}
          <div className="space-y-6 lg:col-span-5">
            <h2
              id="reserve-heading"
              className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#F6F1E9] sm:text-5xl"
            >
              Reserve Your Corner
            </h2>
            <p className="text-base leading-relaxed text-[#EDE4D6]/85 sm:text-lg">
              Let guests book a table in under 20 seconds—picking their preferred seating vibe and receiving either an instant confirmation or a one-tap WhatsApp reservation thread.
            </p>

            <div className="overflow-hidden rounded-2xl border border-[#F6F1E9]/12">
              <img
                src="/images/photo-m189498721.jpg"
                alt="Fresh morning coffees carried on a wooden tray across Veranda Brews"
                className="aspect-[16/10] w-full object-cover object-center"
                loading="eager"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-[#F6F1E9]/15 pt-5 text-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E58A68]">
                  Walk-Ins Welcome
                </p>
                <p className="mt-1 text-[#EDE4D6]/80">
                  40% of veranda tables held open daily for walk-in guests.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E58A68]">
                  Group Bookings
                </p>
                <p className="mt-1 text-[#EDE4D6]/80">
                  6+ guests routed directly to your host stand on WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Booking Card */}
          <div className="rounded-2xl border border-[#F6F1E9]/12 bg-[#F6F1E9] p-6 text-[#1E1611] shadow-2xl sm:p-8 lg:col-span-7">
            {!confirmedCode ? (
              <form onSubmit={handleConfirm} className="space-y-6">
                {/* Date + Guests */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reserve-date"
                      className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5E4E43]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
                      <span>Select Date</span>
                    </label>
                    <input
                      id="reserve-date"
                      type="date"
                      min={getTodayIso()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="mt-2 min-h-[46px] w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-4 py-2.5 text-sm font-medium text-[#1E1611] focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5E4E43]">
                      <Users className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
                      <span>Party Size</span>
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {GUEST_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setGuests(option)}
                          className={`btn-tactile min-h-[46px] rounded-xl border px-2 text-xs font-semibold sm:text-sm cursor-pointer ${
                            guests === option
                              ? 'border-[#1E1611] bg-[#1E1611] text-[#F6F1E9]'
                              : 'border-[#1E1611]/15 bg-[#EDE4D6]/60 text-[#1E1611] hover:border-[#1E1611]/35'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5E4E43]">
                    <Clock className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
                    <span>Time Slot</span>
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`btn-tactile tabular-nums min-h-[42px] rounded-full border px-4 py-2 text-xs font-semibold sm:text-sm cursor-pointer ${
                          timeSlot === slot
                            ? 'border-[#C85A32] bg-[#C85A32] text-[#F6F1E9]'
                            : 'border-[#1E1611]/15 bg-[#EDE4D6]/60 text-[#1E1611] hover:border-[#1E1611]/35'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Seating Vibe */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5E4E43]">
                    <Sparkles className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
                    <span>Seating Vibe</span>
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {SEATING_VIBES.map((item) => {
                      const active = vibe === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setVibe(item.id)}
                          className={`btn-tactile rounded-xl border p-3.5 text-left cursor-pointer ${
                            active
                              ? 'border-[#4A5D4E] bg-[#4A5D4E] text-[#F6F1E9] shadow-sm'
                              : 'border-[#1E1611]/12 bg-[#EDE4D6]/60 text-[#1E1611] hover:border-[#1E1611]/35'
                          }`}
                        >
                          <p className="text-sm font-semibold">{item.label}</p>
                          <p
                            className={`mt-1 text-xs ${
                              active ? 'text-[#F6F1E9]/85' : 'text-[#5E4E43]'
                            }`}
                          >
                            {item.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Guest Name + Phone */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reserve-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5E4E43]"
                    >
                      Guest Name
                    </label>
                    <input
                      id="reserve-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Kabir Sharma"
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-4 py-2.5 text-sm text-[#1E1611] placeholder:text-[#5E4E43]/60 focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="reserve-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#5E4E43]"
                    >
                      Mobile Number (Optional)
                    </label>
                    <input
                      id="reserve-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-4 py-2.5 text-sm text-[#1E1611] placeholder:text-[#5E4E43]/60 focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reserve-notes"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#5E4E43]"
                  >
                    Occasion or Seating Notes (Optional)
                  </label>
                  <input
                    id="reserve-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Corner with power socket, birthday pastry"
                    className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#1E1611]/15 bg-[#EDE4D6]/60 px-4 py-2.5 text-sm text-[#1E1611] placeholder:text-[#5E4E43]/60 focus:border-[#C85A32] focus:bg-[#F6F1E9] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="btn-tactile inline-flex min-h-[50px] flex-1 items-center justify-center rounded-full bg-[#C85A32] px-6 py-3 text-sm font-semibold text-[#F6F1E9] hover:bg-[#A84622] cursor-pointer"
                  >
                    Confirm Table Instantly
                  </button>
                  <a
                    href={whatsappReserveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-[#1E1611]/20 bg-[#EDE4D6] px-6 py-3 text-sm font-semibold text-[#1E1611] hover:bg-[#E2D5C1]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#4A5D4E]" aria-hidden="true" />
                    <span>Confirm via WhatsApp</span>
                  </a>
                </div>
              </form>
            ) : (
              /* Instant On-Screen Booking Confirmation Card */
              <div className="space-y-6 py-4">
                <div className="flex items-start justify-between gap-4 border-b border-[#1E1611]/12 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4A5D4E]/15 text-[#4A5D4E]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5D4E]">
                        Demo Booking Confirmed
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#1E1611]">
                        Table Held for {name || 'Guest'}
                      </h3>
                    </div>
                  </div>
                  <span className="tabular-nums rounded-full bg-[#1E1611] px-3.5 py-1.5 text-xs font-bold text-[#F6F1E9]">
                    {confirmedCode}
                  </span>
                </div>

                <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-[#EDE4D6]/70 p-5 text-sm sm:grid-cols-4">
                  <div>
                    <dt className="text-xs font-medium text-[#5E4E43]">Date</dt>
                    <dd className="tabular-nums mt-1 font-semibold text-[#1E1611]">
                      {date}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#5E4E43]">Time</dt>
                    <dd className="tabular-nums mt-1 font-semibold text-[#1E1611]">
                      {timeSlot}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#5E4E43]">Guests</dt>
                    <dd className="mt-1 font-semibold text-[#1E1611]">
                      {guests}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#5E4E43]">Seating</dt>
                    <dd className="mt-1 font-semibold text-[#1E1611]">
                      {vibe}
                    </dd>
                  </div>
                </dl>

                <p className="text-xs text-[#5E4E43]">
                  Note: This is an interactive preview confirmation. You can also send this reservation straight to WhatsApp below.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappReserveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-tactile inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#4A5D4E] px-6 py-3 text-sm font-semibold text-[#F6F1E9] hover:opacity-95"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Copy on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setConfirmedCode(null)}
                    className="btn-tactile min-h-[48px] rounded-full border border-[#1E1611]/20 px-6 py-3 text-sm font-semibold text-[#1E1611] hover:bg-[#EDE4D6] cursor-pointer"
                  >
                    Modify Reservation
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
