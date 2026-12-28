import { COUNTRY_MAP, type CountryCode } from './countries';
import type { FlagCode } from '../components/FlagIcon.astro';
import type { KpiBentoItem } from '../components/guide/KpiBentoStrip.astro';
import type { TimelineStep } from '../components/guide/ProcessTimeline.astro';
import type { FinancialRow } from '../components/guide/FinancialBreakdown.astro';
import type { FaqItem } from '../components/FaqAccordion.astro';

export type WhCountrySlug = 'argentina' | 'chile' | 'espana' | 'uruguay' | 'panama';

export interface DocStepData {
  number: number;
  title: string;
  tag?: string;
  tagTone?: 'crimson' | 'emerald' | 'amber' | 'slate';
  description: string;
  bullets?: string[];
  antiRejectTip?: string;
  officialHref?: string;
  officialLabel?: string;
}

export interface HowToApplyCountryConfig {
  code: 'AR' | 'CL' | 'ES' | 'UY' | 'PA';
  slug: WhCountrySlug;
  navCode: 'ar' | 'cl' | 'es' | 'uy' | 'pa';
  flag: FlagCode;
  countryName: string;
  demonym: string;
  canonicalPath: string;
  hubPath: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  articleTitle: string;
  heroTitle: string;
  heroHighlight: string;
  heroSubtitle: string;
  statusLabel: string;
  statusTone: 'open' | 'upcoming' | 'info';
  readTime: string;
  miniReqSummary: string;
  kpis: KpiBentoItem[];
  timelineSubtitle: string;
  timelineSteps: TimelineStep[];
  financial: {
    headlineLabel: string;
    headlineAmount: string;
    headlineSubtext: string;
    visaFeeValue: string;
    rows: FinancialRow[];
    infoCalloutTitle: string;
    infoCalloutBody: string;
    warningCalloutTitle: string;
    warningCalloutBody: string;
  };
  phaseA: {
    title: string;
    summary: string;
    paragraphs: string[];
    bullets: string[];
    calloutVariant: 'info' | 'warning' | 'danger' | 'tip';
    calloutTitle: string;
    calloutBody: string;
  };
  phaseB: {
    title: string;
    summary: string;
    intro: string;
    docs: DocStepData[];
    planCalloutTitle: string;
    planCalloutBody: string;
  };
  phaseC: {
    title: string;
    summary: string;
    doTitle: string;
    dontTitle: string;
    doItems: string[];
    dontItems: string[];
    embassy: {
      embassyName: string;
      address?: string;
      schedule?: string;
      submissionSummary: string;
      missingFieldsNote: string;
    };
  };
  phaseD: {
    title: string;
    summary: string;
    steps: { title: string; body: string }[];
    reentryCalloutTitle: string;
    reentryCalloutBody: string;
  };
  faqs: FaqItem[];
  ctaTopic: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaWhatsappLabel: string;
}

const ar = COUNTRY_MAP.AR;
const cl = COUNTRY_MAP.CL;
const es = COUNTRY_MAP.ES;
const uy = COUNTRY_MAP.UY;
const pa = COUNTRY_MAP.PA;

export const HOW_TO_APPLY_DATA: Record<WhCountrySlug, HowToApplyCountryConfig> = {
  argentina: {
    code: 'AR',
    slug: 'argentina',
    navCode: 'ar',
    flag: 'ar',
    countryName: 'Argentina',
    demonym: 'argentinos',
    canonicalPath: '/working-holiday/como-aplicar-argentina',
    hubPath: '/working-holiday/argentina',
    seoTitle: 'Cómo Aplicar Working Holiday Japón desde Argentina (2027)',
    seoDescription:
      'Paso a paso para sacar la Working Holiday Japón en Buenos Aires (2027): turno trimestral, carpeta Anexos 1–5, fondos USD 2.000–4.000 y retiro.',
    seoKeywords:
      'como aplicar working holiday japon argentina 2027, paso a paso visa working holiday japon buenos aires, carpeta working holiday japon argentina, turnos embajada japon caba, anexo 1 anexo 2 anexo 5',
    articleTitle: 'Cómo Aplicar a la Working Holiday Japón desde Argentina (Paso a Paso 2027)',
    heroTitle: 'Cómo aplicar a la Working Holiday Japón desde Argentina',
    heroHighlight: 'desde Argentina',
    heroSubtitle:
      'Guía operativa documento por documento ante la Embajada del Japón en Buenos Aires: turnos trimestrales, armado de carpeta sin errores, envío postal a más de 300 km y retiro presencial.',
    statusLabel: 'Vigente 2027 · 400 cupos (4 × 100)',
    statusTone: 'open',
    readTime: '11 min',
    miniReqSummary:
      'Debes tener pasaporte argentino, entre 18 y 30 años inclusive al entregar la carpeta, residir en Argentina y viajar sin dependientes.',
    kpis: [
      { icon: 'ticket', label: 'Cupos anuales', value: '400 / año', sublabel: '4 ventanas trimestrales de 100 cupos.', tone: 'rose', badge: '4 × 100' },
      { icon: 'wallet', label: 'Costo de visa', value: 'Gratuita', sublabel: 'ARS 0 / ¥0. Sin arancel consular.', tone: 'mint', badge: 'ARS 0' },
      { icon: 'clock', label: 'Demora estimada', value: '~5 días hábiles', sublabel: 'Contados desde la recepción completa.', tone: 'sky' },
      { icon: 'calendar', label: 'Turno y sede', value: 'Cita en CABA', sublabel: 'Envío postal o apoderado a >300 km.', tone: 'amber', badge: 'Obligatorio' },
    ],
    timelineSubtitle: 'Secuencia completa desde que verificas el trimestre disponible hasta que recibes tu pasaporte visado.',
    timelineSteps: [
      { number: 1, title: 'Controla la ventana trimestral', pill: '4 aperturas/año', pillTone: 'crimson', description: 'Los 400 cupos se dividen en 4 trimestres de 100 (ene, abr, jul y oct).' },
      { number: 2, title: 'Reúne fondos y certificados', pill: '3 meses banco', pillTone: 'slate', description: 'Prepara extractos de los últimos 3 meses, apto médico, antecedentes y domicilio.' },
      { number: 3, title: 'Redacta CV, Plan de Viaje y carta', pill: 'Enfoque 80/20', pillTone: 'amber', description: 'Completa tu CV, Plan de Viaje mes a mes, nota de motivación y declaración NHI.' },
      { number: 4, title: 'Reserva turno en Buenos Aires', pill: 'Obligatorio', pillTone: 'crimson', description: 'Sin turno no reciben carpetas en CABA. A >300 km aplica correo o apoderado.' },
      { number: 5, title: 'Presenta la carpeta sin abrochar', pill: 'Firma a mano', pillTone: 'slate', description: 'Entrega folios sueltos o con clips, foto pegada y firma ológrafa en el formulario.' },
      { number: 6, title: 'Retira en persona y vuela', pill: '3 meses ingreso', pillTone: 'emerald', description: 'Retiro siempre personal en CABA. Tienes 3 meses desde emisión para entrar a Japón.' },
    ],
    financial: {
      headlineLabel: 'Solvencia mínima según pasajes',
      headlineAmount: 'USD 2.000 a USD 4.000',
      headlineSubtext: 'O su equivalente en pesos argentinos al tipo de cambio oficial del Banco Nación (BNA). Extractos bancarios de los últimos 3 meses a tu nombre.',
      visaFeeValue: 'Gratuita (ARS 0)',
      rows: [
        { label: 'Sin pasajes comprados', amount: 'USD 4.000', detail: 'Extractos bancarios oficiales de los últimos 3 meses como titular o cotitular.', highlight: true },
        { label: 'Con pasaje de ida emitido', amount: 'USD 3.000', detail: 'Ticket aéreo de ida emitido más extractos bancarios de los últimos 3 meses.' },
        { label: 'Con pasajes de ida y vuelta', amount: 'USD 2.000', detail: 'Tickets ida y vuelta confirmados más extractos bancarios de los últimos 3 meses.' },
      ],
      infoCalloutTitle: 'Bancos tradicionales y cuentas digitales (Brubank, Reba, Mercado Pago)',
      infoCalloutBody: 'Presenta los 3 resúmenes mensuales oficiales en PDF con membrete, tu nombre completo, CUIT/DNI y CBU. Evita depósitos grandes de último momento sin respaldo de origen.',
      warningCalloutTitle: 'No se aceptan cuentas de padres ni tarjetas de crédito',
      warningCalloutBody: `${ar.funds.parentsGuarantorNote} ${ar.funds.creditCardWarning} Comprar pasajes antes de la resolución no garantiza la aprobación.`,
    },
    phaseA: {
      title: 'Turno en CABA y ventanas trimestrales',
      summary: 'Cómo acceder a uno de los 100 cupos trimestrales según si resides cerca de Buenos Aires o a más de 300 km.',
      paragraphs: [
        'La Embajada del Japón en Buenos Aires distribuye sus 400 visas anuales en 4 trimestres de 100 cupos (enero a marzo, abril a junio, julio a septiembre y octubre a diciembre). Para 2027 la recepción inicia el lunes 4 de enero de 2027: los turnos de enero de 2027 ya cerraron y la reserva de turnos para febrero de 2027 se habilita el lunes 4 de enero de 2027.',
        'Si resides en CABA o dentro de un radio de 300 km, debes reservar cita previa en el sistema oficial. No se reciben carpetas espontáneas sin turno.',
      ],
      bullets: [
        'Radio menor a 300 km de CABA: presentación presencial con turno previo obligatorio.',
        'Residentes a más de 300 km de CABA: puedes enviar la carpeta por correo postal certificado (bajo tu responsabilidad) o presentarla mediante un apoderado con poder manuscrito firmado y copia de DNI de ambos. En 2027 esta modalidad reemplaza al antiguo envío por correo electrónico.',
        'Retiro obligatorio en persona: incluso si enviaste la carpeta por correo o apoderado, el retiro del pasaporte con visa es siempre personal en la Embajada en Buenos Aires.',
      ],
      calloutVariant: 'warning',
      calloutTitle: 'Verifica las fechas exactas de apertura antes de sacar certificados',
      calloutBody: 'Las fechas puntuales de habilitación de turnos de cada trimestre se publican en la página oficial de la Embajada. Coordina tus certificados médicos y penales para que no superen los 3 meses de antigüedad el día de la cita, y si compras pasajes antes, verifica que coincidan con tu Plan de Viaje.',
    },
    phaseB: {
      title: 'Armar la carpeta documento por documento',
      summary: 'Prepara los 12 ítems oficiales de Buenos Aires en hojas sueltas (sin abrochar ni engrapar) y con firmas manuscritas originales.',
      intro: 'Descarga las plantillas oficiales vigentes en la web de la Embajada antes de imprimir. Completa los casilleros que no correspondan con "N/A" y no dejes espacios ambiguos.',
      docs: [
        {
          number: 1,
          title: 'Pasaporte argentino vigente',
          tag: 'Original',
          tagTone: 'crimson',
          description: 'Pasaporte argentino original con al menos 1 año de vigencia y páginas libres para estampar el visado.',
          antiRejectTip: 'Comprueba que tu firma en el formulario y anexos coincida con la firma que figura en tu pasaporte.',
        },
        {
          number: 2,
          title: 'DNI físico vigente (original y fotocopia)',
          tag: 'Obligatorio',
          tagTone: 'slate',
          description: 'Presenta tu DNI tarjeta vigente en original y fotocopia legible de frente y dorso.',
          antiRejectTip: 'Si aplicas por correo o apoderado desde más de 300 km, tu domicilio acreditado debe respaldar esa distancia.',
        },
        {
          number: 3,
          title: 'Formulario de solicitud de visa oficial',
          tag: 'Firma ológrafa',
          tagTone: 'crimson',
          description: 'Formulario oficial completo en inglés. Escribe "N/A" en los campos que no correspondan y fírmalo de puño y letra.',
          bullets: ['Nunca uses firma digital, pegada ni escaneada.', 'Usa un formato de fecha consistente (por ejemplo YYYY/MM/DD) en toda la carpeta.'],
          officialHref: ar.officialUrl,
          officialLabel: 'Descargar formularios oficiales (página Embajada Argentina)',
        },
        {
          number: 4,
          title: '1 fotografía carnet 4,5 × 3,5 cm',
          tag: 'Papel fotográfico',
          tagTone: 'amber',
          description: 'Fotografía reciente a color con fondo blanco liso, impresa en papel fotográfico real y pegada en el formulario.',
          antiRejectTip: 'No imprimas la foto digitalmente sobre la hoja común del formulario ni la sujetes con broches.',
        },
        {
          number: 5,
          title: 'Currículum Vitae (Anexo 1)',
          tag: 'Anexo 1',
          tagTone: 'slate',
          description: 'Completa la plantilla oficial de la embajada detallando estudios y trayectoria laboral en orden cronológico sin huecos sin explicar.',
          bullets: ['Preferentemente en inglés (la sede también acepta español).'],
          officialHref: ar.officialUrl,
          officialLabel: 'Descargar plantilla de CV en la Embajada (Anexo 1)',
        },
        {
          number: 6,
          title: 'Plan de viaje estimado mes a mes (Anexo 2)',
          tag: 'Clave 80/20',
          tagTone: 'crimson',
          description: 'Itinerario mes a mes indicando ciudades, actividades culturales y cobertura de gastos durante tus 12 meses en Japón.',
          bullets: [
            'Distribuye el recorrido por estaciones: Kanto/Tokio, Alpes Japoneses o Hokkaido, Kansai (Kioto y Osaka) y Kyushu.',
            'Mantén proporción 80 % turismo e intercambio cultural y 20 % trabajo ocasional como apoyo económico.',
          ],
          antiRejectTip: 'Escribir que viajas a trabajar jornada completa todo el año o radicarte de forma definitiva es la causa más frecuente de rechazo.',
        },
        {
          number: 7,
          title: 'Nota de motivación',
          tag: 'Formato libre',
          tagTone: 'slate',
          description: 'Carta personal explicando por qué eliges Japón, qué aspectos culturales deseas conocer y qué planes tienes al regresar a Argentina.',
          bullets: ['Preferentemente en inglés (acepta español).', 'Aclara que llevas ahorros propios para financiar la primera etapa.'],
        },
        {
          number: 8,
          title: 'Declaración jurada NHI (Anexo 5) o seguro médico',
          tag: 'Sin compra previa',
          tagTone: 'emerald',
          description: 'En Argentina no te exigen pagar una póliza internacional privada antes de viajar: puedes presentar el Anexo 5 firmado a mano comprometiéndote a afiliarte al NHI al llegar, o bien una póliza internacional.',
          antiRejectTip: 'Al residir más de 3 meses con Zairyu Card, el alta en el Seguro Nacional de Salud japonés (NHI) es obligatoria por ley dentro de los 14 días.',
        },
        {
          number: 9,
          title: 'Certificado médico de aptitud física',
          tag: 'Reciente',
          tagTone: 'slate',
          description: 'Apto físico general emitido por médico matriculado con firma, sello y fecha reciente, confirmando ausencia de enfermedades infectocontagiosas.',
        },
        {
          number: 10,
          title: 'Certificado nacional de antecedentes penales',
          tag: 'Reincidencia',
          tagTone: 'slate',
          description: 'Emitido por el Registro Nacional de Reincidencia dentro de su ventana de validez (controla que no supere los 3 meses al día de la cita).',
        },
        {
          number: 11,
          title: 'Certificado de domicilio',
          tag: 'Firma física',
          tagTone: 'amber',
          description: 'Emitido en comisaría o Registro Civil en papel físico. No se aceptan firmas digitales por sí solas.',
          antiRejectTip: 'Si tu jurisdicción solo emite certificado digital, acompáñalo con una factura de servicio u Obra Social a tu nombre, domicilio y fecha reciente.',
        },
        {
          number: 12,
          title: 'Extractos bancarios (últimos 3 meses) + pasajes si aplica',
          tag: 'Titular o cotitular',
          tagTone: 'crimson',
          description: 'Últimos 3 resúmenes mensuales completos a tu nombre cubriendo USD 4.000 sin pasajes, USD 3.000 con ida o USD 2.000 con ida y vuelta (o equivalente en ARS oficial BNA).',
          antiRejectTip: 'Nunca presentes solo una captura de pantalla del saldo diario ni resúmenes de tarjeta de crédito.',
        },
      ],
      planCalloutTitle: 'Cómo evitar incoherencias entre fechas y pasajes',
      planCalloutBody: 'Si adjuntas reservas o pasajes emitidos, asegúrate de que la fecha de llegada coincida con el mes 1 de tu Plan de Viaje y con el campo de ingreso del formulario.',
    },
    phaseC: {
      title: 'El día en la Embajada en Buenos Aires',
      summary: 'Reglas formales de ventanilla, qué llevar y datos consulares verificados.',
      doTitle: 'Qué llevar y hacer en ventanilla',
      dontTitle: 'Qué NO hacer (errores de forma)',
      doItems: [
        'Lleva todas las hojas sueltas ordenadas en un folio o carpeta con clips removibles.',
        'Verifica que cada formulario y anexo lleve tu firma manuscrita original.',
        'Confirma que llevas DNI original y pasaporte vigente con páginas libres.',
        'Si presentas por apoderado (>300 km), entrega poder manuscrito firmado y copia de DNI de ambos.',
      ],
      dontItems: [
        'No engrapes ni abroches ningún documento de la carpeta.',
        'No presentes firmas digitales o escaneadas en el formulario ni en el Anexo 5.',
        'No te presentes en CABA sin turno previo confirmado.',
        'No pidas devolución de copias: solo te devuelven el pasaporte y no informan motivos de rechazo (art. 3.1.10 Ley de Procedimiento Administrativo de Japón).',
      ],
      embassy: {
        embassyName: ar.embassyName,
        address: 'Bouchard 547, Piso 15, Ciudad Autónoma de Buenos Aires (CABA)',
        schedule: 'Lun–vie 9:00–12:30 y 14:30–17:00 (con turno previo obligatorio)',
        submissionSummary: ar.submissionMode,
        missingFieldsNote: 'Teléfono consular: 011-4318-8220 · Correo oficial WH: workingholidayvisa@bn.mofa.go.jp. Confirma el enlace vigente del turnero trimestral directamente en la web oficial de la Embajada.',
      },
    },
    phaseD: {
      title: 'Después de aplicar: plazos, retiro e ingreso a Japón',
      summary: 'Qué ocurre tras entregar tu carpeta y las dos reglas críticas que protegen tu visa durante todo el año.',
      steps: [
        { title: 'Evaluación consular (~5 días hábiles)', body: 'La Sección Consular revisa tu carpeta. Recuerda que no devuelven documentos salvo el pasaporte y, ante un rechazo, no se informan motivos (regla general de 6 meses antes de volver a postular).' },
        { title: 'Retiro personal en Buenos Aires', body: 'Una vez aprobada, el retiro del pasaporte visado es estrictamente personal y presencial en la Embajada en CABA, incluso si entregaste la carpeta por correo o apoderado.' },
        { title: 'Ventana de 3 meses para ingresar a Japón', body: 'Tienes exactamente 3 meses desde la fecha de emisión para aterrizar en Japón. Tu año completo (365 días) recién empieza a correr el día que pasas por migraciones en Japón.' },
      ],
      reentryCalloutTitle: 'Visa de entrada única y Permiso Especial de Reingreso',
      reentryCalloutBody: 'Tu visa sirve para una sola entrada inicial y recibir tu Zairyu Card en el aeropuerto. Si durante tu año viajas fuera de Japón (por ejemplo a Corea o Taiwán), marca la casilla de Permiso Especial de Reingreso (Minashi Sainyukoku Kyoka) al salir y presenta tu Zairyu Card junto al pasaporte. Salir sin marcarla cancela tu visa en el acto.',
    },
    faqs: [
      {
        question: '¿Puedo mandar la carpeta por correo si vivo a más de 300 km de CABA y también pedir que me devuelvan el pasaporte por correo?',
        answer: 'No. Si resides a más de 300 km de CABA puedes entregar la carpeta por correo postal o mediante apoderado con poder manuscrito, pero el retiro del pasaporte visado es siempre personal y presencial en la Embajada en Buenos Aires.',
      },
      {
        question: '¿Qué tipo de cambio usa la Embajada si tengo ahorros en pesos argentinos?',
        answer: 'La Embajada toma el equivalente en pesos argentinos al tipo de cambio oficial del Banco Nación (BNA) sobre los extractos bancarios de los últimos 3 meses a nombre del solicitante (titular o cotitular).',
      },
      {
        question: '¿Es obligatorio contratar un seguro de viaje privado antes de mi turno en Buenos Aires?',
        answer: 'No. En Argentina puedes presentar el Anexo 5 firmado a mano comprometiéndote a afiliarte al Seguro Nacional de Salud japonés (NHI) al llegar, o bien una póliza de seguro médico internacional.',
      },
      {
        question: '¿Puedo aplicar si estoy por cumplir 31 años?',
        answer: 'Sí, puedes presentar la solicitud hasta el día anterior a cumplir 31 años (18 a 30 años inclusive al entregar la carpeta). Si te aprueban la visa, puedes ingresar a Japón y cursar el año teniendo 31.',
      },
    ],
    ctaTopic: 'Cómo aplicar a la Working Holiday Japón desde Argentina',
    ctaTitle: '¿Quieres que revisemos tu Plan de Viaje y tu carpeta antes de tu turno en CABA?',
    ctaDescription: 'Controlamos contigo tu Plan de Viaje 80/20, tu nota de motivación, los 3 extractos bancarios y el certificado de domicilio para reducir riesgos de observación.',
    ctaWhatsappLabel: 'Revisar mi carpeta Argentina por WhatsApp',
  },

  chile: {
    code: 'CL',
    slug: 'chile',
    navCode: 'cl',
    flag: 'cl',
    countryName: 'Chile',
    demonym: 'chilenos',
    canonicalPath: '/working-holiday/como-aplicar-chile',
    hubPath: '/working-holiday/chile',
    seoTitle: 'Cómo Aplicar Working Holiday Japón desde Chile (2027)',
    seoDescription:
      'Paso a paso para tramitar la Working Holiday Japón en Santiago (2027): cita online, cartolas o aval notarial, carpeta sin corchetes y seguro 1 año.',
    seoKeywords:
      'como aplicar working holiday japon chile 2027, paso a paso visa working holiday japon santiago, cita embajada japon chile, clp 94000 efectivo, aval padres carta notarial working holiday japon',
    articleTitle: 'Cómo Aplicar a la Working Holiday Japón desde Chile (Paso a Paso 2027)',
    heroTitle: 'Cómo aplicar a la Working Holiday Japón desde Chile',
    heroHighlight: 'desde Chile',
    heroSubtitle:
      'Guía práctica paso a paso en la Embajada de Japón en Santiago: cita online, armado de carpeta sin corchetes, aval notarial de padres y qué llevar el día del retiro.',
    statusLabel: 'Vigente 2027 · 200 cupos anuales',
    statusTone: 'open',
    readTime: '10 min',
    miniReqSummary:
      'Debes tener pasaporte chileno, entre 18 y 30 años inclusive al presentar la solicitud, residir en Chile y postular sin hijos ni cónyuge dependientes.',
    kpis: [
      { icon: 'ticket', label: 'Cupos anuales', value: '200 / año', sublabel: 'Ciclo anual con cita online en Santiago.', tone: 'rose', badge: 'Cita online' },
      { icon: 'wallet', label: 'Arancel consular', value: 'CLP 94.000', sublabel: 'Solo en efectivo al retirar la visa.', tone: 'amber', badge: 'Al retirar' },
      { icon: 'clock', label: 'Demora oficial', value: '4.º día hábil', sublabel: 'Contado desde el día siguiente a la recepción.', tone: 'sky' },
      { icon: 'shield-check', label: 'Seguro médico', value: '1 año al retirar', sublabel: 'Obligatorio exhibir póliza al retirar.', tone: 'mint', badge: 'Obligatorio' },
    ],
    timelineSubtitle: 'Desde el agendamiento online en Santiago hasta el retiro en efectivo con tu certificado de seguro por 1 año.',
    timelineSteps: [
      { number: 1, title: 'Agenda hora por formulario online', pill: '1 envío/persona', pillTone: 'crimson', description: 'Pide cita exclusivamente mediante el formulario online de la Embajada en Santiago.' },
      { number: 2, title: 'Reúne cartolas de 3 meses o aval', pill: 'Admite padres', pillTone: 'emerald', description: 'Cuenta corriente, ahorro, Vista, RUT o depósito a plazo, o aval notarial de padres.' },
      { number: 3, title: 'Completa carpeta en español', pill: 'Tinta negra/azul', pillTone: 'slate', description: 'Formulario, CV oficial, resumen mes a mes y carta de al menos 1 página A4.' },
      { number: 4, title: 'Entrega personal en Providencia', pill: 'Sin corchetes', pillTone: 'amber', description: 'Presentación estrictamente personal en Av. Ricardo Lyon 520, sin pagar arancel ese día.' },
      { number: 5, title: 'Contrata el seguro de 1 año', pill: 'Para el retiro', pillTone: 'crimson', description: 'Al aprobarse, prepara certificado de seguro de viaje por 1 año y CLP 94.000 en efectivo.' },
      { number: 6, title: 'Retira al 4.º día hábil y viaja', pill: '90 días ingreso', pillTone: 'emerald', description: 'Retiro personal con comprobante. Dispones de 90 días para aterrizar en Japón.' },
    ],
    financial: {
      headlineLabel: 'Acreditación de solvencia económica',
      headlineAmount: 'Cartolas 3 meses',
      headlineSubtext: 'La Embajada en Santiago no publica un piso rígido en USD en su lista 2027, sino fondos razonables para manutención inicial y pasaje de regreso (referencia orientativa USD 2.500 a 4.000).',
      visaFeeValue: 'CLP 94.000 efectivo',
      rows: [
        { label: 'Cuentas propias aceptadas en Chile', amount: 'Últimos 3 meses', detail: 'Cuenta Corriente, Cuenta de Ahorro, Cuenta Vista, Cuenta RUT o Depósito a Plazo (sumables entre cuentas, con nombre y dirección).', highlight: true },
        { label: 'Cuentas en el extranjero', amount: 'Equivalente CLP', detail: 'Aceptadas si son cuenta corriente, ahorro o depósito a plazo y muestran saldo equivalente en CLP con tipo de cambio al cierre de cada mes.' },
        { label: 'Aval económico de padre o madre', amount: 'Admitido', detail: 'Adjunta carta de garante notarial original + cartolas de los últimos 3 meses del garante + certificado de nacimiento.' },
      ],
      infoCalloutTitle: 'Cuándo se pagan los CLP 94.000 del arancel consular',
      infoCalloutBody: 'No pagas nada al entregar tu carpeta. Los CLP 94.000 (tasa vigente desde el 1 de julio de 2026) se abonan únicamente en efectivo exacto el día que retiras la visa aprobada.',
      warningCalloutTitle: 'Instrumentos rechazados en Santiago',
      warningCalloutBody: `${cl.funds.creditCardWarning} Evita depósitos grandes de último minuto sin respaldo (adjunta finiquito, boletas o liquidaciones si hubo un ingreso reciente).`,
    },
    phaseA: {
      title: 'Cita previa online y apertura de cupos en Santiago',
      summary: 'Cómo funciona el agendamiento exclusivo en línea para los 200 cupos anuales.',
      paragraphs: [
        'La Embajada de Japón en Santiago asigna 200 visas Working Holiday al año mediante un formulario online único de cita previa (un envío por persona). Para el ciclo 2027 el formulario abrió el 2 de noviembre de 2026 y la atención presencial se reanuda el 4 de enero de 2027 tras los feriados de Año Nuevo.',
        'No se atienden carpetas sin cita ni envíos por correo postal o representantes: tanto la presentación inicial como el retiro posterior son 100 % personales en Providencia.',
      ],
      bullets: [
        'Envía el formulario online una sola vez con tus datos exactos tal como aparecen en tu pasaporte.',
        'Revisa el estado de disponibilidad de citas y la lista oficial PDF antes de emitir certificados con vencimiento corto.',
        'Puedes postular hasta el día previo a cumplir 31 años (aunque viajes y curses tu año teniendo 31).',
      ],
      calloutVariant: 'info',
      calloutTitle: 'No compres pasajes no reembolsables antes de la aprobación',
      calloutBody: 'Para la carpeta de Chile alcanza con presentar comprobante de reserva de pasaje de ida con escalas, tránsito y llegada visibles. Si tu ruta pasa por un país que exige visa de tránsito (e-Visa, ESTA o eTA), gestiónala aparte.',
    },
    phaseB: {
      title: 'Armar la carpeta documento por documento',
      summary: 'Los 10 documentos exigidos por la Embajada en Santiago, ordenados sin engrapar ni corchetear.',
      intro: 'Todos los formularios oficiales de Chile se completan en español y se firman de puño y letra con tinta negra o azul. Escribe "N/A" o "Ninguno" en campos que no apliquen.',
      docs: [
        {
          number: 1,
          title: 'Pasaporte chileno original',
          tag: 'Mín. 6 meses',
          tagTone: 'crimson',
          description: 'Original en buen estado con al menos 6 meses de vigencia (ideal más de 1 año) y mínimo 3 páginas en blanco.',
        },
        {
          number: 2,
          title: 'Formulario de solicitud en español',
          tag: 'Firma tinta negra/azul',
          tagTone: 'crimson',
          description: 'Formulario oficial completo en español, con firma manuscrita en tinta negra o azul. Escribe "N/A" o "Ninguno" donde no corresponda.',
          officialHref: cl.officialChecklistUrl ?? cl.officialUrl,
          officialLabel: 'Ver lista oficial PDF de Santiago',
        },
        {
          number: 3,
          title: '1 fotografía color 35 × 45 mm de estudio',
          tag: 'Últimos 6 meses',
          tagTone: 'amber',
          description: 'Impresa en papel fotográfico de calidad profesional, fondo liso sin sombras y tomada dentro de los últimos 6 meses.',
        },
        {
          number: 4,
          title: 'Comprobante de reserva de pasaje de ida',
          tag: 'Escalas visibles',
          tagTone: 'slate',
          description: 'Reserva aérea que muestre fechas de salida, escalas, tránsito y llegada a Japón. No necesitas comprar el ticket antes de la aprobación.',
          antiRejectTip: 'Asegúrate de que la fecha de llegada de la reserva coincida exactamente con el mes 1 de tu Resumen de Actividades.',
        },
        {
          number: 5,
          title: 'Currículum Vitae actualizado',
          tag: 'Formato embajada',
          tagTone: 'slate',
          description: 'Plantilla oficial de la Embajada en Santiago redactada en español, sin lagunas cronológicas entre estudios y trabajos.',
          officialHref: cl.officialUrl,
          officialLabel: 'Descargar formularios en Embajada Chile',
        },
        {
          number: 6,
          title: 'Resumen de actividades previstas mes a mes',
          tag: 'Fórmula 80/20',
          tagTone: 'crimson',
          description: 'Formato oficial en español detallando regiones, ciudades y actividades mes por mes durante el año.',
          bullets: [
            'Prioriza turismo, festivales matsuri, aprendizaje del idioma y cultura (80 %).',
            'Ubica el trabajo temporal solo como complemento económico ocasional (20 %).',
          ],
        },
        {
          number: 7,
          title: 'Declaración de intenciones (carta de motivación)',
          tag: 'Mín. 1 página A4',
          tagTone: 'amber',
          description: 'Redactada a computador con extensión mínima obligatoria de 1 página A4. No repitas simplemente el itinerario.',
          antiRejectTip: 'Explica tu interés genuino por la cultura japonesa y qué proyecto académico o profesional retomarás al volver a Chile.',
        },
        {
          number: 8,
          title: 'Certificado de antecedentes penales',
          tag: 'Sin apostilla',
          tagTone: 'emerald',
          description: 'Certificado de Antecedentes para fines especiales o particulares emitido recientemente por el Registro Civil chileno. No requiere apostilla de La Haya.',
        },
        {
          number: 9,
          title: 'Certificado médico de aptitud física',
          tag: 'Médico cirujano',
          tagTone: 'slate',
          description: 'Emitido por médico cirujano habilitado acreditando condiciones de salud aptas para viajar y participar en la Working Holiday.',
        },
        {
          number: 10,
          title: 'Cartolas bancarias de los últimos 3 meses (o aval de padres)',
          tag: 'Admite aval',
          tagTone: 'emerald',
          description: 'Cartolas con tu nombre completo y dirección de cuenta corriente, ahorro, Vista, RUT o depósito a plazo. Si usas aval de padre o madre: carta notarial original + sus cartolas de 3 meses + certificado de nacimiento.',
          antiRejectTip: 'No incluyas tarjetas de crédito, cheques de viaje ni préstamos: son rechazados de inmediato.',
        },
      ],
      planCalloutTitle: 'Regla sobre el seguro médico en Chile',
      planCalloutBody: 'No necesitas contratar el seguro privado antes de la cita de entrega inicial. Solo debes presentarlo de forma obligatoria al retirar la visa aprobada.',
    },
    phaseC: {
      title: 'El día en la Embajada en Santiago',
      summary: 'Cómo presentar tu carpeta en Providencia y ficha técnica consular verificada.',
      doTitle: 'Qué llevar y hacer en Santiago',
      dontTitle: 'Qué NO hacer en ventanilla',
      doItems: [
        'Ordena las hojas sueltas en el orden exacto de la lista de verificación oficial.',
        'Firma el formulario a mano con bolígrafo negro o azul antes de entregar.',
        'Guarda el comprobante de retiro que te entregan en ventanilla.',
        'Lleva tu pasaporte original con al menos 3 páginas libres.',
      ],
      dontItems: [
        'No engrapes ni corchetees ninguna hoja de tu expediente.',
        'No envíes terceros ni correo postal: el trámite es estrictamente personal.',
        'No escribas en tu carta que buscas emigrar definitivamente ni trabajar tiempo completo todo el año.',
        'No olvides que ningún documento presentado se devuelve salvo el pasaporte.',
      ],
      embassy: {
        embassyName: cl.embassyName,
        address: 'Av. Ricardo Lyon 520, Providencia, Santiago',
        submissionSummary: cl.submissionMode,
        missingFieldsNote: 'Los horarios exactos de atención presencial, teléfono, correo y el link activo del formulario de citas se confirman en la página oficial de la Embajada de Japón en Chile.',
      },
    },
    phaseD: {
      title: 'Después de aplicar: retiro obligatorio con seguro y efectivo',
      summary: 'Qué necesitas llevar al 4.º día hábil y plazos exactos para ingresar a Japón.',
      steps: [
        { title: 'Resolución al 4.º día hábil', body: 'Si la carpeta está completa, la visa suele emitirse al 4.º día hábil contado desde el día siguiente a la recepción. La Embajada no informa motivos de rechazo (art. 3.1.10 Ley de Procedimiento Administrativo de Japón).' },
        { title: 'Retiro personal: 3 requisitos obligatorios juntos', body: 'Debes llevar: 1) comprobante de retiro, 2) CLP 94.000 exactos en efectivo (no aceptan tarjetas ni transferencias) y 3) Certificado de Seguro Internacional de Viaje de libre elección con cobertura mínima de 1 año.' },
        { title: '90 días para ingresar y alta en el NHI en Japón', body: 'Dispones de 90 días desde la emisión para aterrizar en Japón. Aunque lleves seguro privado por 1 año, al residir más de 3 meses sigue siendo obligatorio por ley inscribirte en el Seguro Nacional de Salud japonés (NHI) dentro de los 14 días.' },
      ],
      reentryCalloutTitle: 'Entrada única y Permiso Especial de Reingreso',
      reentryCalloutBody: 'Al aterrizar recibes tu Zairyu Card y comienza tu año legal. Si durante tu estadía viajas fuera de Japón y planeas volver, marca la casilla de Permiso Especial de Reingreso (Minashi Sainyukoku Kyoka) al salir en el aeropuerto y presenta tu pasaporte junto con la Zairyu Card.',
    },
    faqs: [
      {
        question: '¿Qué pasa si voy a retirar mi visa aprobada en Santiago con tarjeta de débito en vez de efectivo?',
        answer: 'No te entregarán el pasaporte. La Embajada en Santiago acepta únicamente CLP 94.000 exactos en efectivo al retirar el visado, junto con tu comprobante de retiro y la póliza de seguro internacional por 1 año.',
      },
      {
        question: '¿Puedo combinar saldos de Cuenta RUT, Cuenta de Ahorro y un depósito a plazo?',
        answer: 'Sí. Las cartolas de los últimos 3 meses de Cuenta Corriente, Ahorro, Cuenta Vista, Cuenta RUT y Depósito a Plazo son sumables entre sí, siempre que muestren tu nombre completo y dirección.',
      },
      {
        question: '¿Necesito apostillar el Certificado de Antecedentes del Registro Civil?',
        answer: 'No. La Embajada solicita el Certificado de Antecedentes para fines especiales o particulares reciente sin apostilla.',
      },
      {
        question: 'Si llevo el seguro internacional obligatorio de 1 año desde Chile, ¿igual tengo que pagar el NHI en Japón?',
        answer: 'Sí. La propia Embajada aclara que el seguro privado por 1 año es complementario al Seguro Nacional de Salud japonés (NHI), que es obligatorio por ley para cualquier residente por más de 3 meses.',
      },
    ],
    ctaTopic: 'Cómo aplicar a la Working Holiday Japón desde Chile',
    ctaTitle: '¿Quieres revisar tus cartolas, aval notarial y Declaración de Intenciones antes de tu cita?',
    ctaDescription: 'Revisamos mano a mano tu carpeta de Santiago, tu Resumen de Actividades mes a mes y tu carta de 1 página A4 para evitar errores de forma.',
    ctaWhatsappLabel: 'Revisar mi carpeta Chile por WhatsApp',
  },

  espana: {
    code: 'ES',
    slug: 'espana',
    navCode: 'es',
    flag: 'es',
    countryName: 'España',
    demonym: 'españoles',
    canonicalPath: '/working-holiday/como-aplicar-espana',
    hubPath: '/working-holiday/espana',
    seoTitle: 'Cómo Aplicar Working Holiday Japón desde España (2027)',
    seoDescription:
      'Paso a paso Working Holiday Japón en Madrid, Barcelona y Las Palmas (2027): cita previa, Anexos A–D, saldo ≤15 días y certificado médico literal.',
    seoKeywords:
      'como aplicar working holiday japon españa 2027, paso a paso embajada japon madrid working holiday, anexos a b c d japon españa, certificado saldo 15 dias, certificado medico 3 semanas frase literal',
    articleTitle: 'Cómo Aplicar a la Working Holiday Japón desde España (Paso a Paso 2027)',
    heroTitle: 'Cómo aplicar a la Working Holiday Japón desde España',
    heroHighlight: 'desde España',
    heroSubtitle:
      'Guía paso a paso para Madrid, Barcelona y Las Palmas: cómo coordinar la ventana de 15 días del banco y las 3 semanas del médico, armar los Anexos A–D y recoger tu pasaporte.',
    statusLabel: 'Vigente 2027 · 700 cupos (MOFA dic. 2026)',
    statusTone: 'open',
    readTime: '10 min',
    miniReqSummary:
      'Debes tener pasaporte español vigente, entre 18 y 30 años inclusive al presentar la solicitud, residir legalmente en España y viajar sin dependientes.',
    kpis: [
      { icon: 'ticket', label: 'Cupos anuales', value: '700 / año', sublabel: 'Tabla MOFA dic. 2026 (Madrid, BCN, LPA).', tone: 'rose', badge: 'MOFA 2026' },
      { icon: 'wallet', label: 'Tasa consular', value: 'Gratuita', sublabel: 'Tasa €0. Sin pago al presentar ni recoger.', tone: 'mint', badge: '€0' },
      { icon: 'clock', label: 'Tramitación', value: 'Mín. 5 días', sublabel: 'Hábiles desde expediente completo.', tone: 'sky' },
      { icon: 'calendar', label: 'Ventana de cita', value: '3 m a 3 sem', sublabel: 'Antes de tu fecha prevista de viaje.', tone: 'amber', badge: 'Demarcación' },
    ],
    timelineSubtitle: 'En España el orden cronológico es crítico porque el certificado médico caduca a las 3 semanas y el bancario a los 15 días.',
    timelineSteps: [
      { number: 1, title: 'Confirma tu demarcación consular', pill: 'MAD / BCN / LPA', pillTone: 'crimson', description: 'Te corresponde Madrid, Barcelona o Las Palmas según tu empadronamiento.' },
      { number: 2, title: 'Reserva cita previa presencial', pill: '3 m a 3 sem antes', pillTone: 'amber', description: 'Solicita cita con margen; no se admite envío postal ni representantes.' },
      { number: 3, title: 'Redacta Anexos A, B, C, D y carta', pill: 'Mín. 1 pág. A4', pillTone: 'slate', description: 'Prepara formulario, CV, itinerario mes a mes, declaración penal y motivación.' },
      { number: 4, title: 'Saca certificado médico literal', pill: 'Máx. 3 semanas', pillTone: 'crimson', description: 'Debe incluir palabra por palabra la fórmula exigida por la Embajada.' },
      { number: 5, title: 'Pide certificado de saldo bancario', pill: 'Máx. 15 días', pillTone: 'crimson', description: '€4.000, €3.000 o €2.000 según billete, o documentación de garante familiar.' },
      { number: 6, title: 'Entrega en persona y recoge', pill: 'Mín. 5 días háb.', pillTone: 'emerald', description: 'Recogida presencial (Madrid 14:15–16:15 sin cita). Tienes 3 meses para entrar.' },
    ],
    financial: {
      headlineLabel: 'Certificado de saldo actual (expedido ≤15 días)',
      headlineAmount: '€2.000 a €4.000',
      headlineSubtext: 'El importe depende de si adjuntas billete de avión. Acepta garante familiar según Lista de Verificación y FAQ #18 de Madrid.',
      visaFeeValue: 'Gratuita (€0)',
      rows: [
        { label: 'Sin billete de avión', amount: '€4.000', detail: 'Certificado oficial de saldo bancario actual expedido en los últimos 15 días a tu nombre.', highlight: true },
        { label: 'Con billete de ida únicamente', amount: '€3.000', detail: 'Confirmación de vuelo de ida más certificado de saldo bancario actual (≤15 días).' },
        { label: 'Con billetes de ida y vuelta', amount: '€2.000', detail: 'Billetes confirmados de ida y vuelta más certificado de saldo bancario actual (≤15 días).' },
        { label: 'Con garante familiar (admitido)', amount: 'Misma escala', detail: 'Carta de garante firmada y fechada asumiendo gastos + copia DNI/pasaporte + documento de vínculo (ej. certificado de nacimiento) + certificado de saldo actual (≤15 días).' },
      ],
      infoCalloutTitle: 'Bancos tradicionales y neobancos (Revolut, N26, Wise)',
      infoCalloutBody: 'Solicita el Certificado Oficial de Titularidad y Saldo en PDF con membrete o sello, fecha de emisión dentro de los 15 días previos, tu nombre completo igual al pasaporte y saldo en euros. No lleves una captura móvil.',
      warningCalloutTitle: 'Tarjetas de crédito y nota sobre billetes',
      warningCalloutBody: `${es.funds.creditCardWarning} Comprar el billete antes de la resolución no garantiza la aprobación de la visa.`,
    },
    phaseA: {
      title: 'Demarcación consular, cita previa y calendario 2027',
      summary: 'Cuándo y dónde presentar según tu residencia en España.',
      paragraphs: [
        'La tabla oficial de MOFA (al 1 de diciembre de 2026) registra 700 visas anuales para España entre la Embajada en Madrid y los Consulados Generales de Barcelona y Las Palmas (el PDF antiguo de FAQ de Madrid mencionaba la cifra previa de 500 plazas: 235/235/30; conviene confirmar el cupo remanente en tu demarcación).',
        'El ciclo 2027 admite solicitudes presenciales desde el 1 de diciembre de 2026, siempre entre 3 meses y 3 semanas antes de tu fecha prevista de salida hacia Japón.',
      ],
      bullets: [
        'Presencial con cita previa obligatoria en la sede que te corresponda por empadronamiento (Madrid, Barcelona o Las Palmas).',
        'No se acepta envío por correo postal ni presentación por delegados.',
        'En Madrid la recogida de visados del ciclo 2027 arranca el 11 de enero de 2027, de 14:15 a 16:15 sin cita.',
      ],
      calloutVariant: 'warning',
      calloutTitle: 'Planifica la cuenta regresiva hacia atrás desde tu cita',
      calloutBody: 'Primero asegura tu cita. Entre 21 y 16 días antes, tramita el certificado médico; dentro de los últimos 10 a 14 días, emite el certificado de saldo bancario para que llegue vigente a ventanilla.',
    },
    phaseB: {
      title: 'Armar la carpeta documento por documento (Anexos A–D)',
      summary: 'Prepara los 10 ítems oficiales sin engrapar ni corchetear y revisa la frase literal del certificado médico.',
      intro: 'Descarga siempre la Lista de Verificación y las plantillas vigentes desde la web de la Embajada en Madrid o de tu Consulado General.',
      docs: [
        {
          number: 1,
          title: 'Pasaporte español válido',
          tag: 'Mín. 1 año llegada',
          tagTone: 'crimson',
          description: 'Original en vigor con al menos 2 páginas en blanco y vigencia mínima de 1 año desde tu llegada prevista a Japón.',
        },
        {
          number: 2,
          title: 'Formulario de solicitud (Anexo A)',
          tag: 'Bolígrafo negro/azul',
          tagTone: 'crimson',
          description: 'Anexo A oficial completo con letra de imprenta y firmado a mano con bolígrafo negro o azul. Escribe "N/A" o "Ninguno" si un campo no aplica.',
          officialHref: es.officialChecklistUrl ?? es.officialUrl,
          officialLabel: 'Ver Lista de Verificación PDF',
        },
        {
          number: 3,
          title: '1 fotografía profesional 45 × 35 mm',
          tag: 'NO fotomatón',
          tagTone: 'amber',
          description: 'A color, medida 45 × 35 mm, impresa en papel fotográfico brillante en estudio profesional y tomada en los últimos 6 meses.',
          antiRejectTip: 'Las fotos de fotomatón o impresas en papel mate doméstico suelen rechazarse en ventanilla.',
        },
        {
          number: 4,
          title: 'Currículum Vitae actualizado (Anexo B)',
          tag: 'Anexo B',
          tagTone: 'slate',
          description: 'Plantilla oficial actualizada con tu formación académica y experiencia laboral sin vacíos temporales sin explicar.',
          officialHref: es.officialUrl,
          officialLabel: 'Descargar Anexos A–D oficiales',
        },
        {
          number: 5,
          title: 'Resumen de actividades mes a mes (Anexo C)',
          tag: 'Regla 80/20',
          tagTone: 'crimson',
          description: 'Itinerario detallado y realista con prioridad cultural y turística (Tokio, Kamakura, Alpes Japoneses, Kioto, Osaka, Hiroshima, Hokkaido).',
          bullets: ['Menciona el trabajo ocasional únicamente como apoyo puntual para gastos de viaje.'],
        },
        {
          number: 6,
          title: 'Escrito de motivación',
          tag: 'Mín. 1 página A4',
          tagTone: 'amber',
          description: 'Carta de extensión mínima de 1 página A4 explicando tu interés cultural por Japón, cómo cubrirás los primeros meses con tus ahorros y qué planes tienes al regresar a España.',
          antiRejectTip: 'No menciones que buscas ahorrar dinero trabajando todo el año ni conseguir patrocinio para quedarte de forma indefinida.',
        },
        {
          number: 7,
          title: 'Documento médico expedido en las últimas 3 semanas',
          tag: 'Fórmula literal',
          tagTone: 'crimson',
          description: 'Emitido por médico colegiado dentro de las 3 semanas previas a tu cita. Debe incluir literalmente la frase exigida por la Embajada.',
          bullets: ['Texto literal obligatorio: "gozar de buena salud sin padecer enfermedad grave ni contagiosa que impida viajar a Japón".'],
          antiRejectTip: 'Lleva la frase exacta impresa a tu consulta para que el médico la transcriba palabra por palabra.',
        },
        {
          number: 8,
          title: 'Declaración jurada sobre antecedentes penales (Anexo D)',
          tag: 'Anexo D',
          tagTone: 'emerald',
          description: 'Formulario oficial firmado de puño y letra declarando carecer de antecedentes penales.',
        },
        {
          number: 9,
          title: 'Certificado de saldo bancario (últimos 15 días)',
          tag: 'Caduca a 15 días',
          tagTone: 'crimson',
          description: 'Con nombre del titular, banco, fecha y saldo (€4.000 sin billete, €3.000 con ida o €2.000 con ida y vuelta). Si usas garante familiar, suma la carta firmada, copia de DNI/pasaporte y documento de vínculo.',
        },
        {
          number: 10,
          title: 'Comprobante de reserva o billete de avión (según tu caso)',
          tag: 'Si aplica',
          tagTone: 'slate',
          description: 'Con fechas y horarios de salida, tránsito y entrada a Japón si aplicas por el tramo reducido de €3.000 o €2.000.',
        },
      ],
      planCalloutTitle: 'Aclaración clave sobre el seguro médico en España',
      planCalloutBody: 'En la Embajada en Madrid NO se exige póliza privada ni al presentar ni al recoger (el FAQ #1 solo la recomienda encarecidamente). Si aplicas en Barcelona o Las Palmas, confirma si piden algún anexo adicional. Al residir más de 3 meses en Japón, el alta en el NHI es obligatoria por ley.',
    },
    phaseC: {
      title: 'El día en la Embajada o Consulado General',
      summary: 'Checklist de ventanilla y ficha consular para Madrid, Barcelona y Las Palmas.',
      doTitle: 'Qué llevar y revisar antes de entrar',
      dontTitle: 'Qué evitar el día de la cita',
      doItems: [
        'Comprueba que el certificado bancario tenga 15 días o menos de antigüedad.',
        'Comprueba que el certificado médico tenga 3 semanas o menos e incluya la frase literal exacta.',
        'Lleva todas las hojas sin grapar y los Anexos A y D firmados a mano con bolígrafo negro o azul.',
        'Presenta fotografía profesional en papel brillante (45 × 35 mm).',
      ],
      dontItems: [
        'No entregues fotos de fotomatón ni capturas de pantalla de tu banco.',
        'No grapes las hojas de la carpeta.',
        'No envíes a un familiar ni mandes el expediente por correo.',
        'No esperes devolución de originales o copias: solo devuelven el pasaporte y no revelan motivos de rechazo.',
      ],
      embassy: {
        embassyName: es.embassyName,
        schedule: 'Recogida en Madrid: 14:15 a 16:15 sin cita (ciclo 2027 desde el 11 de enero de 2027).',
        submissionSummary: es.submissionMode,
        missingFieldsNote: 'Las direcciones exactas, horarios de entrega por demarcación (Madrid, Barcelona y Las Palmas), teléfonos y correos consulares deben confirmarse directamente en la web oficial de la Embajada o Consulado correspondiente.',
      },
    },
    phaseD: {
      title: 'Después de aplicar: recogida y entrada a Japón',
      summary: 'Plazos de resolución, ventana de entrada y regla de reingreso.',
      steps: [
        { title: 'Resolución mínima en 5 días hábiles', body: 'Una vez admitido el expediente completo, la tramitación toma un mínimo de 5 días hábiles. No se revelan motivos de rechazo (art. 3.1.10 Ley de Procedimiento Administrativo de Japón).' },
        { title: 'Recogida presencial del pasaporte', body: 'En Madrid la recogida es presencial de 14:15 a 16:15 sin cita (confirma horario en Barcelona o Las Palmas si corresponde a tu demarcación).' },
        { title: '3 meses para entrar y alta en el NHI', body: 'Tienes 3 meses desde la emisión para ingresar a Japón y activar tu año de estadía (365 días). Dentro de los 14 días de fijar domicilio debes empadronarte y darte de alta en el NHI.' },
      ],
      reentryCalloutTitle: 'Entrada única y Permiso Especial de Reingreso',
      reentryCalloutBody: 'Tu visa se emite como entrada única para obtener la Zairyu Card. Para salir de viaje temporal durante el año y regresar sin perder la residencia, marca la casilla de Permiso Especial de Reingreso (Minashi Sainyukoku Kyoka) en migraciones al salir y muestra tu Zairyu Card con el pasaporte.',
    },
    faqs: [
      {
        question: '¿Puedo presentar extractos de 3 meses en vez del certificado de saldo de 15 días en España?',
        answer: 'En España la exigencia específica es un certificado de saldo bancario actual expedido en los últimos 15 días con nombre del titular, entidad, fecha y saldo disponible (€4.000, €3.000 o €2.000 según billete).',
      },
      {
        question: '¿Qué pasa si mi certificado médico no incluye la frase exacta?',
        answer: 'Es un motivo habitual de observación en ventanilla. Debe emitirse dentro de las últimas 3 semanas e incluir literalmente: "gozar de buena salud sin padecer enfermedad grave ni contagiosa que impida viajar a Japón".',
      },
      {
        question: '¿Por qué el FAQ de Madrid habla de 500 cupos y MOFA muestra 700?',
        answer: 'La tabla oficial de MOFA actualizada al 1 de diciembre de 2026 lista 700 visas anuales para España, mientras el PDF anterior de FAQ de Madrid conservaba la cifra previa de 500 (235/235/30). Confirma el cupo remanente directamente en tu demarcación al pedir cita.',
      },
      {
        question: 'Si tengo doble nacionalidad española y latinoamericana, ¿puedo elegir dónde aplicar?',
        answer: 'Solo puedes aplicar en la representación japonesa del país donde resides legalmente y con el pasaporte correspondiente a ese convenio.',
      },
    ],
    ctaTopic: 'Cómo aplicar a la Working Holiday Japón desde España',
    ctaTitle: '¿Quieres revisar tus Anexos A–D y tu Escrito de Motivación antes de tu cita?',
    ctaDescription: 'Verificamos juntos tu Anexo C, tu carta de motivación, las fechas críticas (15 días banco / 3 semanas médico) y la documentación de garante si aplica.',
    ctaWhatsappLabel: 'Revisar mi carpeta España por WhatsApp',
  },

  uruguay: {
    code: 'UY',
    slug: 'uruguay',
    navCode: 'uy',
    flag: 'uy',
    countryName: 'Uruguay',
    demonym: 'uruguayos',
    canonicalPath: '/working-holiday/como-aplicar-uruguay',
    hubPath: '/working-holiday/uruguay',
    seoTitle: 'Cómo Aplicar Working Holiday Japón desde Uruguay (2027)',
    seoDescription:
      'Paso a paso para aplicar a la Working Holiday Japón en Montevideo (2027): turno por correo, Plan de Viaje en inglés, extractos 3 meses y Anexo 3.',
    seoKeywords:
      'como aplicar working holiday japon uruguay 2027, embajada japon montevideo working holiday paso a paso, anexo 2 en ingles uruguay, anexo 3 nhi uruguay, bulevar artigas 953',
    articleTitle: 'Cómo Aplicar a la Working Holiday Japón desde Uruguay (Paso a Paso 2027)',
    heroTitle: 'Cómo aplicar a la Working Holiday Japón desde Uruguay',
    heroHighlight: 'desde Uruguay',
    heroSubtitle:
      'Guía operativa completa ante la Embajada del Japón en Montevideo: turno por correo, alerta de pasaportes 2025, redacción del Plan de Viaje en inglés y declaración NHI.',
    statusLabel: 'Vigente 2027 · 100 cupos anuales',
    statusTone: 'open',
    readTime: '10 min',
    miniReqSummary:
      'Debes tener pasaporte uruguayo vigente, entre 18 y 30 años inclusive al aplicar, residir en Uruguay y viajar sin hijos ni cónyuge dependientes.',
    kpis: [
      { icon: 'ticket', label: 'Cupos anuales', value: '100 / año', sublabel: 'Recepción continua hasta agotar cupo.', tone: 'rose', badge: 'Montevideo' },
      { icon: 'wallet', label: 'Costo de visa', value: 'Gratuita', sublabel: 'UYU 0 / ¥0. Sin tasa consular.', tone: 'mint', badge: 'Gratis' },
      { icon: 'clock', label: 'Demora estimada', value: '~5 días hábiles', sublabel: 'Con expediente completo en ventanilla.', tone: 'sky' },
      { icon: 'file-text', label: 'Plan de Viaje', value: 'En inglés', sublabel: 'Requisito obligatorio mes a mes.', tone: 'amber', badge: 'Clave UY' },
    ],
    timelineSubtitle: 'Pasos ordenados para asegurar uno de los 100 cupos gratuitos ante la Embajada en Montevideo.',
    timelineSteps: [
      { number: 1, title: 'Revisa tu pasaporte y disponibilidad', pill: 'Alerta abr. 2025', pillTone: 'amber', description: 'Si tu pasaporte fue emitido desde abril 2025 sin lugar de nacimiento, consulta primero al Consulado.' },
      { number: 2, title: 'Reúne fondos de los últimos 3 meses', pill: 'Cuenta propia', pillTone: 'slate', description: 'USD 2.000 con pasaje ida y vuelta, o aprox. USD 4.200 sin pasaje comprado.' },
      { number: 3, title: 'Redacta tu Plan de Viaje en inglés', pill: 'Obligatorio EN', pillTone: 'crimson', description: 'Itinerario mes a mes en inglés con destinos, actividades culturales y motivos (80/20).' },
      { number: 4, title: 'Completa Anexos 1, 3 y certificados', pill: 'NHI o póliza', pillTone: 'emerald', description: 'CV, Anexo 3 del NHI (sin pagar seguro previo), apto médico y antecedentes penales.' },
      { number: 5, title: 'Pide turno por correo y entrega', pill: 'Bvar. Artigas 953', pillTone: 'crimson', description: 'Presentación presencial sin engrapar en la Embajada del Japón en Montevideo.' },
      { number: 6, title: 'Retira el pasaporte y vuela', pill: '90 días ingreso', pillTone: 'emerald', description: 'Aprox. 5 días hábiles después retiras la visa. Tienes 3 meses para entrar a Japón.' },
    ],
    financial: {
      headlineLabel: 'Fondos a acreditar (extractos 3 meses)',
      headlineAmount: 'USD 2.000 a ~USD 4.200',
      headlineSubtext: 'Estados de cuenta bancarios mensuales de los últimos 3 meses a nombre del solicitante (BROU, Itaú, Santander, Scotia, BBVA u otra entidad oficial).',
      visaFeeValue: 'Gratuita (UYU 0)',
      rows: [
        { label: 'Con pasaje de ida y vuelta emitido', amount: 'USD 2.000', detail: 'Pasaje ida y vuelta comprado más extractos bancarios de los últimos 3 meses por USD 2.000 para manutención inicial.', highlight: true },
        { label: 'Sin pasaje comprado', amount: '~USD 4.200', detail: 'USD 2.000 de manutención inicial más aprox. USD 2.200 adicionales estimados para cubrir pasaje ida y vuelta.' },
      ],
      infoCalloutTitle: 'Movimientos recientes y cuentas a tu nombre',
      infoCalloutBody: 'Presenta los PDF mensuales oficiales con tu nombre completo y saldo en USD o equivalente. Si recibiste una transferencia familiar grande cerca de la fecha, acompaña un respaldo simple de origen.',
      warningCalloutTitle: 'Sin aval de padres estándar ni tarjetas de crédito',
      warningCalloutBody: `${uy.funds.parentsGuarantorNote} ${uy.funds.creditCardWarning}`,
    },
    phaseA: {
      title: 'Turno por correo en Montevideo y alerta de pasaportes',
      summary: 'Cómo solicitar fecha en la Sección Consular antes de agotar el cupo anual de 100 visas.',
      paragraphs: [
        'A diferencia de los trimestres de Argentina, la Embajada del Japón en Montevideo suele recibir solicitudes de manera continua durante el año con turno previo solicitado por correo electrónico hasta completar los 100 cupos anuales.',
        'Antes de emitir certificados médicos o penales, consulta disponibilidad en la web oficial de la Embajada y coordina tu fecha de presentación presencial en Bulevar General Artigas 953.',
      ],
      bullets: [
        'Presentación presencial con turno previo solicitado por correo ante la Sección Consular.',
        'Pasaportes emitidos desde abril de 2025: si tu pasaporte uruguayo no especifica el lugar de nacimiento, consulta obligatoriamente por correo a la Sección Consular antes de iniciar el trámite.',
        'Puedes aplicar hasta el día previo a cumplir 31 años (y viajar o cursar tu año en Japón teniendo 31).',
      ],
      calloutVariant: 'danger',
      calloutTitle: 'Verifica tu pasaporte antes de sacar turno',
      calloutBody: 'Si renovaste o tramitaste tu pasaporte uruguayo a partir de abril de 2025 y no figura el lugar de nacimiento, confirma primero con la Sección Consular en Montevideo los pasos vigentes.',
    },
    phaseB: {
      title: 'Armar la carpeta documento por documento',
      summary: 'Los 11 ítems oficiales para Montevideo, sin engrapar y con el Plan de Viaje redactado obligatoriamente en inglés.',
      intro: 'Firma todos los documentos de puño y letra y verifica que todos los certificados estén vigentes el día de tu cita.',
      docs: [
        {
          number: 1,
          title: 'Pasaporte uruguayo vigente',
          tag: 'Original',
          tagTone: 'crimson',
          description: 'Original en buen estado con páginas libres disponibles (ideal vigencia superior a toda tu estadía).',
          antiRejectTip: 'Si fue emitido desde abril de 2025 sin lugar de nacimiento, consulta antes a la Sección Consular.',
        },
        {
          number: 2,
          title: 'Cédula de Identidad (CI) vigente',
          tag: 'Original y copia',
          tagTone: 'slate',
          description: 'Original y fotocopia legible frente y dorso acreditando residencia actual en Uruguay.',
        },
        {
          number: 3,
          title: 'Formulario de solicitud completo',
          tag: 'Firma ológrafa',
          tagTone: 'crimson',
          description: 'Formulario oficial completo sin campos ambiguos y firmado de puño y letra.',
          officialHref: uy.officialUrl,
          officialLabel: 'Ver instructivo y anexos en Embajada Uruguay',
        },
        {
          number: 4,
          title: '1 foto carnet 4,5 × 3,5 cm',
          tag: 'Fondo blanco',
          tagTone: 'amber',
          description: 'Fotografía reciente fondo blanco liso, impresa en papel fotográfico de buena calidad.',
        },
        {
          number: 5,
          title: 'Currículum Vitae (Anexo 1)',
          tag: 'Anexo 1',
          tagTone: 'slate',
          description: 'Plantilla oficial completa en orden cronológico claro con tus estudios y trayectoria laboral.',
        },
        {
          number: 6,
          title: 'Plan de viaje detallado mes a mes en inglés (Anexo 2)',
          tag: 'Obligatorio en inglés',
          tagTone: 'crimson',
          description: 'Itinerario mes por mes redactado en inglés explicando ciudades, actividades culturales y motivos de elección de cada destino.',
          bullets: [
            'Evita frases genéricas como "Visit Tokyo" repetidas todo el año.',
            'Aplica la regla 80 % turismo y cultura (Tokio, Kamakura, Nagano, Kioto, Osaka, Fukuoka, Sapporo) y 20 % trabajo ocasional.',
          ],
          antiRejectTip: 'Presentar tu Plan de Viaje en español o con enfoque laboral full-time es motivo directo de observación o rechazo.',
        },
        {
          number: 7,
          title: 'Nota de motivación',
          tag: '4 bloques',
          tagTone: 'slate',
          description: 'Carta en formato libre explicando quién eres, qué experiencias culturales buscas en Japón, cómo te sostendrás con tus ahorros y qué proyecto retomarás al volver a Uruguay.',
        },
        {
          number: 8,
          title: 'Declaración jurada NHI (Anexo 3) o seguro internacional',
          tag: 'Sin pago previo',
          tagTone: 'emerald',
          description: 'Puedes presentar el Anexo 3 firmado comprometiéndote a inscribirte en el Seguro Nacional de Salud japonés (NHI) al llegar, o bien un contrato de seguro médico internacional.',
        },
        {
          number: 9,
          title: 'Certificado médico reciente',
          tag: 'Apto físico',
          tagTone: 'slate',
          description: 'Apto físico general emitido por médico habilitado con firma, sello y fecha reciente.',
        },
        {
          number: 10,
          title: 'Certificado de antecedentes penales',
          tag: 'Vigente',
          tagTone: 'slate',
          description: 'Emitido por la autoridad uruguaya competente dentro de su plazo de validez.',
        },
        {
          number: 11,
          title: 'Extractos bancarios de los últimos 3 meses (+ pasaje si aplica)',
          tag: 'Titular',
          tagTone: 'crimson',
          description: 'USD 2.000 con pasaje ida y vuelta emitido, o aprox. USD 4.200 sin pasaje comprado. Titularidad y movimientos legibles.',
        },
      ],
      planCalloutTitle: 'Coherencia entre Plan de Viaje y Nota de Motivación',
      planCalloutBody: 'Asegúrate de que las regiones, estaciones y fechas que mencionas en tu Nota de Motivación coincidan exactamente con tu Plan de Viaje en inglés.',
    },
    phaseC: {
      title: 'El día en la Embajada en Montevideo',
      summary: 'Qué llevar a tu cita en Bulevar General Artigas 953 y ficha consular.',
      doTitle: 'Qué llevar y hacer en Montevideo',
      dontTitle: 'Qué evitar en ventanilla',
      doItems: [
        'Entrega todas las hojas sueltas ordenadas sin engrapar.',
        'Lleva tu Plan de Viaje completamente redactado en inglés.',
        'Verifica firmas manuscritas en el formulario y en el Anexo 3.',
        'Lleva Cédula de Identidad original, copia legible y pasaporte vigente.',
      ],
      dontItems: [
        'No engrapes ni perfores la documentación.',
        'No presentes estados de tarjeta de crédito como prueba de fondos.',
        'No declares intención de radicarte definitivamente ni trabajar todo el año para ahorrar.',
        'No olvides que solo se devuelve el pasaporte y no se informan motivos de rechazo.',
      ],
      embassy: {
        embassyName: uy.embassyName,
        address: 'Bulevar General Artigas 953, Montevideo',
        submissionSummary: uy.submissionMode,
        missingFieldsNote: 'El correo electrónico consular para pedir turno, el teléfono y los horarios exactos de atención presencial se confirman directamente en la web oficial de la Embajada del Japón en Uruguay.',
      },
    },
    phaseD: {
      title: 'Después de aplicar: retiro, ingreso y reingreso',
      summary: 'Plazos habituales tras la presentación en Montevideo y reglas de viaje.',
      steps: [
        { title: 'Evaluación consular (~5 días hábiles)', body: 'La tramitación suele completarse en aproximadamente 5 días hábiles. En caso de rechazo, no se informan motivos (art. 3.1.10 Ley de Procedimiento Administrativo de Japón) y rige bloqueo habitual de 6 meses.' },
        { title: 'Retiro del pasaporte visado', body: 'Retira tu pasaporte visado en la Embajada en Montevideo en la fecha indicada al entregar la carpeta.' },
        { title: '90 días para aterrizar y 1 año en Japón', body: 'Tienes 3 meses desde la emisión para ingresar a territorio japonés. Dentro de los primeros 14 días en tu municipio debes empadronarte e inscribirte al NHI (obligatorio, sobre todo si presentaste el Anexo 3).' },
      ],
      reentryCalloutTitle: 'Entrada única y Permiso Especial de Reingreso',
      reentryCalloutBody: 'Si durante tu año en Japón haces un viaje corto a otro país de Asia, solicita el Permiso Especial de Reingreso (Minashi Sainyukoku Kyoka) marcando la casilla correspondiente al salir en migraciones y presentando tu Zairyu Card junto con tu pasaporte.',
    },
    faqs: [
      {
        question: '¿El Plan de Viaje en Uruguay puede presentarse en español?',
        answer: 'No. A diferencia de otras embajadas hispanohablantes, Montevideo exige el Plan de Viaje detallado mes a mes (formulario Anexo 2) redactado obligatoriamente en inglés.',
      },
      {
        question: '¿Puedo usar una cuenta bancaria de mis padres en Uruguay?',
        answer: 'La página oficial de la Embajada en Montevideo pide extractos bancarios de los últimos 3 meses a nombre del solicitante y no contempla aval de padres en el listado estándar.',
      },
      {
        question: '¿Sirve el Anexo 3 en lugar de contratar seguro de viaje privado?',
        answer: 'Sí. Para el trámite consular en Montevideo puedes presentar el Anexo 3 firmado comprometiéndote a afiliarte al NHI al llegar, o bien una póliza médica internacional.',
      },
      {
        question: '¿Cuánto tiempo tengo para viajar tras obtener la visa?',
        answer: 'Dispones de 90 días (3 meses) desde la fecha de emisión para entrar a Japón. Tu año completo de estadía comienza el día en que ingresas por migraciones.',
      },
    ],
    ctaTopic: 'Cómo aplicar a la Working Holiday Japón desde Uruguay',
    ctaTitle: '¿Quieres revisar tu Plan de Viaje en inglés y tus extractos antes de ir a Montevideo?',
    ctaDescription: 'Controlamos contigo la redacción en inglés del Plan de Viaje, tu Nota de Motivación y el orden completo de tu carpeta para reducir observaciones.',
    ctaWhatsappLabel: 'Revisar mi carpeta Uruguay por WhatsApp',
  },

  panama: {
    code: 'PA',
    slug: 'panama',
    navCode: 'pa',
    flag: 'pa',
    countryName: 'Panamá',
    demonym: 'panameños',
    canonicalPath: '/working-holiday/como-aplicar-panama',
    hubPath: '/working-holiday/panama',
    seoTitle: 'Cómo Aplicar Working Holiday Japón desde Panamá (2027)',
    seoDescription:
      'Paso a paso Working Holiday Japón en Ciudad de Panamá (2027): ventanilla sin cita lun–vie 8:30–12:00, fondos en balboas y fechas de pasaje.',
    seoKeywords:
      'como aplicar working holiday japon panama 2027, embajada japon ciudad de panama sin cita, working holiday panama balboas 4200 2200, record policivo working holiday japon',
    articleTitle: 'Cómo Aplicar a la Working Holiday Japón desde Panamá (Paso a Paso 2027)',
    heroTitle: 'Cómo aplicar a la Working Holiday Japón desde Panamá',
    heroHighlight: 'desde Panamá',
    heroSubtitle:
      'Guía paso a paso del convenio vigente desde el 1 de noviembre de 2026: cómo llegar a ventanilla sin cita previa por orden de llegada, acreditar fondos en balboas y alinear tu Plan de Viaje con los vuelos.',
    statusLabel: 'Vigente desde nov. 2026 · 100 cupos sin cita',
    statusTone: 'open',
    readTime: '10 min',
    miniReqSummary:
      'Debes tener pasaporte panameño vigente, entre 18 y 30 años inclusive al presentar la solicitud, residir en Panamá y viajar sin dependientes.',
    kpis: [
      { icon: 'ticket', label: 'Cupos anuales', value: '100 / año', sublabel: 'Asignación por orden de llegada.', tone: 'rose', badge: 'Sin cita' },
      { icon: 'wallet', label: 'Costo de visa', value: 'Gratuita', sublabel: 'B/. 0 (confirmado FAQ oficial dic. 2026).', tone: 'mint', badge: 'B/. 0' },
      { icon: 'clock', label: 'Ventanilla', value: '8:30 a 12:00', sublabel: 'Lunes a viernes (excepto feriados).', tone: 'amber', badge: 'Presencial' },
      { icon: 'calendar', label: 'Demora estimada', value: '~5 días hábiles', sublabel: 'Con carpeta completa en ventanilla.', tone: 'sky' },
    ],
    timelineSubtitle: 'Al asignarse por orden de llegada y sin cita previa, llevar la carpeta impecable al primer intento marca la diferencia.',
    timelineSteps: [
      { number: 1, title: 'Confirma cupos vigentes en la web', pill: '100 / año', pillTone: 'crimson', description: 'Revisa los avisos actualizados de la Embajada en Ciudad de Panamá antes de ir.' },
      { number: 2, title: 'Reúne fondos en cuenta propia', pill: '3 meses banco', pillTone: 'slate', description: 'B/. 4.200 sin pasaje o B/. 2.200 con pasaje de ida y vuelta emitido.' },
      { number: 3, title: 'Saca récord policivo y apto médico', pill: 'Vigentes', pillTone: 'slate', description: 'Certificado nacional de antecedentes penales y certificado médico reciente.' },
      { number: 4, title: 'Alinea Plan de Viaje y vuelos', pill: 'Fechas exactas', pillTone: 'crimson', description: 'Las fechas del Plan de Viaje deben coincidir exactamente con tus pasajes o reservas.' },
      { number: 5, title: 'Preséntate sin cita en ventanilla', pill: 'Lun–vie 8:30–12', pillTone: 'amber', description: 'Acude temprano con la carpeta sin engrapar y firmas manuscritas originales.' },
      { number: 6, title: 'Retira en ~5 días y viaja', pill: '90 días ingreso', pillTone: 'emerald', description: 'Tienes 3 meses para entrar a Japón. Al regresar a Panamá envías cuestionario de cierre.' },
    ],
    financial: {
      headlineLabel: 'Solvencia mínima en balboas / USD (1:1)',
      headlineAmount: 'B/. 2.200 a B/. 4.200',
      headlineSubtext: 'Extractos bancarios oficiales de los últimos 3 meses a nombre del solicitante (titular o cotitular). Equivalencia directa 1:1 con USD.',
      visaFeeValue: 'Gratuita (B/. 0)',
      rows: [
        { label: 'Sin pasaje de avión comprado', amount: 'B/. 4.200', detail: 'Estados de cuenta bancarios oficiales de los últimos 3 meses a tu nombre con membrete y movimientos legibles.', highlight: true },
        { label: 'Con pasaje de ida y vuelta emitido', amount: 'B/. 2.200', detail: 'Billetes emitidos ida y vuelta más extractos bancarios de 3 meses (manutención inicial a partir de B/. 2.000).' },
      ],
      infoCalloutTitle: 'Respaldo de movimientos recientes',
      infoCalloutBody: 'Evita depositar todo el saldo de golpe justo antes de presentar la carpeta sin justificante. Si hubo un bono o transferencia familiar reciente, lleva un respaldo breve de origen.',
      warningCalloutTitle: 'No se admite cuenta de padres ni tarjetas de crédito',
      warningCalloutBody: `${pa.funds.parentsGuarantorNote} ${pa.funds.creditCardWarning}`,
    },
    phaseA: {
      title: 'Presentación presencial sin cita previa (orden de llegada)',
      summary: 'Cómo aprovechar la ventanilla abierta de lunes a viernes en Ciudad de Panamá sin perder el viaje.',
      paragraphs: [
        'El convenio Working Holiday Panamá y Japón entró oficialmente en vigor el 1 de noviembre de 2026 con un cupo de 100 visas anuales gratuitas (B/. 0), por lo que 2027 es su primer año calendario completo.',
        'La presentación se realiza presencialmente SIN cita previa en la ventanilla de la Embajada en Ciudad de Panamá, de lunes a viernes de 8:30 a 12:00 (excepto feriados), por estricto orden de llegada hasta agotar el cupo anual.',
      ],
      bullets: [
        'Sin cita previa: llega temprano en el horario de 8:30 a 12:00 con la carpeta 100 % revisada.',
        'Consulta siempre la página oficial y el FAQ antes de trasladarte para verificar feriados y disponibilidad de los 100 cupos.',
        'Puedes aplicar hasta el día previo a cumplir 31 años (y cursar el año en Japón teniendo 31).',
      ],
      calloutVariant: 'tip',
      calloutTitle: 'Por qué no conviene ir con un documento incompleto',
      calloutBody: 'Como el cupo anual es de 100 plazas por orden de llegada, volver otro día por una fecha desalineada en el Plan de Viaje o una foto mal pegada puede hacerte perder tu turno en la cola del cupo.',
    },
    phaseB: {
      title: 'Armar la carpeta documento por documento',
      summary: 'Los 10 documentos requeridos en Ciudad de Panamá, sin engrapar y con coincidencia exacta de fechas.',
      intro: 'Firma de puño y letra donde corresponda, escribe "N/A" en los casilleros que no apliquen y prefiere el inglés para CV, Plan de Viaje y Nota de Motivación (se acepta español).',
      docs: [
        {
          number: 1,
          title: 'Pasaporte panameño vigente',
          tag: 'Original',
          tagTone: 'crimson',
          description: 'Original en perfecto estado con páginas de visado libres disponibles (ideal vigencia mayor a 1 año desde tu ingreso).',
        },
        {
          number: 2,
          title: 'Cédula de identidad personal vigente',
          tag: 'Original y copia',
          tagTone: 'slate',
          description: 'Original y fotocopia legible frente y dorso acreditando residencia actual en Panamá.',
        },
        {
          number: 3,
          title: 'Formulario de solicitud + foto 4,5 × 3,5 cm',
          tag: 'Firma ológrafa',
          tagTone: 'crimson',
          description: 'Formulario consular completo ("N/A" donde no aplique), firmado de puño y letra, con foto reciente fondo blanco en papel fotográfico real pegada sin ganchos.',
          officialHref: pa.officialUrl,
          officialLabel: 'Ver formularios en Embajada Panamá',
        },
        {
          number: 4,
          title: 'Currículum Vitae (CV)',
          tag: 'Inglés o español',
          tagTone: 'slate',
          description: 'Historial académico y laboral actualizado en orden cronológico. Preferentemente en inglés (acepta español).',
        },
        {
          number: 5,
          title: 'Plan de viaje coincidente con las fechas del pasaje',
          tag: 'Fechas exactas',
          tagTone: 'crimson',
          description: 'Itinerario estimado mes a mes por Japón (Kanto, Kansai, Alpes Japoneses, Hokkaido o Kyushu) con enfoque 80 % turismo y 20 % trabajo ocasional.',
          antiRejectTip: 'La Embajada en Panamá exige que las fechas de inicio y cierre del Plan de Viaje coincidan exactamente con tus pasajes o reservas de ida y vuelta.',
        },
        {
          number: 6,
          title: 'Nota de motivación',
          tag: 'Enfoque cultural',
          tagTone: 'slate',
          description: 'Carta en formato libre (preferentemente en inglés; acepta español) exponiendo tu interés cultural por Japón y tus planes al regresar a Panamá.',
        },
        {
          number: 7,
          title: 'Declaración jurada NHI firmada a mano o seguro internacional',
          tag: 'Sin pago previo',
          tagTone: 'emerald',
          description: 'El FAQ oficial confirma que no te exigen comprar seguro privado por adelantado: puedes entregar la declaración jurada firmada a mano comprometiéndote a afiliarte al NHI al llegar, o una póliza médica internacional.',
        },
        {
          number: 8,
          title: 'Certificado médico de buena salud',
          tag: 'Reciente',
          tagTone: 'slate',
          description: 'Apto físico general reciente emitido por médico habilitado.',
        },
        {
          number: 9,
          title: 'Récord policivo / Certificado de antecedentes penales',
          tag: 'Vigente',
          tagTone: 'slate',
          description: 'Certificado nacional de antecedentes penales vigente emitido por la autoridad panameña competente.',
        },
        {
          number: 10,
          title: 'Extractos bancarios de los últimos 3 meses',
          tag: 'B/. 4.200 o 2.200',
          tagTone: 'crimson',
          description: 'Cuenta propia como titular o cotitular (NO cuenta de padres ni tarjetas de crédito): B/. 4.200 sin pasaje o B/. 2.200 con pasaje de ida y vuelta emitido.',
        },
      ],
      planCalloutTitle: 'Requisito adicional al regresar a Panamá',
      planCalloutBody: 'El programa Panamá y Japón contempla enviar un cuestionario de retroalimentación a la Embajada cuando regreses a Panamá tras finalizar tu experiencia.',
    },
    phaseC: {
      title: 'El día en la Embajada en Ciudad de Panamá',
      summary: 'Buenas prácticas en ventanilla sin cita previa y ficha consular verificada.',
      doTitle: 'Qué llevar y revisar antes de ir',
      dontTitle: 'Qué evitar en ventanilla',
      doItems: [
        'Acude de lunes a viernes entre 8:30 y 12:00 (verifica feriados panameños y japoneses).',
        'Lleva todas las hojas sin engrapar ni abrochar, con firmas manuscritas.',
        'Revisa que la fecha de llegada del pasaje o reserva sea idéntica al Día 1 del Plan de Viaje y del Formulario.',
        'Lleva cédula original y copia, pasaporte vigente y los 3 estados de cuenta completos.',
      ],
      dontItems: [
        'No engrapes los documentos ni pegues la foto con grapas.',
        'No presentes cuentas de padres ni límites de tarjeta de crédito.',
        'No escribas que viajas a ahorrar dinero trabajando todo el año ni a radicarte en Japón.',
        'No esperes devolución de documentos (solo devuelven el pasaporte) ni explicaciones en caso de rechazo.',
      ],
      embassy: {
        embassyName: pa.embassyName,
        schedule: 'Lunes a viernes de 8:30 a 12:00 (excepto feriados), presencial sin cita previa.',
        submissionSummary: pa.submissionMode,
        missingFieldsNote: 'La dirección exacta actual, el teléfono, el correo electrónico consular y los avisos de cupos remanentes deben validarse directamente en la web oficial de la Embajada de Japón en Panamá.',
      },
    },
    phaseD: {
      title: 'Después de aplicar: plazos, ingreso y cuestionario de retorno',
      summary: 'Qué sigue después de entregar tu carpeta en Ciudad de Panamá.',
      steps: [
        { title: 'Evaluación (~5 días hábiles)', body: 'Con expediente completo, la resolución demora aproximadamente 5 días hábiles. No se informan motivos de rechazo y solo se devuelve el pasaporte.' },
        { title: '90 días para aterrizar en Japón', body: 'Tienes 3 meses desde la emisión de la visa para ingresar a Japón. Tu año legal de estadía (365 días) empieza al pasar migraciones y recibir tu Zairyu Card.' },
        { title: 'NHI en Japón y cuestionario al volver', body: 'Dentro de los 14 días de empadronarte debes darte de alta en el Seguro Nacional de Salud (NHI). Al regresar a Panamá al cierre de tu año, recuerda enviar el cuestionario de retroalimentación de la Embajada.' },
      ],
      reentryCalloutTitle: 'Entrada única y Permiso Especial de Reingreso',
      reentryCalloutBody: 'Tu visa es de entrada única. Si durante tu año haces un viaje corto fuera de Japón, marca la casilla de Permiso Especial de Reingreso (Minashi Sainyukoku Kyoka) al salir en el aeropuerto y presenta tu pasaporte junto con la Zairyu Card.',
    },
    faqs: [
      {
        question: '¿Realmente no hace falta sacar cita previa en Ciudad de Panamá?',
        answer: 'Correcto. Según la información oficial verificada, la presentación es presencial sin cita previa, de lunes a viernes de 8:30 a 12:00 (excepto feriados), por orden de llegada hasta completar los 100 cupos anuales.',
      },
      {
        question: '¿La visa Working Holiday tiene algún costo en Panamá?',
        answer: 'No. El FAQ oficial de la Embajada de Japón en Panamá (diciembre de 2026) confirma que es gratuita (B/. 0).',
      },
      {
        question: '¿Puedo presentar extractos bancarios de la cuenta de mis padres?',
        answer: 'No. Según el FAQ oficial, la cuenta debe estar a nombre del solicitante como titular o cotitular; no se admiten cuentas de padres ni tarjetas de crédito.',
      },
      {
        question: '¿Qué ocurre si las fechas de mi pasaje no coinciden con el Plan de Viaje?',
        answer: 'La Embajada en Panamá exige coincidencia exacta entre las fechas del Plan de Viaje y las de los pasajes o reservas presentados. Revísalas antes de entregar tu carpeta.',
      },
    ],
    ctaTopic: 'Cómo aplicar a la Working Holiday Japón desde Panamá',
    ctaTitle: '¿Quieres validar tu Plan de Viaje y la coincidencia de fechas antes de ir a ventanilla?',
    ctaDescription: 'Revisamos contigo los anexos, la alineación exacta con tus vuelos, los 3 extractos en balboas y tu carta de motivación para que llegues sobre seguro.',
    ctaWhatsappLabel: 'Revisar mi carpeta Panamá por WhatsApp',
  },
};
