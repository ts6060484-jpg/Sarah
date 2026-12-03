/** Edit your business details here. */
export const CONTACT = {
  /** Country code + number, digits only. Example: "91XXXXXXXXXX". Empty = visitor picks the chat. */
  whatsapp: "918595460167",
  instagram: "https://www.instagram.com/",
  /** Example: "hello@yourdomain.com". Empty = Contact opens WhatsApp. */
  email: "",
};

declare global { interface Window { SARAH_WHATSAPP?: string } }

/** Number from index.html first, then the one above. A bare 10-digit number gets India's 91. */
export const whatsappNumber = () => {
  const n = (window.SARAH_WHATSAPP || CONTACT.whatsapp).replace(/\D/g, "");
  return n.length === 10 ? `91${n}` : n;
};

export const wa = (message: string) =>
  `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(message)}`;

export const NAV = [
  ["Home", "home"],
  ["Process", "process"],
  ["Gallery", "gallery"],
  ["Pricing", "pricing"],
  ["FAQ", "faq"],
] as const;
