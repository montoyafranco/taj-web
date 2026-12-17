import type { FlagCode } from '../components/FlagIcon.astro';

export type CountryCode = 'AR' | 'CL' | 'ES' | 'MX' | 'UY' | 'PA' | 'OTHER';

export interface CountryConfig {
  code: CountryCode;
  shortLabel: string;
  name: string;
  flag: FlagCode;
  hasWhAgreement: boolean;
  whStatus: string;
  quotaBadge: string;
  fundsSummary: string;
  heroHeadline: string;
  heroNote: string;
  route: string;
  ctaLabel: string;
  selectorSlug: string;
}

export const COUNTRIES: CountryConfig[] = [
  {
    code: 'AR',
    shortLabel: 'AR',
    name: 'Argentina',
    flag: 'ar',
    hasWhAgreement: true,
    whStatus: 'Working Holiday Activa · 2027',
    quotaBadge: '400 cupos/año (4 × 100 trimestrales) · Gratuita',
    fundsSummary: 'USD 4.000 s/ pasajes · USD 3.000 c/ ida · USD 2.000 c/ ida y vuelta',
    heroHeadline: 'Pasaporte argentino: 400 cupos 2027 en 4 ventanas trimestrales de 100.',
    heroNote: 'Turno obligatorio en CABA (envío postal o apoderado a >300 km). Visa gratuita y sin tope fijo de 28 horas para trabajar.',
    route: '/working-holiday-japon?pais=argentina',
    ctaLabel: 'Ver requisitos Argentina 2027 →',
    selectorSlug: 'argentina',
  },
  {
    code: 'CL',
    shortLabel: 'CL',
    name: 'Chile',
    flag: 'cl',
    hasWhAgreement: true,
    whStatus: 'Working Holiday Activa · 2027',
    quotaBadge: '200 cupos/año · CLP 94.000 al retirar',
    fundsSummary: 'Cartolas de últimos 3 meses (admite aval de padres con carta notarial)',
    heroHeadline: 'Pasaporte chileno: 200 cupos anuales con cita online en Santiago.',
    heroNote: 'Admite aval económico de los padres con carta notarial. Pago único de CLP 94.000 en efectivo al retirar el visado.',
    route: '/working-holiday/chile',
    ctaLabel: 'Ver guía Chile 2027 →',
    selectorSlug: 'chile',
  },
  {
    code: 'ES',
    shortLabel: 'ES',
    name: 'España',
    flag: 'es',
    hasWhAgreement: true,
    whStatus: 'Working Holiday Activa · 2027',
    quotaBadge: '700 cupos/año · Gratuita (€0)',
    fundsSummary: '€4.000 s/ billete · €3.000 c/ ida · €2.000 c/ ida y vuelta (saldo 15 días)',
    heroHeadline: 'Pasaporte español: 700 cupos anuales por demarcación consular.',
    heroNote: 'Certificado médico de últimas 3 semanas con fórmula literal y certificado bancario expedido en los últimos 15 días.',
    route: '/working-holiday/espana',
    ctaLabel: 'Ver guía España 2027 →',
    selectorSlug: 'espana',
  },
  {
    code: 'MX',
    shortLabel: 'MX',
    name: 'México',
    flag: 'mx',
    hasWhAgreement: false,
    whStatus: 'Sin convenio WH · 4 vías legales reales',
    quotaBadge: 'Sin acuerdo WH Japón · Vías alternativas 2027',
    fundsSummary: 'Estudiante (28 h/sem), Trabajo, Tokutei Ginou, Nómada o doble pasaporte',
    heroHeadline: 'México no tiene convenio Working Holiday con Japón: estas son tus 4 rutas reales.',
    heroNote: 'Si tenés doble nacionalidad elegible (ES/AR/CL/UY/IT/FR) aplicás con ese pasaporte; si no, Escuela de Idioma (28 h/sem), Trabajo, SSW o Nómada.',
    route: '/visas-sin-convenio',
    ctaLabel: 'Ver vías legales desde México →',
    selectorSlug: 'sin-convenio',
  },
  {
    code: 'UY',
    shortLabel: 'UY',
    name: 'Uruguay',
    flag: 'uy',
    hasWhAgreement: true,
    whStatus: 'Working Holiday Activa · 2027',
    quotaBadge: '100 cupos/año · Gratuita',
    fundsSummary: 'USD 2.000 + pasaje ida y vuelta (o ~USD 2.200 extra)',
    heroHeadline: 'Pasaporte uruguayo: 100 cupos anuales ante la Embajada en Montevideo.',
    heroNote: 'Plan de Viaje (Anexo 2) redactado en inglés mes a mes y compromiso de afiliación al NHI (Anexo 3).',
    route: '/working-holiday/uruguay',
    ctaLabel: 'Ver guía Uruguay →',
    selectorSlug: 'uruguay',
  },
  {
    code: 'PA',
    shortLabel: 'PA',
    name: 'Panamá',
    flag: 'pa',
    hasWhAgreement: true,
    whStatus: 'Working Holiday Activa · Vigente desde nov. 2026',
    quotaBadge: '100 cupos/año · Orden de llegada',
    fundsSummary: 'B/. 4.200 s/ pasaje · B/. 2.200 c/ pasaje ida y vuelta',
    heroHeadline: 'Pasaporte panameño: 100 cupos anuales por orden de llegada.',
    heroNote: 'Convenio vigente desde noviembre de 2026. Las fechas del Plan de Viaje deben coincidir con tus pasajes.',
    route: '/working-holiday/panama',
    ctaLabel: 'Ver guía Panamá →',
    selectorSlug: 'panama',
  },
  {
    code: 'OTHER',
    shortLabel: 'LATAM',
    name: 'Otros países sin convenio',
    flag: 'latam',
    hasWhAgreement: false,
    whStatus: 'Sin convenio WH · 4 vías legales',
    quotaBadge: 'Colombia, Perú, Ecuador, Bolivia y más',
    fundsSummary: 'Visa de Estudiante (28 h/sem), Trabajo, Tokutei Ginou o Nómada Digital',
    heroHeadline: 'Sin acuerdo Working Holiday bilateral: así podés emigrar a Japón legalmente.',
    heroNote: 'Comparativa clara de Visa de Estudiante (Ryūgaku), Trabajo Profesional, Specified Skilled Worker (SSW) y doble nacionalidad.',
    route: '/visas-sin-convenio',
    ctaLabel: 'Explorar visas sin convenio →',
    selectorSlug: 'sin-convenio',
  },
];

export const COUNTRY_MAP: Record<CountryCode, CountryConfig> = Object.fromEntries(
  COUNTRIES.map((c) => [c.code, c]),
) as Record<CountryCode, CountryConfig>;

export const DEFAULT_COUNTRY_CODE: CountryCode = 'AR';
