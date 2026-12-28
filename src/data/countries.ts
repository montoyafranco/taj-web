import type { FlagCode } from '../components/FlagIcon.astro';

export type CountryCode = 'AR' | 'CL' | 'ES' | 'MX' | 'UY' | 'PA' | 'OTHER';

export type InsuranceConsularRequirement =
  | 'at_pickup'
  | 'declaration_or_policy'
  | 'not_required_consular'
  | 'depends_on_visa';

export interface CountryFundsInfo {
  summary: string;
  tiers: string[];
  currency: string;
  statementMonths: string;
  allowsParentsGuarantor: boolean;
  parentsGuarantorNote: string;
  creditCardWarning: string;
}

export interface CountryInsuranceInfo {
  consularRequirement: InsuranceConsularRequirement;
  consularLabel: string;
  consularDetail: string;
  nhiLegalNote: string;
}

export interface CountryDocItem {
  id: string;
  label: string;
  detail: string;
}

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
  howToApplyRoute?: string;
  ctaLabel: string;
  selectorSlug: string;
  // Campos estructurados y verificados (dic. 2026), fuente única para selector y guías
  annualQuota: string;
  quotaCycle: string;
  ageRule: string;
  funds: CountryFundsInfo;
  insurance: CountryInsuranceInfo;
  visaFee: string;
  entryValidity: string;
  processingTime: string;
  submissionMode: string;
  embassyName: string;
  officialUrl: string;
  officialFaqUrl?: string;
  officialChecklistUrl?: string;
  lastVerified: string;
  formalRule: string;
  requiredDocs: CountryDocItem[];
  retirementItems?: string[];
  /** Referencia orientativa en JPY (1 USD ≈ ¥150, 1 EUR ≈ ¥165) usada solo para comparar en Arrival Runway */
  embassyFundsRefJpyWithoutFlight?: number;
  embassyFundsRefJpyWithReturn?: number;
  embassyFundsRefLabel?: string;
}

export const MOFA_WH_URL = 'https://www.mofa.go.jp/j_info/visit/w_holiday/index.html';
export const ISA_ACTIVITY_PERMIT_URL = 'https://www.moj.go.jp/isa/applications/procedures/16-8.html';
export const COUNTRIES_LAST_VERIFIED = '2026-12-28';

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
    route: '/working-holiday/argentina',
    howToApplyRoute: '/working-holiday/como-aplicar-argentina',
    ctaLabel: 'Ver guía Argentina 2027 →',
    selectorSlug: 'argentina',
    annualQuota: '400 visas/año',
    quotaCycle: '4 trimestres de 100 cupos (ene–mar, abr–jun, jul–sep, oct–dic). Para 2027 la recepción inicia el lunes 4 de enero de 2027; los turnos de enero 2027 ya cerraron y la reserva para febrero 2027 abre el lunes 4 de enero de 2027.',
    ageRule: '18 a 30 años inclusive al momento de entregar la solicitud (hasta el día previo a cumplir 31). Puedes ingresar y cursar el año teniendo 31.',
    funds: {
      summary: 'USD 4.000 sin pasajes · USD 3.000 con pasaje de ida · USD 2.000 con ida y vuelta (o equivalente en ARS al dólar oficial Banco Nación).',
      tiers: [
        'USD 4.000 (o equivalente ARS oficial BNA) sin pasajes comprados.',
        'USD 3.000 (o equivalente ARS oficial BNA) con pasaje de ida adquirido.',
        'USD 2.000 (o equivalente ARS oficial BNA) con pasajes de ida y vuelta adquiridos.',
      ],
      currency: 'USD (o ARS al tipo de cambio oficial del Banco Nación)',
      statementMonths: 'Últimos 3 meses',
      allowsParentsGuarantor: false,
      parentsGuarantorNote: 'NO se admite cuenta de padres ni garantes: la cuenta debe estar a nombre del solicitante como titular o cotitular.',
      creditCardWarning: 'Las tarjetas de crédito, líneas de crédito o préstamos NO sirven para demostrar fondos en Japón.',
    },
    insurance: {
      consularRequirement: 'declaration_or_policy',
      consularLabel: 'Anexo 5 (NHI) o póliza internacional',
      consularDetail: 'La Embajada NO obliga a contratar seguro privado antes de viajar: puedes presentar el Anexo 5 firmado a mano (compromiso de afiliarte al NHI al llegar) o una póliza de seguro médico internacional por la estadía.',
      nhiLegalNote: 'Al residir en Japón con visa > 3 meses es obligatorio legalmente afiliarse al Seguro Nacional de Salud (NHI / Kokumin Kenko Hoken) dentro de los 14 días de empadronarte (o Shakai Hoken si corresponde). Un seguro de viaje privado no reemplaza esa obligación legal.',
    },
    visaFee: 'Gratuita (¥0 / ARS 0).',
    entryValidity: '3 meses desde la emisión para ingresar a Japón (estadía de hasta 1 año desde la fecha de entrada).',
    processingTime: 'Aprox. 5 días hábiles.',
    submissionMode: 'Presencial con turno previo obligatorio en CABA (no se reciben carpetas sin turno). Residentes a >300 km de CABA pueden enviar por correo postal (bajo exclusiva responsabilidad del solicitante) o presentar mediante apoderado con poder en formato libre firmado a mano y copia de DNI del apoderado; en 2027 este mecanismo reemplaza al envío por correo electrónico. Si compras pasajes antes, las fechas deben coincidir con tu Plan de Viaje. En todos los casos el retiro del pasaporte con visa es personal y presencial.',
    embassyName: 'Embajada del Japón en Buenos Aires (Reglas 2027)',
    officialUrl: 'https://www.ar.emb-japan.go.jp/itpr_ja/NuevoAvisoWorkingHoliday03112020.html',
    officialFaqUrl: 'https://www.ar.emb-japan.go.jp/itpr_ja/WHpreguntasfrecuentes.html',
    lastVerified: COUNTRIES_LAST_VERIFIED,
    formalRule: 'NO abrochar ni engrapar ningún documento. Firmas siempre de puño y letra (sin firmas digitales ni escaneadas). Campos vacíos del formulario se completan con "N/A". Las embajadas no revelan motivos de rechazo (art. 3.1.10 Ley de Procedimiento Administrativo de Japón) y solo devuelven el pasaporte. Comprar pasajes antes no garantiza aprobación.',
    requiredDocs: [
      { id: 'ar-pasaporte', label: 'Pasaporte argentino vigente', detail: 'Mínimo 1 año de vigencia y páginas libres disponibles.' },
      { id: 'ar-dni', label: 'DNI físico vigente', detail: 'Original y fotocopia legible.' },
      { id: 'ar-form', label: 'Formulario de solicitud completo y firmado', detail: 'Escribir "N/A" donde no corresponda y firmar de puño y letra (no firmas digitales/escaneadas).' },
      { id: 'ar-foto', label: '1 foto 4,5 × 3,5 cm fondo blanco', detail: 'Impresa en papel fotográfico real y pegada en el formulario (no impresa digitalmente sobre la hoja).' },
      { id: 'ar-cv', label: 'Currículum Vitae (Anexo 1)', detail: 'Formato oficial de la embajada completo sin huecos (preferentemente en inglés; acepta español).' },
      { id: 'ar-plan', label: 'Plan de viaje estimado (Anexo 2)', detail: 'Itinerario mes a mes priorizando turismo e intercambio cultural (preferentemente en inglés; acepta español).' },
      { id: 'ar-motivacion', label: 'Nota de motivación', detail: 'Formato libre explicando interés cultural y planes al regresar (preferentemente en inglés; acepta español).' },
      { id: 'ar-nhi', label: 'Declaración jurada de inscripción al NHI (Anexo 5) o seguro médico', detail: 'Anexo 5 firmado a mano o póliza de seguro médico internacional.' },
      { id: 'ar-medico', label: 'Certificado médico', detail: 'Apto físico general emitido por médico matriculado.' },
      { id: 'ar-penales', label: 'Certificado nacional de antecedentes penales', detail: 'Emitido por el Registro Nacional de Reincidencia dentro de su vigencia.' },
      { id: 'ar-domicilio', label: 'Certificado de domicilio (comisaría o Registro Civil)', detail: 'NO se aceptan firmas digitales; si tu jurisdicción solo emite certificado digital, acompáñalo con factura de servicio u Obra Social a tu nombre, domicilio y fecha.' },
      { id: 'ar-fondos', label: 'Extractos bancarios (últimos 3 meses) + pasajes (si aplica)', detail: 'Titular o cotitular (NO padres ni tarjeta de crédito): USD 4.000 s/ pasajes, USD 3.000 c/ ida o USD 2.000 c/ ida y vuelta (o ARS oficial BNA).' },
    ],
    embassyFundsRefJpyWithoutFlight: 600000,
    embassyFundsRefJpyWithReturn: 300000,
    embassyFundsRefLabel: 'USD 4.000 s/ pasaje · USD 2.000 c/ ida y vuelta',
  },
  {
    code: 'CL',
    shortLabel: 'CL',
    name: 'Chile',
    flag: 'cl',
    hasWhAgreement: true,
    whStatus: 'Working Holiday Activa · 2027',
    quotaBadge: '200 cupos/año · CLP 94.000 al retirar',
    fundsSummary: 'Cartolas 3 meses (ref. USD 2.500–4.000; admite aval notarial de padres)',
    heroHeadline: 'Pasaporte chileno: 200 cupos anuales con cita online en Santiago.',
    heroNote: 'Admite aval económico de los padres con carta notarial. Pago único de CLP 94.000 en efectivo al retirar el visado + seguro 1 año.',
    route: '/working-holiday/chile',
    howToApplyRoute: '/working-holiday/como-aplicar-chile',
    ctaLabel: 'Ver guía Chile 2027 →',
    selectorSlug: 'chile',
    annualQuota: '200 visas/año',
    quotaCycle: 'Ciclo anual desde enero mediante formulario online único de cita previa (para ciclo 2027 abrió el 2 de noviembre de 2026).',
    ageRule: '18 a 30 años inclusive al momento de presentar y recepcionar la solicitud (antes de cumplir 31). Puedes ingresar y cursar el año teniendo 31.',
    funds: {
      summary: 'Cartolas de los últimos 3 meses (cuenta corriente, ahorro, Vista, RUT o depósito a plazo, sumables entre cuentas). Admite aval de padres con carta notarial.',
      tiers: [
        'La Embajada en Santiago no publica un piso rígido en USD en su lista 2027, sino "fondos razonables" para manutención inicial y pasaje de regreso (no exige comprar el vuelo antes).',
        'Cuentas en el extranjero aceptadas si son cuenta corriente/ahorro/depósito a plazo y muestran saldo equivalente en CLP con tipo de cambio al cierre de cada mes.',
      ],
      currency: 'CLP (o cuentas extranjeras con equivalente CLP y tipo de cambio en cada cierre)',
      statementMonths: 'Últimos 3 meses',
      allowsParentsGuarantor: true,
      parentsGuarantorNote: 'Admite aval de padre o madre adjuntando carta de garante notarial original + cartolas de los últimos 3 meses del garante + certificado de nacimiento.',
      creditCardWarning: 'NO se aceptan cheques de viaje, tarjetas de crédito ni préstamos como acreditación de fondos.',
    },
    insurance: {
      consularRequirement: 'at_pickup',
      consularLabel: 'Obligatorio AL RETIRAR (1 año)',
      consularDetail: 'No se exige al presentar la carpeta inicial, pero es OBLIGATORIO exhibir el Certificado de Seguro Internacional de Viaje de libre elección con cobertura mínima de 1 año al momento de retirar la visa aprobada.',
      nhiLegalNote: 'La Embajada aclara que el seguro privado de 1 año es complementario al Seguro Nacional de Salud de Japón (NHI): al residir > 3 meses igualmente debes inscribirte en el NHI dentro de los 14 días en tu municipio.',
    },
    visaFee: 'CLP 94.000 (pago únicamente en efectivo al retirar el visado aprobado; tasa vigente desde 1 jul. 2026).',
    entryValidity: '90 días desde la emisión para ingresar a Japón (estadía de hasta 1 año desde la entrada).',
    processingTime: '4.º día hábil contado desde el día siguiente a la recepción.',
    submissionMode: 'Presentación y retiro estrictamente personal en Santiago (Av. Ricardo Lyon 520, Providencia) con cita previa asignada por formulario online; sin correo ni representantes.',
    embassyName: 'Embajada de Japón en Santiago (Ciclo 2027)',
    officialUrl: 'https://www.cl.emb-japan.go.jp/itpr_es/WorkingHolidayChileJapon.html',
    officialFaqUrl: 'https://www.cl.emb-japan.go.jp/itpr_ja/qawh.html',
    officialChecklistUrl: 'https://www.cl.emb-japan.go.jp/files/101105641.pdf',
    lastVerified: COUNTRIES_LAST_VERIFIED,
    formalRule: 'NO engrapar ni corchetear los documentos. Firma manuscrita en tinta negra o azul ("N/A" o "Ninguno" en campos sin datos). Ningún documento presentado se devuelve (salvo el pasaporte). La Embajada no informa motivos de rechazo (art. 3.1.10 Ley de Procedimiento Administrativo de Japón).',
    requiredDocs: [
      { id: 'cl-pasaporte', label: 'Pasaporte chileno original', detail: 'Mínimo 6 meses de vigencia y al menos 3 páginas en blanco.' },
      { id: 'cl-form', label: 'Formulario de solicitud en español', detail: 'Firma manuscrita en tinta negra o azul; escribir "N/A" o "Ninguno" donde corresponda.' },
      { id: 'cl-foto', label: '1 foto color 35 × 45 mm de estudio fotográfico', detail: 'Impresa en papel fotográfico de calidad, tomada en los últimos 6 meses.' },
      { id: 'cl-pasaje', label: 'Comprobante de reserva de pasaje de ida', detail: 'Con escalas, tránsito y llegada a Japón visibles (si requiere visa de tránsito e-Visa/ESTA/eTA, gestionarla aparte).' },
      { id: 'cl-cv', label: 'Currículum Vitae actualizado', detail: 'Formato oficial de la embajada redactado en español.' },
      { id: 'cl-plan', label: 'Resumen de actividades previstas mes a mes', detail: 'Formato oficial de la embajada en español.' },
      { id: 'cl-motivacion', label: 'Declaración de intenciones / carta de motivación', detail: 'Mínimo 1 página A4 redactada a computador (no repetir solo el itinerario).' },
      { id: 'cl-penales', label: 'Certificado de antecedentes penales', detail: 'Para fines especiales o particulares (sin apostilla).' },
      { id: 'cl-medico', label: 'Certificado médico de aptitud física', detail: 'Acreditando condiciones aptas para viajar y participar en Working Holiday.' },
      { id: 'cl-fondos', label: 'Cartolas / extractos bancarios de los últimos 3 meses', detail: 'Cuenta corriente, ahorro, Vista, RUT o depósito a plazo con nombre y dirección (o aval notarial de padres). NO tarjetas de crédito ni préstamos.' },
    ],
    retirementItems: [
      'Comprobante de retiro emitido al presentar la carpeta.',
      'CLP 94.000 exactos en efectivo (único medio de pago aceptado).',
      'Certificado de Seguro Internacional de Viaje de libre elección con cobertura mínima de 1 año.',
    ],
    embassyFundsRefJpyWithoutFlight: 600000,
    embassyFundsRefJpyWithReturn: 300000,
    embassyFundsRefLabel: 'Fondos razonables (cartolas 3 meses · sin monto fijo publicado)',
  },
  {
    code: 'ES',
    shortLabel: 'ES',
    name: 'España',
    flag: 'es',
    hasWhAgreement: true,
    whStatus: 'Working Holiday Activa · 2027',
    quotaBadge: '700 cupos/año (MOFA dic. 2026) · Gratuita (€0)',
    fundsSummary: '€4.000 (~USD 4.300) s/ billete · €3.000 c/ ida · €2.000 i/v (saldo ≤15 días)',
    heroHeadline: 'Pasaporte español: 700 cupos anuales por demarcación consular.',
    heroNote: 'Certificado médico de últimas 3 semanas con fórmula literal, saldo bancario ≤15 días y admite garante familiar.',
    route: '/working-holiday/espana',
    howToApplyRoute: '/working-holiday/como-aplicar-espana',
    ctaLabel: 'Ver guía España 2027 →',
    selectorSlug: 'espana',
    annualQuota: '700 visas/año (según tabla MOFA, dic. 2026)',
    quotaCycle: 'Convocatoria anual desde el 1 de diciembre del año anterior por demarcación (Madrid, Barcelona y Las Palmas). Nota: el PDF antiguo de FAQ de Madrid mencionaba 500 (235/235/30); MOFA actual lista 700 anuales.',
    ageRule: '18 a 30 años inclusive al presentar formalmente la solicitud (antes de cumplir 31). Puedes viajar y cursar el año teniendo 31.',
    funds: {
      summary: '€4.000 sin billete · €3.000 con billete de ida · €2.000 con ida y vuelta (certificado de saldo actual expedido en los últimos 15 días).',
      tiers: [
        '€4.000 sin billete de avión.',
        '€3.000 con billete de avión de ida.',
        '€2.000 con billete de avión de ida y vuelta.',
      ],
      currency: 'EUR',
      statementMonths: 'Certificado de saldo actual expedido en los últimos 15 días',
      allowsParentsGuarantor: true,
      parentsGuarantorNote: 'Admite garante familiar (FAQ #18 y Lista de verificación): carta de garante firmada y fechada asumiendo gastos + copia DNI/pasaporte + documento acreditativo de vínculo (ej. certificado de nacimiento) + certificado de saldo bancario actual.',
      creditCardWarning: 'Las tarjetas de crédito, líneas de crédito o préstamos NO sirven para demostrar fondos en Japón.',
    },
    insurance: {
      consularRequirement: 'not_required_consular',
      consularLabel: 'NO exigido en ventanilla (Madrid)',
      consularDetail: 'La Embajada en Madrid NO exige póliza de seguro médico privado ni al presentar ni al retirar la visa: el FAQ oficial (#1) solo lo recomienda encarecidamente. Si aplicas en Barcelona o Las Palmas, confirma si solicitan algún anexo adicional.',
      nhiLegalNote: 'Al residir en Japón más de 3 meses sigue siendo obligatorio legalmente inscribirse en el Seguro Nacional de Salud (NHI) en el ayuntamiento dentro de los 14 días posteriores a fijar domicilio.',
    },
    visaFee: 'Gratuita (€0).',
    entryValidity: '3 meses desde la emisión para ingresar a Japón (estadía de hasta 1 año desde la entrada).',
    processingTime: 'Mínimo 5 días hábiles desde expediente completo.',
    submissionMode: 'Presencial con cita previa obligatoria según demarcación (Madrid, Barcelona o Las Palmas), entre 3 meses y 3 semanas antes del viaje; sin envío postal ni delegados. Recogida presencial (en Madrid de 14:15 a 16:15 sin cita; ciclo 2027 entrega desde el 11 ene. 2027).',
    embassyName: 'Embajada en Madrid / Consulados Generales (Ciclo 2027)',
    officialUrl: 'https://www.es.emb-japan.go.jp/itpr_es/00_000378.html',
    officialFaqUrl: 'https://www.es.emb-japan.go.jp/files/100941511.pdf',
    officialChecklistUrl: 'https://www.es.emb-japan.go.jp/files/101139348.pdf',
    lastVerified: COUNTRIES_LAST_VERIFIED,
    formalRule: 'Certificado médico expedido en las últimas 3 semanas con la fórmula literal obligatoria. Foto profesional en papel brillante (NO fotomatón). NO engrapar. NO devuelven documentos (salvo pasaporte). No revelan motivos de rechazo (art. 3.1.10 Ley de Procedimiento Administrativo de Japón).',
    requiredDocs: [
      { id: 'es-pasaporte', label: 'Pasaporte español válido', detail: 'Mínimo 2 páginas en blanco y vigencia mínima de 1 año desde la llegada a Japón.' },
      { id: 'es-form', label: 'Formulario de solicitud (Anexo A)', detail: 'Con letra de imprenta y firmado a mano con bolígrafo negro o azul ("N/A" o "Ninguno" si no aplica).' },
      { id: 'es-foto', label: '1 foto color 45 × 35 mm profesional', detail: 'En papel fotográfico brillante (NO fotomatón), tomada en los últimos 6 meses.' },
      { id: 'es-cv', label: 'Currículum Vitae actualizado (Anexo B)', detail: 'Formato oficial de la embajada/consulado.' },
      { id: 'es-plan', label: 'Resumen de actividades previstas mes a mes (Anexo C)', detail: 'Plan detallado y realista con enfoque cultural y turístico.' },
      { id: 'es-motivacion', label: 'Escrito de motivación', detail: 'Mínimo 1 página A4 explicando objetivos culturales en Japón.' },
      { id: 'es-medico', label: 'Documento médico expedido en las últimas 3 semanas', detail: 'Debe incluir literalmente: "gozar de buena salud sin padecer enfermedad grave ni contagiosa que impida viajar a Japón".' },
      { id: 'es-penales', label: 'Declaración jurada sobre antecedentes penales (Anexo D)', detail: 'Formulario oficial firmado por el solicitante.' },
      { id: 'es-fondos', label: 'Certificado de saldo bancario (expedido últimos 15 días)', detail: 'Nombre del titular, banco, fecha y saldo: €4.000 s/ billete, €3.000 c/ ida o €2.000 c/ ida y vuelta (o garante familiar). NO tarjetas de crédito.' },
      { id: 'es-billete', label: 'Comprobante de reserva/billete de avión (según tu caso)', detail: 'Con fechas/horas de salida, tránsito y entrada a Japón (comprar billete no garantiza la visa).' },
    ],
    embassyFundsRefJpyWithoutFlight: 660000,
    embassyFundsRefJpyWithReturn: 330000,
    embassyFundsRefLabel: '€4.000 s/ billete · €2.000 c/ ida y vuelta (ref. 1 € ≈ ¥165)',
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
    heroNote: 'Si tienes doble nacionalidad elegible (ES/AR/CL/UY/PA/IT/FR) aplicas con ese pasaporte; si no, Escuela de Idioma (28 h/sem), Trabajo, SSW o Nómada.',
    route: '/visas-sin-convenio',
    ctaLabel: 'Ver vías legales desde México →',
    selectorSlug: 'sin-convenio',
    annualQuota: 'Sin convenio Working Holiday',
    quotaCycle: 'No existe cupo bilateral WH Japón–México al 1 dic. 2026 (MOFA).',
    ageRule: 'Depende de la visa alternativa (Estudiante, Trabajo, Tokutei Ginou o Nómada Digital no tienen tope de 30 años).',
    funds: {
      summary: 'Varía según visa: Estudiante ~¥1.5M–¥2M/año; Nómada Digital ingresos ≥ ¥10.000.000/año.',
      tiers: [
        'Estudiante (Ryugaku): solvencia para matrícula + manutención (~¥1.5M–¥2M/año).',
        'Nómada Digital (6 meses): ingresos anuales remotos ≥ ¥10.000.000.',
      ],
      currency: 'JPY / USD (según escuela o visa)',
      statementMonths: 'Habitualmente 3 a 6 meses (según COE/escuela)',
      allowsParentsGuarantor: true,
      parentsGuarantorNote: 'La Visa de Estudiante admite patrocinador familiar directo acreditando vínculo y origen de fondos.',
      creditCardWarning: 'Las tarjetas de crédito, líneas de crédito o préstamos NO sirven para demostrar solvencia en visas japonesas.',
    },
    insurance: {
      consularRequirement: 'depends_on_visa',
      consularLabel: 'Según visa (Nómada exige ≥¥10M)',
      consularDetail: 'Para Nómada Digital (6 meses) se exige seguro médico privado internacional con cobertura ≥ ¥10.000.000. Para Estudiante/Trabajo/SSW se tramita COE y al llegar rige el seguro público.',
      nhiLegalNote: 'Quienes residen > 3 meses con Zairyu Card (Estudiante, Trabajo, SSW) deben inscribirse en el NHI o Shakai Hoken. La Visa Nómada Digital (6 meses) NO emite Zairyu Card ni da acceso al NHI.',
    },
    visaFee: 'Depende del tipo de visa regular solicitada.',
    entryValidity: '3 meses desde la emisión (para ingresar con COE/visa).',
    processingTime: 'COE: 1 a 3 meses · Estampado de visa: ~5 días hábiles.',
    submissionMode: 'Si tienes doble nacionalidad con convenio WH aplicas cumpliendo residencia/sede de ese país; si no, tramitas COE previo con escuela o empleador en Japón.',
    embassyName: 'MOFA / Inmigración de Japón (ISA) · Sin convenio WH',
    officialUrl: MOFA_WH_URL,
    officialFaqUrl: ISA_ACTIVITY_PERMIT_URL,
    lastVerified: COUNTRIES_LAST_VERIFIED,
    formalRule: 'En Visa de Estudiante (Ryugaku) el permiso Shikakugai Katsudo tiene tope estricto de 28 h/sem (solo relación de dependencia en general; apps de reparto independientes no suelen estar cubiertas).',
    requiredDocs: [
      { id: 'sc-doble', label: 'Verificar si calificas por doble ciudadanía con convenio WHV', detail: 'España, Italia, Francia, Alemania, Argentina, Chile, Uruguay, Panamá o Brasil permiten aplicar cumpliendo sus reglas de residencia.' },
      { id: 'sc-ryugaku', label: 'Opción 1: Visa de Estudiante (Ryugaku) + permiso Shikakugai Katsudo', detail: 'Requiere COE tramitado por escuela de japonés o universidad. Tope legal estricto de 28 h/semana.' },
      { id: 'sc-trabajo', label: 'Opción 2: Visa de Trabajo Profesional (Engineer / Specialist in Humanities)', detail: 'Exige título universitario o 10 años de experiencia acreditable + contrato con empresa japonesa.' },
      { id: 'sc-ssw', label: 'Opción 3: Specified Skilled Worker (Tokutei Ginou)', detail: 'Sectores específicos aprobando examen técnico + idioma japonés (JLPT N4 / JFT-Basic).' },
      { id: 'sc-nomada', label: 'Opción 4: Visa Nómada Digital (hasta 6 meses)', detail: 'Trabajo remoto con ingresos anuales ≥ ¥10 millones, país con acuerdo aplicable y seguro médico internacional ≥ ¥10 millones.' },
    ],
  },
  {
    code: 'UY',
    shortLabel: 'UY',
    name: 'Uruguay',
    flag: 'uy',
    hasWhAgreement: true,
    whStatus: 'Working Holiday Activa · 2027',
    quotaBadge: '100 cupos/año · Gratuita',
    fundsSummary: 'USD 2.000 + pasaje ida y vuelta (o ~USD 4.200 sin pasaje)',
    heroHeadline: 'Pasaporte uruguayo: 100 cupos anuales ante la Embajada en Montevideo.',
    heroNote: 'Plan de Viaje (Anexo 2) redactado en inglés mes a mes y compromiso de afiliación al NHI (Anexo 3).',
    route: '/working-holiday/uruguay',
    howToApplyRoute: '/working-holiday/como-aplicar-uruguay',
    ctaLabel: 'Ver guía Uruguay →',
    selectorSlug: 'uruguay',
    annualQuota: '100 visas/año',
    quotaCycle: 'Recepción continua durante el año con turno previo en Montevideo hasta agotar cupo anual.',
    ageRule: '18 a 30 años inclusive al aplicar a la visa (antes de cumplir 31). Puedes ingresar y cursar el año teniendo 31.',
    funds: {
      summary: 'USD 2.000 de manutención inicial + pasaje ida y vuelta emitido, o ~USD 2.200 adicionales para cubrir pasaje (~USD 4.200 total).',
      tiers: [
        'USD 2.000 con pasaje de ida y vuelta emitido.',
        '~USD 4.200 (USD 2.000 manutención + USD 2.200 estimados de pasajes) sin pasaje comprado.',
      ],
      currency: 'USD (extractos últimos 3 meses a nombre del solicitante)',
      statementMonths: 'Últimos 3 meses',
      allowsParentsGuarantor: false,
      parentsGuarantorNote: 'La página oficial pide extracto bancario a nombre del solicitante; no contempla aval de padres en el listado estándar.',
      creditCardWarning: 'Las tarjetas de crédito, líneas de crédito o préstamos NO sirven para demostrar fondos en Japón.',
    },
    insurance: {
      consularRequirement: 'declaration_or_policy',
      consularLabel: 'Anexo 3 (NHI) o póliza internacional',
      consularDetail: 'Puedes presentar el Anexo 3 (declaración jurada comprometiéndote a afiliarte al NHI al llegar) o el contrato de un seguro médico internacional válido por toda la estadía.',
      nhiLegalNote: 'Al residir en Japón más de 3 meses es obligatorio legalmente inscribirse en el Seguro Nacional de Salud (NHI) en el municipio dentro de los 14 días.',
    },
    visaFee: 'Gratuita (¥0 / UYU 0).',
    entryValidity: '3 meses desde la emisión para ingresar a Japón (estadía de hasta 1 año desde la entrada).',
    processingTime: 'Aprox. 5 días hábiles.',
    submissionMode: 'Solicitud presencial con turno previo ante la Embajada del Japón en Montevideo (Bulevar General Artigas 953). Alerta pasaportes uruguayos emitidos desde abril 2025 sin lugar de nacimiento: consultar previamente a la Sección Consular.',
    embassyName: 'Embajada del Japón en Montevideo',
    officialUrl: 'https://www.uy.emb-japan.go.jp/itpr_ja/11_000001_00260.html',
    lastVerified: COUNTRIES_LAST_VERIFIED,
    formalRule: 'El Plan de Viaje (Anexo 2) debe redactarse en INGLÉS detallando mes a mes actividades, destinos y motivos. NO engrapar hojas. Solo se devuelve el pasaporte. Las embajadas no revelan motivos de rechazo (art. 3.1.10 Ley de Procedimiento Administrativo de Japón).',
    requiredDocs: [
      { id: 'uy-pasaporte', label: 'Pasaporte uruguayo vigente', detail: 'Con páginas libres disponibles. Si fue emitido desde abril 2025 sin lugar de nacimiento, consultar antes a la Sección Consular.' },
      { id: 'uy-ci', label: 'Cédula de Identidad (CI) vigente', detail: 'Original y fotocopia.' },
      { id: 'uy-form', label: 'Formulario de solicitud completo', detail: 'Firmado de puño y letra.' },
      { id: 'uy-foto', label: '1 foto carnet 4,5 × 3,5 cm fondo blanco', detail: 'Impresa en papel fotográfico de calidad.' },
      { id: 'uy-cv', label: 'Currículum Vitae (Anexo 1)', detail: 'En formato oficial completo.' },
      { id: 'uy-plan', label: 'Plan de viaje detallado mes por mes en inglés (Anexo 2)', detail: 'Explicando actividades, destinos y motivos de elección de cada lugar.' },
      { id: 'uy-motivacion', label: 'Nota de motivación', detail: 'Formato libre exponiendo interés cultural.' },
      { id: 'uy-nhi', label: 'Declaración jurada de inscripción al NHI (Anexo 3) o seguro internacional', detail: 'Compromiso firmado de afiliación al NHI o póliza médica internacional.' },
      { id: 'uy-medico', label: 'Certificado médico', detail: 'Apto físico general reciente.' },
      { id: 'uy-penales', label: 'Certificado de antecedentes penales', detail: 'Emitido por autoridad uruguaya competente.' },
      { id: 'uy-fondos', label: 'Extracto bancario últimos 3 meses + pasajes (o fondos extra)', detail: 'USD 2.000 manutención + pasaje ida y vuelta o ~USD 2.200 adicionales. NO tarjetas de crédito.' },
    ],
    embassyFundsRefJpyWithoutFlight: 630000,
    embassyFundsRefJpyWithReturn: 300000,
    embassyFundsRefLabel: 'USD 4.200 s/ pasaje · USD 2.000 c/ ida y vuelta',
  },
  {
    code: 'PA',
    shortLabel: 'PA',
    name: 'Panamá',
    flag: 'pa',
    hasWhAgreement: true,
    whStatus: 'Working Holiday Activa · Vigente desde nov. 2026',
    quotaBadge: '100 cupos/año · Gratuita · Sin cita',
    fundsSummary: 'USD 4.200 (B/. 4.200) s/ pasaje · USD 2.200 (B/. 2.200) c/ ida y vuelta',
    heroHeadline: 'Pasaporte panameño: 100 cupos anuales gratuitos por orden de llegada.',
    heroNote: 'Convenio vigente desde nov. 2026. Atención lun–vie 8:30–12:00 sin cita previa. Las fechas del Plan de Viaje deben coincidir con tus pasajes.',
    route: '/working-holiday/panama',
    howToApplyRoute: '/working-holiday/como-aplicar-panama',
    ctaLabel: 'Ver guía Panamá →',
    selectorSlug: 'panama',
    annualQuota: '100 visas/año',
    quotaCycle: 'Vigente desde el 1 de noviembre de 2026. Asignación por orden de llegada hasta agotar el cupo anual.',
    ageRule: '18 a 30 años inclusive al presentar formalmente la solicitud (antes de cumplir 31). Puedes ingresar y cursar el año teniendo 31.',
    funds: {
      summary: 'B/. 4.200 sin pasaje comprado o B/. 2.200 con pasaje de ida y vuelta emitido (manutención inicial a partir de B/. 2.000).',
      tiers: [
        'B/. 4.200 sin pasaje de avión comprado.',
        'B/. 2.200 con pasaje de ida y vuelta comprado (cubre manutención inicial desde B/. 2.000).',
      ],
      currency: 'PAB / Balboas (equivalente 1:1 a USD)',
      statementMonths: 'Últimos 3 meses',
      allowsParentsGuarantor: false,
      parentsGuarantorNote: 'NO se admite cuenta de padres (FAQ oficial dic. 2026): la cuenta debe estar a nombre del solicitante como titular o cotitular.',
      creditCardWarning: 'Las tarjetas de crédito, líneas de crédito o préstamos NO sirven para demostrar fondos en Japón.',
    },
    insurance: {
      consularRequirement: 'declaration_or_policy',
      consularLabel: 'Declaración NHI firmada o póliza',
      consularDetail: 'No exige contratar seguro privado antes de viajar (FAQ oficial): puedes presentar declaración jurada firmada a mano comprometiéndote a afiliarte al NHI al llegar, o un contrato de seguro médico internacional.',
      nhiLegalNote: 'Al residir en Japón más de 3 meses es obligatorio legalmente inscribirse en el Seguro Nacional de Salud (NHI) dentro de los 14 días de empadronarte en el municipio.',
    },
    visaFee: 'Gratuita (B/. 0, confirmado en FAQ oficial dic. 2026).',
    entryValidity: '3 meses desde la emisión para ingresar a Japón (estadía de hasta 1 año desde la entrada).',
    processingTime: 'Aprox. 5 días hábiles.',
    submissionMode: 'Presentación presencial SIN cita previa en ventanilla en Ciudad de Panamá, lunes a viernes de 8:30 a 12:00 (excepto feriados), por orden de llegada. Incluye cuestionario de retroalimentación al regresar a Panamá.',
    embassyName: 'Embajada de Japón en Ciudad de Panamá (Vigente desde nov. 2026)',
    officialUrl: 'https://www.panama.emb-japan.go.jp/itpr_ja/11_000001_00938.html',
    officialFaqUrl: 'https://www.panama.emb-japan.go.jp/itpr_ja/11_000001_00943.html',
    lastVerified: COUNTRIES_LAST_VERIFIED,
    formalRule: 'Las fechas del Plan de Viaje deben coincidir exactamente con las de tus pasajes (ida y vuelta). NO engrapar hojas y firmar siempre de puño y letra ("N/A" donde no corresponda). Solo devuelven el pasaporte. Las embajadas no revelan motivos de rechazo.',
    requiredDocs: [
      { id: 'pa-pasaporte', label: 'Pasaporte panameño vigente', detail: 'Original en buen estado con páginas de visado libres.' },
      { id: 'pa-cedula', label: 'Cédula de identidad personal vigente', detail: 'Original y fotocopia legible acreditando residencia en Panamá.' },
      { id: 'pa-form', label: 'Formulario de solicitud completo + foto 4,5 × 3,5 cm', detail: 'Firmado de puño y letra ("N/A" si no aplica), foto fondo blanco en papel fotográfico pegada.' },
      { id: 'pa-cv', label: 'Currículum Vitae (CV)', detail: 'Preferentemente en inglés (se acepta español).' },
      { id: 'pa-plan', label: 'Plan de viaje coincidente con las fechas del pasaje', detail: 'Preferentemente en inglés (acepta español); fechas coincidentes con ida y vuelta.' },
      { id: 'pa-motivacion', label: 'Nota de motivación', detail: 'Formato libre (preferentemente en inglés; acepta español) con enfoque turístico/cultural.' },
      { id: 'pa-nhi', label: 'Declaración jurada NHI firmada a mano o seguro internacional', detail: 'Compromiso de inscripción al NHI al llegar o póliza médica internacional.' },
      { id: 'pa-medico', label: 'Certificado médico de buena salud', detail: 'Apto físico general emitido por médico habilitado.' },
      { id: 'pa-penales', label: 'Certificado nacional de antecedentes penales', detail: 'Emitido por autoridad panameña competente dentro de su validez.' },
      { id: 'pa-fondos', label: 'Extracto bancario últimos 3 meses (B/. 4.200 o B/. 2.200 + pasaje)', detail: 'Cuenta propia (titular o cotitular, NO padres ni tarjeta de crédito).' },
    ],
    embassyFundsRefJpyWithoutFlight: 630000,
    embassyFundsRefJpyWithReturn: 330000,
    embassyFundsRefLabel: 'B/. 4.200 s/ pasaje · B/. 2.200 c/ ida y vuelta',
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
    heroHeadline: 'Sin acuerdo Working Holiday bilateral: así puedes emigrar a Japón legalmente.',
    heroNote: 'Comparativa clara de Visa de Estudiante (Ryugaku), Trabajo Profesional, Specified Skilled Worker (SSW) y doble nacionalidad.',
    route: '/visas-sin-convenio',
    ctaLabel: 'Explorar visas sin convenio →',
    selectorSlug: 'sin-convenio',
    annualQuota: 'Sin convenio Working Holiday',
    quotaCycle: 'No existe cupo bilateral WH para Colombia, Perú, Ecuador, Bolivia, Paraguay, Venezuela ni Centroamérica (salvo Panamá).',
    ageRule: 'Depende de la visa alternativa (Estudiante, Trabajo, Tokutei Ginou o Nómada Digital no tienen tope de 30 años).',
    funds: {
      summary: 'Estudiante ~¥1.5M–¥2M/año (matrícula + manutención); Nómada Digital ingresos ≥ ¥10.000.000/año.',
      tiers: [
        'Estudiante (Ryugaku): solvencia para matrícula + manutención (~¥1.5M–¥2M/año).',
        'Nómada Digital (6 meses): ingresos anuales remotos ≥ ¥10.000.000.',
      ],
      currency: 'JPY / USD (según escuela o visa)',
      statementMonths: 'Habitualmente 3 a 6 meses (según COE/escuela)',
      allowsParentsGuarantor: true,
      parentsGuarantorNote: 'La Visa de Estudiante admite patrocinador familiar directo acreditando vínculo y origen de fondos.',
      creditCardWarning: 'Las tarjetas de crédito, líneas de crédito o préstamos NO sirven para demostrar solvencia en visas japonesas.',
    },
    insurance: {
      consularRequirement: 'depends_on_visa',
      consularLabel: 'Según visa (Nómada exige ≥¥10M)',
      consularDetail: 'Nómada Digital exige seguro privado internacional ≥ ¥10.000.000. En Estudiante/Trabajo/SSW rige el seguro público al residir.',
      nhiLegalNote: 'Toda residencia > 3 meses con Zairyu Card obliga a afiliarse al NHI o Shakai Hoken. Nómada Digital (6 meses) no emite Zairyu Card ni da acceso al NHI.',
    },
    visaFee: 'Depende de la visa regular solicitada.',
    entryValidity: '3 meses desde la emisión.',
    processingTime: 'COE: 1 a 3 meses · Visa: ~5 días hábiles.',
    submissionMode: 'Doble nacionalidad con convenio WH (cumpliendo residencia/sede de ese país) o COE previo tramitado por escuela o empleador en Japón.',
    embassyName: 'MOFA / Inmigración de Japón (ISA) · Sin convenio WH',
    officialUrl: MOFA_WH_URL,
    officialFaqUrl: ISA_ACTIVITY_PERMIT_URL,
    lastVerified: COUNTRIES_LAST_VERIFIED,
    formalRule: 'En Visa de Estudiante (Ryugaku) el permiso Shikakugai Katsudo tiene tope estricto de 28 h/sem (solo relación de dependencia en general; apps de reparto independientes no suelen estar cubiertas).',
    requiredDocs: [
      { id: 'sc-doble', label: 'Verificar si calificas por doble ciudadanía con convenio WHV', detail: 'España, Italia, Francia, Alemania, Argentina, Chile, Uruguay, Panamá o Brasil permiten aplicar cumpliendo sus reglas de residencia.' },
      { id: 'sc-ryugaku', label: 'Opción 1: Visa de Estudiante (Ryugaku) + permiso Shikakugai Katsudo', detail: 'Requiere COE tramitado por escuela de japonés o universidad. Tope legal estricto de 28 h/semana.' },
      { id: 'sc-trabajo', label: 'Opción 2: Visa de Trabajo Profesional (Engineer / Specialist in Humanities)', detail: 'Exige título universitario o 10 años de experiencia acreditable + contrato con empresa japonesa.' },
      { id: 'sc-ssw', label: 'Opción 3: Specified Skilled Worker (Tokutei Ginou)', detail: 'Sectores específicos aprobando examen técnico + idioma japonés (JLPT N4 / JFT-Basic).' },
      { id: 'sc-nomada', label: 'Opción 4: Visa Nómada Digital (hasta 6 meses)', detail: 'Trabajo remoto con ingresos anuales ≥ ¥10 millones, país con acuerdo aplicable y seguro médico internacional ≥ ¥10 millones.' },
    ],
  },
];

export const COUNTRY_MAP: Record<CountryCode, CountryConfig> = Object.fromEntries(
  COUNTRIES.map((c) => [c.code, c]),
) as Record<CountryCode, CountryConfig>;

export const DEFAULT_COUNTRY_CODE: CountryCode = 'AR';

export const WH_COUNTRIES_ORDER: CountryCode[] = ['AR', 'CL', 'ES', 'UY', 'PA'];
