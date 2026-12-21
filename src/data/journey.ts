import type { CountryCode } from './countries';
import type { FlagCode } from '../components/FlagIcon.astro';
import type { IconName } from '../components/ui/Icon.astro';

export type StageNumber = 1 | 2 | 3 | 4 | 5;

export interface JourneyStage {
  id: StageNumber;
  label: string;
  shortLabel: string;
  description: string;
  featured?: boolean;
}

export interface JourneyGuide {
  slug: string;
  title: string;
  shortTitle: string;
  stageId: StageNumber;
  readTime: string;
  summary: string;
  iconName: IconName;
  flag?: FlagCode;
  badge?: string;
  featured?: boolean;
  isCountryGuide?: boolean;
  isHowToApplyGuide?: boolean;
  parentHubSlug?: string;
  howToApplySlug?: string;
  countryNote?: string;
  applicableCountries?: CountryCode[];
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 1,
    label: 'Antes de aplicar (Visa y Requisitos)',
    shortLabel: 'Visa y Requisitos',
    description: 'Cupos 2027, fondos exigidos, anexos consulares, guías paso a paso y alternativas si tu país no tiene convenio.',
  },
  {
    id: 2,
    label: 'Presupuesto y Preparativos',
    shortLabel: 'Presupuesto y Preparativos',
    description: 'Cuánto dinero llevar, colchón de aterrizaje y chip/eSIM con número japonés 070/080/090.',
  },
  {
    id: 3,
    label: 'Llegada y Primeros Trámites',
    shortLabel: 'Llegada y Trámites',
    description: 'Orden Día 0–14: Zairyu, teléfono, Kuyakusho (domicilio, NHI con reducción del 70 % y Nenkin ¥0), banco, transporte y salud.',
  },
  {
    id: 4,
    label: 'Hospedaje y Alojamiento',
    shortLabel: 'Hospedaje y Alojamiento',
    description: 'Sharehouses sin garante ni key money, costos reales para Zairyu Card y hacks para vivir barato.',
    featured: true,
  },
  {
    id: 5,
    label: 'Trabajo, Vida Diaria y Salida',
    shortLabel: 'Trabajo, Vida y Salida',
    description: 'Cómo facturar desde la semana 1 (Uber Eats, baito, resort), impuestos, tax-free y cierre limpio.',
    featured: true,
  },
];

export const JOURNEY_GUIDES: JourneyGuide[] = [
  // Etapa 1: Antes de aplicar
  {
    slug: '/working-holiday-japon',
    title: 'Working Holiday Japón 2027',
    shortTitle: 'Visa Working Holiday 2027',
    stageId: 1,
    readTime: '9 min',
    summary: 'Reglas comunes, comparativa de los 5 acuerdos, solvencia orientativa en USD y entrada única.',
    iconName: 'plane',
    flag: 'jp',
    badge: 'Cupos 2027',
  },
  {
    slug: '/working-holiday/argentina',
    title: 'Working Holiday Argentina 2027',
    shortTitle: 'WH Argentina 2027',
    stageId: 1,
    readTime: '8 min',
    summary: '400 cupos en 4 ventanas de 100, turno en CABA o envío >300 km, USD 2.000 a 4.000 y Anexo 5.',
    iconName: 'passport',
    flag: 'ar',
    isCountryGuide: true,
    howToApplySlug: '/working-holiday/como-aplicar-argentina',
    applicableCountries: ['AR'],
    countryNote: 'Solo pasaporte Argentina',
  },
  {
    slug: '/working-holiday/como-aplicar-argentina',
    title: 'Cómo aplicar a la WH Japón desde Argentina',
    shortTitle: 'Cómo aplicar · Argentina',
    stageId: 1,
    readTime: '11 min',
    summary: 'Paso a paso en Buenos Aires: turno trimestral, armado de carpeta y Plan de Viaje, envío >300 km y retiro.',
    iconName: 'clipboard-check',
    flag: 'ar',
    isCountryGuide: true,
    isHowToApplyGuide: true,
    parentHubSlug: '/working-holiday/argentina',
    applicableCountries: ['AR'],
    countryNote: 'Paso a paso · Argentina',
  },
  {
    slug: '/working-holiday/chile',
    title: 'Working Holiday Chile 2027',
    shortTitle: 'WH Chile 2027',
    stageId: 1,
    readTime: '7 min',
    summary: '200 cupos/año, arancel CLP 94.000 al retirar, cartolas 3 meses o aval de padres.',
    iconName: 'passport',
    flag: 'cl',
    isCountryGuide: true,
    howToApplySlug: '/working-holiday/como-aplicar-chile',
    applicableCountries: ['CL'],
    countryNote: 'Solo pasaporte Chile',
  },
  {
    slug: '/working-holiday/como-aplicar-chile',
    title: 'Cómo aplicar a la WH Japón desde Chile',
    shortTitle: 'Cómo aplicar · Chile',
    stageId: 1,
    readTime: '10 min',
    summary: 'Paso a paso en Santiago: cita online, cartolas o aval notarial, carpeta sin corchetes y retiro con seguro 1 año.',
    iconName: 'clipboard-check',
    flag: 'cl',
    isCountryGuide: true,
    isHowToApplyGuide: true,
    parentHubSlug: '/working-holiday/chile',
    applicableCountries: ['CL'],
    countryNote: 'Paso a paso · Chile',
  },
  {
    slug: '/working-holiday/espana',
    title: 'Working Holiday España 2027',
    shortTitle: 'WH España 2027',
    stageId: 1,
    readTime: '7 min',
    summary: '700 cupos, Anexos A–D, certificado saldo 15 días y médico de últimas 3 semanas.',
    iconName: 'passport',
    flag: 'es',
    isCountryGuide: true,
    howToApplySlug: '/working-holiday/como-aplicar-espana',
    applicableCountries: ['ES'],
    countryNote: 'Solo pasaporte España',
  },
  {
    slug: '/working-holiday/como-aplicar-espana',
    title: 'Cómo aplicar a la WH Japón desde España',
    shortTitle: 'Cómo aplicar · España',
    stageId: 1,
    readTime: '10 min',
    summary: 'Paso a paso en Madrid, Barcelona y Las Palmas: cita previa, Anexos A–D, saldo ≤15 días y médico literal ≤3 semanas.',
    iconName: 'clipboard-check',
    flag: 'es',
    isCountryGuide: true,
    isHowToApplyGuide: true,
    parentHubSlug: '/working-holiday/espana',
    applicableCountries: ['ES'],
    countryNote: 'Paso a paso · España',
  },
  {
    slug: '/working-holiday/uruguay',
    title: 'Working Holiday Uruguay',
    shortTitle: 'WH Uruguay',
    stageId: 1,
    readTime: '6 min',
    summary: '100 cupos/año en Montevideo, Plan de Viaje en inglés y declaración NHI.',
    iconName: 'passport',
    flag: 'uy',
    isCountryGuide: true,
    howToApplySlug: '/working-holiday/como-aplicar-uruguay',
    applicableCountries: ['UY'],
    countryNote: 'Solo pasaporte Uruguay',
  },
  {
    slug: '/working-holiday/como-aplicar-uruguay',
    title: 'Cómo aplicar a la WH Japón desde Uruguay',
    shortTitle: 'Cómo aplicar · Uruguay',
    stageId: 1,
    readTime: '10 min',
    summary: 'Paso a paso en Montevideo: turno por correo, Plan de Viaje en inglés, extractos USD 2.000 + vuelo y declaración NHI.',
    iconName: 'clipboard-check',
    flag: 'uy',
    isCountryGuide: true,
    isHowToApplyGuide: true,
    parentHubSlug: '/working-holiday/uruguay',
    applicableCountries: ['UY'],
    countryNote: 'Paso a paso · Uruguay',
  },
  {
    slug: '/working-holiday/panama',
    title: 'Working Holiday Panamá',
    shortTitle: 'WH Panamá',
    stageId: 1,
    readTime: '6 min',
    summary: '100 cupos/año vigentes desde nov. 2026 por orden de llegada y B/. 4.200 o B/. 2.200.',
    iconName: 'passport',
    flag: 'pa',
    isCountryGuide: true,
    howToApplySlug: '/working-holiday/como-aplicar-panama',
    applicableCountries: ['PA'],
    countryNote: 'Solo pasaporte Panamá',
  },
  {
    slug: '/working-holiday/como-aplicar-panama',
    title: 'Cómo aplicar a la WH Japón desde Panamá',
    shortTitle: 'Cómo aplicar · Panamá',
    stageId: 1,
    readTime: '10 min',
    summary: 'Paso a paso en Ciudad de Panamá: ventanilla sin cita lun–vie 8:30–12:00, solvencia en balboas y coincidencia de vuelos.',
    iconName: 'clipboard-check',
    flag: 'pa',
    isCountryGuide: true,
    isHowToApplyGuide: true,
    parentHubSlug: '/working-holiday/panama',
    applicableCountries: ['PA'],
    countryNote: 'Paso a paso · Panamá',
  },
  {
    slug: '/visas-sin-convenio',
    title: 'Visas para Países sin Convenio',
    shortTitle: 'Visas sin Convenio',
    stageId: 1,
    readTime: '8 min',
    summary: 'Alternativas reales para México, Colombia, Perú y Ecuador: Estudiante 28h, Trabajo, SSW y Nómada.',
    iconName: 'globe',
    flag: 'latam',
    isCountryGuide: true,
    applicableCountries: ['MX', 'OTHER'],
    countryNote: 'Países sin convenio WH',
  },

  // Etapa 2: Presupuesto y Preparativos
  {
    slug: '/presupuesto',
    title: 'Presupuesto y Costo de Vida 2027',
    shortTitle: 'Presupuesto y Ahorro',
    stageId: 2,
    readTime: '8 min',
    summary: 'Calculadora de colchón para aterrizar, gastos reales por perfil y estrategia de ahorro.',
    iconName: 'calculator',
    badge: 'Calculadora',
  },
  {
    slug: '/internet-chip-japon',
    title: 'Internet y Chip 070/080/090',
    shortTitle: 'Internet y Chip Japonés',
    stageId: 2,
    readTime: '6 min',
    summary: 'eSIM turística vs. línea japonesa real (Mobal, Sakura, Rakuten) para bancos y Uber Eats.',
    iconName: 'smartphone',
    badge: '070/080/090',
  },

  // Etapa 3: Llegada y Primeros Trámites
  {
    slug: '/primeros-tramites-japon',
    title: 'Primeros Trámites en Japón (Día 0 a 14)',
    shortTitle: 'Primeros Trámites',
    stageId: 3,
    readTime: '12 min',
    summary: 'Orden Día 1–14: Zairyu, teléfono, Kuyakusho (NHI con reducción del 70 % y Nenkin ¥0), banco, pagos y FAQs.',
    iconName: 'clipboard-check',
    badge: 'Prioridad #1 · Día 0–14',
    featured: true,
  },
  {
    slug: '/transporte',
    title: 'Transporte en Japón y Suica',
    shortTitle: 'Transporte en Japón',
    stageId: 3,
    readTime: '6 min',
    summary: 'Cómo moverte en tren, cargar Suica en iPhone y viajar barato entre ciudades.',
    iconName: 'train',
  },
  {
    slug: '/salud',
    title: 'Salud, NHI y Medicamentos',
    shortTitle: 'Salud y Hospitales',
    stageId: 3,
    readTime: '8 min',
    summary: 'Seguro Nacional de Salud (70/30), hospitales con español y reglas de ingreso de remedios.',
    iconName: 'heart-pulse',
  },

  // Etapa 4: Hospedaje y Alojamiento (Destacado)
  {
    slug: '/alojamiento-sharehouse-japon',
    title: 'Hospedaje y Sharehouses en Japón',
    shortTitle: 'Hospedaje y Sharehouses',
    stageId: 4,
    readTime: '9 min',
    summary: 'Dónde vivir sin garante ni key money (GG House, Oakhouse, Sakura), precios y Zairyu Card.',
    iconName: 'home',
    badge: 'Guía Estrella',
    featured: true,
  },
  {
    slug: '/vida-barata-japon',
    title: 'Vida Barata en Japón (Guía Práctica)',
    shortTitle: 'Vida Barata en Japón',
    stageId: 4,
    readTime: '7 min',
    summary: 'Súper con descuentos nocturnos (waribiki), Saizeriya por ~¥600, karaoke Utahiroba y consejos prácticos.',
    iconName: 'utensils',
    badge: 'Ahorro diario',
  },

  // Etapa 5: Trabajo, Vida Diaria y Salida (Destacado)
  {
    slug: '/trabajo',
    title: 'Trabajo en Japón 2027',
    shortTitle: 'Trabajo en Japón',
    stageId: 5,
    readTime: '10 min',
    summary: 'Rubros sin japonés avanzado, rangos ¥/hora, Resort Baito, fábricas Yakin y Rirekisho.',
    iconName: 'briefcase',
    badge: 'Guía Estrella',
    featured: true,
  },
  {
    slug: '/uber-eats-japon',
    title: 'Uber Eats en Japón (Alta 1 a 1)',
    shortTitle: 'Uber Eats en Japón',
    stageId: 5,
    readTime: '9 min',
    summary: 'Cómo aprobar el alta sin rechazos, Yucho Bank en katakana, bici eléctrica y ayuda 1 a 1 gratis.',
    iconName: 'bike',
    badge: 'Alta 1 a 1 Gratis',
  },
  {
    slug: '/impuestos',
    title: 'Impuestos, Juminzei y Pensión',
    shortTitle: 'Impuestos y Pensión',
    stageId: 5,
    readTime: '9 min',
    summary: 'Retención 20.42%, Juminzei Año 2, simulador fiscal, Kakutei Shinkoku y Furusato Nozei.',
    iconName: 'receipt',
    badge: 'Simulador',
  },
  {
    slug: '/tax-free-compras-japon',
    title: 'Tax-Free y Compras 2026–2027',
    shortTitle: 'Tax-Free y Compras',
    stageId: 5,
    readTime: '6 min',
    summary: 'Reforma de reembolso en aeropuerto (nov. 2026), reglas aduaneras y dónde comprar barato.',
    iconName: 'shopping-bag',
  },
  {
    slug: '/irse-de-japon',
    title: 'Irse de Japón 2027 (Checklist)',
    shortTitle: 'Irse de Japón',
    stageId: 5,
    readTime: '8 min',
    summary: 'Baja Tenshutsu Todoke, cierre NHI y bancos, Zairyu Card en aeropuerto y reembolso de pensión.',
    iconName: 'luggage',
  },
  {
    slug: '/wh-alemania',
    title: 'Próximo Paso: WH Alemania 2027',
    shortTitle: 'WH Alemania desde Japón',
    stageId: 5,
    readTime: '9 min',
    summary: 'Cómo encadenar y aplicar a la Working Holiday Alemania directamente desde Tokio.',
    iconName: 'compass',
    flag: 'de',
    applicableCountries: ['AR', 'CL', 'UY'],
    countryNote: 'Aplica AR / CL / UY',
  },
];

export const MAIN_JOURNEY_SEQUENCE = JOURNEY_GUIDES.filter((g) => !g.isCountryGuide);

export const STAR_GUIDES = {
  trabajo: JOURNEY_GUIDES.find((g) => g.slug === '/trabajo')!,
  hospedaje: JOURNEY_GUIDES.find((g) => g.slug === '/alojamiento-sharehouse-japon')!,
};

export interface GuideWayfindingContext {
  guide: JourneyGuide;
  stage: JourneyStage;
  prev: JourneyGuide | null;
  next: JourneyGuide | null;
  starGuides: {
    trabajo: JourneyGuide;
    hospedaje: JourneyGuide;
  };
}

export function getGuideContext(pathname: string): GuideWayfindingContext | null {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  const guide = JOURNEY_GUIDES.find((g) => g.slug === normalized);
  if (!guide) return null;

  const stage = JOURNEY_STAGES.find((s) => s.id === guide.stageId) ?? JOURNEY_STAGES[0];

  if (guide.isHowToApplyGuide && guide.parentHubSlug) {
    return {
      guide,
      stage,
      prev: JOURNEY_GUIDES.find((g) => g.slug === guide.parentHubSlug) ?? null,
      next: JOURNEY_GUIDES.find((g) => g.slug === '/primeros-tramites-japon') ?? null,
      starGuides: STAR_GUIDES,
    };
  }

  if (guide.isCountryGuide) {
    const howToApplyNext = guide.howToApplySlug
      ? JOURNEY_GUIDES.find((g) => g.slug === guide.howToApplySlug) ?? null
      : null;

    return {
      guide,
      stage,
      prev: JOURNEY_GUIDES.find((g) => g.slug === '/working-holiday-japon') ?? null,
      next: howToApplyNext ?? JOURNEY_GUIDES.find((g) => g.slug === '/presupuesto') ?? null,
      starGuides: STAR_GUIDES,
    };
  }

  const idx = MAIN_JOURNEY_SEQUENCE.findIndex((g) => g.slug === guide.slug);
  return {
    guide,
    stage,
    prev: idx > 0 ? MAIN_JOURNEY_SEQUENCE[idx - 1] : null,
    next: idx >= 0 && idx < MAIN_JOURNEY_SEQUENCE.length - 1 ? MAIN_JOURNEY_SEQUENCE[idx + 1] : null,
    starGuides: STAR_GUIDES,
  };
}
