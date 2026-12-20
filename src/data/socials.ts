export const BRAND = {
  name: 'Te Ayudo Japón',
  schemaName: 'TeAyudoJapón',
  url: 'https://teayudojapon.com',
  email: 'teayudojapon@gmail.com',
  handle: '@teayudojapon',
  whatsappPhone: '543513592220',
  themeColor: '#C8102E',
  backgroundColor: '#0F172A',
} as const;

export const SOCIALS = {
  whatsappCommunity: {
    name: 'Comunidad WhatsApp',
    handle: 'Comunidad',
    url: 'https://chat.whatsapp.com/LGf8YOd3HMGKNRKDdoUQdH',
  },
  whatsappDirect: {
    name: 'WhatsApp Directo (1 a 1)',
    url: `https://wa.me/${BRAND.whatsappPhone}`,
  },
  instagram: {
    name: 'Instagram',
    handle: '@teayudojapon',
    url: 'https://www.instagram.com/teayudojapon/',
  },
  tiktok: {
    name: 'TikTok',
    handle: '@teayudojapon',
    url: 'https://www.tiktok.com/@teayudojapon',
  },
  youtube: {
    name: 'YouTube',
    handle: '@teayudojapon',
    url: 'https://www.youtube.com/@teayudojapon',
  },
  facebook: {
    name: 'Facebook',
    handle: '@teayudojapon',
    url: 'https://www.facebook.com/teayudojapon',
  },
} as const;

export const PUBLIC_SOCIAL_PROFILES = [
  SOCIALS.instagram,
  SOCIALS.tiktok,
  SOCIALS.youtube,
  SOCIALS.facebook,
] as const;

export const SAME_AS_LINKS: string[] = PUBLIC_SOCIAL_PROFILES.map((s) => s.url);

export const buildWhatsappDirectUrl = (message?: string): string =>
  message
    ? `${SOCIALS.whatsappDirect.url}?text=${encodeURIComponent(message)}`
    : SOCIALS.whatsappDirect.url;
