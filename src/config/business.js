/**
 * Central Business & Store Configuration for Mahendra Dresses
 * Update WhatsApp number, email, address, or delivery settings from this single file.
 */

export const SHOP_WHATSAPP_NUMBER = '919959538992';
export const BUSINESS_CONTACT = '9959538992';
export const OFFICIAL_BUSINESS_EMAIL = 'madhukishorereddy8992@gmail.com';

export const ADMIN_CREDENTIALS = {
  username: 'mahendra_admin',
  password: 'MD@9959538992',
};

export const BUSINESS_INFO = {
  name: 'Mahendra Dresses',
  tagline: 'Vintage Village Elegance Meets Modern Fashion',
  type: 'Clothing Wholesale Distributor',
  instagramProfileName: 'Madhukishore Reddy',
  phoneDisplay: '9959538992',
  telHref: 'tel:+919959538992',
  whatsappNumber: SHOP_WHATSAPP_NUMBER,
  email: OFFICIAL_BUSINESS_EMAIL,
  mailtoHref: `mailto:${OFFICIAL_BUSINESS_EMAIL}`,
  address: {
    line1: 'Near KVR Hospital Line,',
    line2: 'Nandyal Hotel Pallas Pride Back Side,',
    cityStatePin: 'Nandyal, Andhra Pradesh – 518501.',
    full: 'Near KVR Hospital Line, Nandyal Hotel Pallas Pride Back Side, Nandyal, Andhra Pradesh – 518501.',
  },
  social: {
    instagram: 'https://www.instagram.com/mahendra_dresses_offical_/',
    youtube: 'https://youtube.com/@madhukishorereddy9560',
  },
  // Verified location search query for Google Maps embed (no guessed coordinates)
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Near%20KVR%20Hospital%20Line%2C%20Hotel%20Pallas%20Pride%20Back%20Side%2C%20Nandyal%2C%20Andhra%20Pradesh%20518501&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Near+KVR+Hospital+Line,+Hotel+Pallas+Pride+Back+Side,+Nandyal,+Andhra+Pradesh+518501',
};

/**
 * Delivery configuration
 * Set flatRate to 0 if delivery is confirmed separately on WhatsApp,
 * or configure a standard shipping fee and free-delivery threshold.
 */
export const DELIVERY_CONFIG = {
  enabled: true,
  standardCharge: 80,
  freeAbove: 1999,
  note: 'Free delivery on orders above ₹1,999. Wholesale & bulk freight confirmed on WhatsApp.',
};

export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encoded}`;
}

export function buildMailtoUrl(subject, body) {
  const params = new URLSearchParams({
    subject: subject || `Enquiry — ${BUSINESS_INFO.name}`,
    body: body || '',
  });
  return `mailto:${OFFICIAL_BUSINESS_EMAIL}?${params.toString()}`;
}
