// Single place for the booking link. Number comes from env, see .env.example.
const number = (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

export const hasWhatsapp = number !== '';

export function whatsappLink(message = 'Hello Royal Eco Hut, I would like to enquire about a stay.') {
  // TODO(client): until a number is set, the link falls back to the contact page.
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : '/contact';
}
