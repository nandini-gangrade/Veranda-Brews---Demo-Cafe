import { AGENCY_CONTACT, CAFE_CONFIG, MenuItem } from '../data/cafeData';

export interface CartLine {
  item: MenuItem;
  quantity: number;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppOrderUrl(params: {
  lines: CartLine[];
  orderType: 'dine-in' | 'takeaway';
  tableNumber: string;
  customerName: string;
  notes: string;
}): { url: string; message: string } {
  const { lines, orderType, tableNumber, customerName, notes } = params;
  const subtotal = lines.reduce((sum, l) => sum + l.item.priceInr * l.quantity, 0);

  const itemLines = lines
    .map(
      (l) =>
        `• ${l.quantity}x ${l.item.name} — ${formatInr(l.item.priceInr * l.quantity)}`
    )
    .join('\n');

  const modeLine =
    orderType === 'dine-in'
      ? `Dining Mode: Dine-In (Table ${tableNumber.trim() || 'TBD'})`
      : 'Dining Mode: Takeaway / Self-Pickup';

  const message = [
    `Hello ${CAFE_CONFIG.brandName}! I'd like to place a direct order:`,
    '',
    `Guest: ${customerName.trim() || 'Guest'}`,
    modeLine,
    '',
    'Order Summary:',
    itemLines,
    '',
    `Total: ${formatInr(subtotal)} (0% aggregator fee)`,
    notes.trim() ? `Notes: ${notes.trim()}` : '',
    '',
    `[Sent via ${CAFE_CONFIG.brandName} Interactive Demo]`,
  ]
    .filter(Boolean)
    .join('\n');

  const url = `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  return { url, message };
}

export function buildWhatsAppReservationUrl(params: {
  date: string;
  timeSlot: string;
  guests: string;
  vibe: string;
  name: string;
  phone: string;
  notes: string;
}): { url: string; message: string } {
  const message = [
    `Hello ${CAFE_CONFIG.brandName}! Table Reservation Request:`,
    '',
    `Name: ${params.name.trim() || 'Guest'}`,
    params.phone.trim() ? `Phone: ${params.phone.trim()}` : '',
    `Date: ${params.date}`,
    `Time: ${params.timeSlot}`,
    `Guests: ${params.guests}`,
    `Seating Vibe: ${params.vibe}`,
    params.notes.trim() ? `Special Request: ${params.notes.trim()}` : '',
    '',
    `[Sent via ${CAFE_CONFIG.brandName} Interactive Demo]`,
  ]
    .filter(Boolean)
    .join('\n');

  const url = `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  return { url, message };
}

function formatCustomizationBrief(params: {
  cafeName: string;
  city: string;
  ownerContact: string;
  goals: string;
}): string {
  return [
    `Hi! I'd like to customize the "${CAFE_CONFIG.brandName}" website showcase for my cafe:`,
    '',
    `Cafe Name: ${params.cafeName}`,
    `City / Area: ${params.city}`,
    `Contact / WhatsApp: ${params.ownerContact}`,
    params.goals ? `Priority Features: ${params.goals}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildCustomizationWhatsAppUrl(params: {
  cafeName: string;
  city: string;
  ownerContact: string;
  goals: string;
}): string {
  const message = formatCustomizationBrief(params);
  return `https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCustomizationEmailUrl(params: {
  cafeName: string;
  city: string;
  ownerContact: string;
  goals: string;
}): string {
  const subject = `Cafe Website Customization Inquiry — ${params.cafeName}`;
  const body = formatCustomizationBrief(params);
  return `mailto:${AGENCY_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
