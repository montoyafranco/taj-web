export type AffiliateCategory = 'insurance' | 'esim' | 'housing' | 'money';

export type AffiliateId =
  | 'seguro-wh'
  | 'seguro-largo'
  | 'esim-japon'
  | 'sharehouse-japon'
  | 'transferencias-japon';

export interface AffiliateItem {
  id: AffiliateId;
  slug: string;
  category: AffiliateCategory;
  label: string;
  partner: string;
  url: string;
  active: boolean;
  disclosure: string;
  visaNote?: string;
}

export const AFFILIATE_REL = 'sponsored noopener noreferrer';

const DEFAULT_DISCLOSURE =
  'Comparación editorial independiente; si este recurso incluye enlace de afiliado activo, puede generar una comisión sin costo extra para vos.';

export const AFFILIATES: Record<AffiliateId, AffiliateItem> = {
  'seguro-wh': {
    id: 'seguro-wh',
    slug: 'seguro-wh',
    category: 'insurance',
    label: 'Seguro médico internacional (12 meses)',
    partner: 'Pendiente de selección',
    url: '',
    active: false,
    disclosure: DEFAULT_DISCLOSURE,
    visaNote:
      'Las coberturas médicas incluidas en tarjetas de crédito suelen aplicar por plazos cortos (habitualmente ~90 días) y no cubren estadías de 12 meses ni reemplazan requisitos consulares o el alta en el NHI en Japón.',
  },
  'seguro-largo': {
    id: 'seguro-largo',
    slug: 'seguro-largo',
    category: 'insurance',
    label: 'Seguro internacional para estadías largas',
    partner: 'Pendiente de selección',
    url: '',
    active: false,
    disclosure: DEFAULT_DISCLOSURE,
    visaNote:
      'Verificá que la póliza incluya vigencia continua por el plazo exacto de tu visa, hospitalización y repatriación sin franquicias incompatibles con la embajada.',
  },
  'esim-japon': {
    id: 'esim-japon',
    slug: 'esim-japon',
    category: 'esim',
    label: 'Conectividad y eSIM en Japón',
    partner: 'Pendiente de selección',
    url: '',
    active: false,
    disclosure: DEFAULT_DISCLOSURE,
    visaNote:
      'Las eSIM turísticas de solo datos sirven para los primeros días; para abrir banco o validar apps locales en Working Holiday o estudio se requiere línea japonesa con voz y SMS (070/080/090).',
  },
  'sharehouse-japon': {
    id: 'sharehouse-japon',
    slug: 'sharehouse-japon',
    category: 'housing',
    label: 'Sharehouses y alojamiento inicial',
    partner: 'Pendiente de selección',
    url: '',
    active: false,
    disclosure: DEFAULT_DISCLOSURE,
    visaNote:
      'Confirmá por escrito antes de reservar que el contrato permita empadronar tu domicilio en el municipio (Kuyakusho) y estamparlo al dorso de la Zairyu Card.',
  },
  'transferencias-japon': {
    id: 'transferencias-japon',
    slug: 'transferencias-japon',
    category: 'money',
    label: 'Transferencias y cuenta multidivisa',
    partner: 'Pendiente de selección',
    url: '',
    active: false,
    disclosure: DEFAULT_DISCLOSURE,
    visaNote:
      'Para operar como residente desde Japón suele solicitarse verificación de identidad con Zairyu Card y My Number.',
  },
};

export function getAffiliate(id: AffiliateId): AffiliateItem {
  return AFFILIATES[id];
}

export function getAffiliateHref(id: AffiliateId): string | null {
  const entry = AFFILIATES[id];
  if (!entry || !entry.active) return null;
  const trimmed = entry.url.trim();
  if (!trimmed || trimmed === '#') return null;
  return trimmed;
}

export function getAffiliateLinkProps(id: AffiliateId): {
  href: string;
  rel: string;
  target: '_blank';
  'data-affiliate': AffiliateId;
  'data-affiliate-category': AffiliateCategory;
} | null {
  const entry = AFFILIATES[id];
  const href = getAffiliateHref(id);
  if (!entry || !href) return null;
  return {
    href,
    rel: AFFILIATE_REL,
    target: '_blank',
    'data-affiliate': entry.id,
    'data-affiliate-category': entry.category,
  };
}

/*
 * Redirects 302 para agregar en vercel.json SOLO cuando cada partner tenga
 * `active: true` y una URL real verificada (no agregar redirects muertos ahora):
 *
 * "redirects": [
 *   { "source": "/go/seguro-wh", "destination": "https://PARTNER_URL_REAL", "statusCode": 302 },
 *   { "source": "/go/seguro-largo", "destination": "https://PARTNER_URL_REAL", "statusCode": 302 },
 *   { "source": "/go/esim-japon", "destination": "https://PARTNER_URL_REAL", "statusCode": 302 },
 *   { "source": "/go/sharehouse-japon", "destination": "https://PARTNER_URL_REAL", "statusCode": 302 },
 *   { "source": "/go/transferencias-japon", "destination": "https://PARTNER_URL_REAL", "statusCode": 302 }
 * ]
 */
