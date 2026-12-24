import { siteConfig } from '../config/site';
import type {
  CartItemRecord,
  CheckoutFormData,
  PartyEnquiryFormData,
} from '../types';
import { formatINR } from './currency';

export interface ValidationErrors {
  customerName?: string;
  phoneNumber?: string;
  deliveryAddress?: string;
}

export interface PartyValidationErrors {
  contactName?: string;
  phoneNumber?: string;
  guestCount?: string;
}

export function validateCheckoutForm(form: CheckoutFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!form.customerName.trim() || form.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }

  const digits = form.phoneNumber.replace(/[^\d]/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phoneNumber = 'Please enter a valid 10-digit mobile number.';
  }

  if (form.orderPreference === 'delivery' && form.deliveryAddress.trim().length < 10) {
    errors.deliveryAddress = 'Please enter a complete delivery address including landmark.';
  }

  return errors;
}

export function formatSelectedOptions(item: CartItemRecord): string {
  const parts: string[] = [];
  if (item.selectedOptions?.size) parts.push(item.selectedOptions.size);
  if (item.selectedOptions?.crust) parts.push(item.selectedOptions.crust);
  if (item.selectedOptions?.addons && item.selectedOptions.addons.length > 0) {
    parts.push(`+ ${item.selectedOptions.addons.join(', ')}`);
  }
  return parts.join(' · ');
}

export function buildWhatsAppOrderMessage(
  items: CartItemRecord[],
  subtotal: number,
  form: CheckoutFormData
): string {
  const hasPlaceholderPrice = items.some((item) => item.isPricePlaceholder);
  const lines: string[] = [
    `*NEW ORDER — ${siteConfig.businessName}*`,
    `${siteConfig.address.line1}, ${siteConfig.address.locality}`,
    '',
    '*Customer Details*',
    `Name: ${form.customerName.trim()}`,
    `Phone: ${form.phoneNumber.trim()}`,
    `Order Type: ${form.orderPreference === 'delivery' ? 'Home Delivery' : 'Store Pickup'}`,
  ];

  if (form.tableNumber.trim()) {
    lines.push(`Dine-In Table: ${form.tableNumber.trim()}`);
  }

  if (form.orderPreference === 'delivery' && form.deliveryAddress.trim()) {
    lines.push(`Delivery Address: ${form.deliveryAddress.trim()}`);
  }

  lines.push('', '*Order Summary*');
  items.forEach((item, index) => {
    const lineTotal = item.price * item.quantity;
    const priceLabel = formatINR(item.price);
    const totalLabel = formatINR(lineTotal);
    const customLabel = formatSelectedOptions(item);
    const detailText = customLabel
      ? ` (${customLabel})`
      : item.sizeNote
        ? ` (${item.sizeNote})`
        : '';
    const estMarker = item.isPricePlaceholder ? '*' : '';
    lines.push(
      `${index + 1}. ${item.name}${detailText} — ${item.quantity} x ${priceLabel}${estMarker} = ${totalLabel}${estMarker}`
    );
  });

  lines.push('', `*Estimated Subtotal: ${formatINR(subtotal)}${hasPlaceholderPrice ? '*' : ''}*`);

  if (form.specialInstructions.trim()) {
    lines.push('', '*Special Instructions*', form.specialInstructions.trim());
  }

  if (hasPlaceholderPrice) {
    lines.push(
      '',
      '_(*Prices marked with * are website placeholders. Please confirm final bill and availability.)_'
    );
  } else {
    lines.push('', '_(Please confirm order availability, final total, and preparation time.)_');
  }

  return lines.join('\n');
}

export function validatePartyEnquiryForm(
  form: PartyEnquiryFormData
): PartyValidationErrors {
  const errors: PartyValidationErrors = {};
  if (!form.contactName.trim() || form.contactName.trim().length < 2) {
    errors.contactName = 'Please enter your name.';
  }
  const digits = form.phoneNumber.replace(/[^\d]/g, '');
  if (digits.length < 10 || digits.length > 13) {
    errors.phoneNumber = 'Please enter a valid 10-digit mobile number.';
  }
  const guests = Number(form.guestCount);
  if (!form.guestCount.trim() || !Number.isFinite(guests) || guests < 5) {
    errors.guestCount = 'Please enter an estimated guest count (minimum 5).';
  }
  return errors;
}

export function buildPartyEnquiryMessage(form: PartyEnquiryFormData): string {
  const lines: string[] = [
    `*PARTY / BULK ORDER ENQUIRY — ${siteConfig.businessName}*`,
    `${siteConfig.address.line1}, ${siteConfig.address.locality}`,
    '',
    `Name: ${form.contactName.trim()}`,
    `Phone: ${form.phoneNumber.trim()}`,
    `Occasion: ${form.occasion || 'Group Gathering'}`,
    `Estimated Guests: ${form.guestCount.trim()}`,
  ];
  if (form.preferredDate.trim()) {
    lines.push(`Preferred Date: ${form.preferredDate.trim()}`);
  }
  if (form.notes.trim()) {
    lines.push('', '*Items / Preferences*', form.notes.trim());
  }
  lines.push('', '_(Please confirm availability, bulk menu options, and quotation.)_');
  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const sanitized = phoneDigits.replace(/[^\d]/g, '');
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(phoneDigits: string, message?: string): string {
  const sanitized = phoneDigits.replace(/[^\d]/g, '');
  const text =
    message ??
    `Hello ${siteConfig.businessName}, I would like to enquire about your menu and ordering.`;
  return `https://wa.me/${sanitized}?text=${encodeURIComponent(text)}`;
}
