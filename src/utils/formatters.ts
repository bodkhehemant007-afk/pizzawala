import type { BusinessAddress } from '@/types/business';

export function formatFullAddress(address: BusinessAddress): string {
  return `${address.line1}, ${address.area}, ${address.city}, ${address.state} ${address.postalCode}, ${address.country}`;
}

export function buildWhatsAppUrl(phoneDigits: string, message?: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const baseUrl = `https://wa.me/${cleanDigits}`;
  if (!message) return baseUrl;
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
