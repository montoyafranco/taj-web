/**
 * Motor puro de cálculo para los simuladores de TeAyudoJapón.
 *
 * Notas técnicas:
 * - Sintaxis TypeScript 100 % borrable (sin `enum` ni parameter properties) para
 *   importación directa en Node 22/24 (`node --test`) y en Astro/Vite.
 * - Fuentes verificadas al 20 dic. 2026:
 *   - NTA No. 12020 (WH no residente 20,42 %): https://www.nta.go.jp/english/taxes/individual/12020.htm
 *   - NTA No. 1410 (Deducción salarial Reiwa 8/9 = 2026/2027): https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm
 *   - NTA No. 1199 (Deducción básica Reiwa 8/9 = 2026/2027): https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm
 *   - MHLW (Salarios mínimos regionales oct. 2026 / Reiwa 8): https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/minimumichiran/index.html
 */

export const FISCAL_YEAR_LABEL = '2026/2027 (Reiwa 8/9, vigente desde 1 dic. 2026)';
export const USD_EXCHANGE_RATE = 150; // Referencial editable visualmente: 1 USD ≈ ¥150
export const WEEKS_PER_MONTH = 4.33;
export const WH_NON_RESIDENT_WITHHOLDING_RATE = 0.2042; // NTA No. 12020 (incl. recargo reconstrucción)
export const RECONSTRUCTION_SURTAX_MULTIPLIER = 1.021; // Impuesto especial de reconstrucción (2,1 % sobre cuota)
export const MUNICIPAL_BASIC_DEDUCTION_ESTIMATE = 430000; // Base local orientativa Juminzei
export const MUNICIPAL_PER_CAPITA_ESTIMATE = 5000; // Cuota fija per cápita orientativa Juminzei
export const SIM_MONTHLY_DEFAULT = 3278;
export const ARRIVAL_KIT_DEFAULT = 25000;

export const NHI_ORIENTATIVE_RANGE = {
  min: 1800,
  default: 2200,
  max: 3500,
  note: 'Rango orientativo Año 1 sin ingresos previos en Japón. La tarifa exacta depende de tu municipio, edad e integrantes del hogar.',
} as const;

export type TaxProfile = 'wh_non_resident' | 'resident_salary' | 'freelance_delivery';

export type PrefectureZoneId =
  | 'tokio'
  | 'osaka'
  | 'hokkaido'
  | 'fukuoka'
  | 'promedio-nacional'
  | 'rural';

export interface PrefectureMinWage {
  id: PrefectureZoneId;
  label: string;
  minHourlyJpy: number;
  effectiveDate: string;
}

/**
 * Salarios mínimos legales por prefectura (MHLW, Reiwa 8 / octubre 2026).
 */
export const PREFECTURE_MIN_WAGES: readonly PrefectureMinWage[] = [
  { id: 'tokio', label: 'Tokio', minHourlyJpy: 1280, effectiveDate: '2026-10-01' },
  { id: 'osaka', label: 'Osaka / Kansai', minHourlyJpy: 1231, effectiveDate: '2026-10-01' },
  { id: 'hokkaido', label: 'Hokkaido (Sapporo)', minHourlyJpy: 1131, effectiveDate: '2026-10-01' },
  { id: 'fukuoka', label: 'Fukuoka', minHourlyJpy: 1114, effectiveDate: '2026-10-04' },
  { id: 'promedio-nacional', label: 'Promedio nacional (MHLW)', minHourlyJpy: 1177, effectiveDate: '2026-10-01' },
  { id: 'rural', label: 'Piso mínimo regional', minHourlyJpy: 1085, effectiveDate: '2026-10-01' },
] as const;

export function getMinWageForZone(zoneId: PrefectureZoneId): PrefectureMinWage {
  return (
    PREFECTURE_MIN_WAGES.find((z) => z.id === zoneId) ?? PREFECTURE_MIN_WAGES[0]
  );
}

export type UberScenarioId = 'conservador' | 'base' | 'activo';

export interface UberScenario {
  id: UberScenarioId;
  label: string;
  hourlyObservedJpy: number;
  description: string;
}

/**
 * Escenarios honestos para Uber Eats / reparto independiente (SIN curva ficticia de bonos/Quests).
 * Los bonos/Quests son campañas variables no garantizadas por la plataforma.
 */
export const UBER_SCENARIOS: readonly UberScenario[] = [
  {
    id: 'conservador',
    label: 'Conservador',
    hourlyObservedJpy: 1350,
    description: 'Días secos o aprendizaje inicial fuera de pico.',
  },
  {
    id: 'base',
    label: 'Base',
    hourlyObservedJpy: 1650,
    description: 'Franjas habituales de almuerzo/cena con ritmo constante.',
  },
  {
    id: 'activo',
    label: 'Activo',
    hourlyObservedJpy: 2050,
    description: 'Horarios pico optimizados y zonas de alta demanda (sin garantizar Quests).',
  },
] as const;

export function getUberScenario(scenarioId: UberScenarioId): UberScenario {
  return UBER_SCENARIOS.find((s) => s.id === scenarioId) ?? UBER_SCENARIOS[1];
}

/**
 * Deducción salarial (Kyuyo Shotoku Kojo), NTA No. 1410, años fiscales 2026 y 2027 (Reiwa 8/9).
 * Vigente desde el 1 de diciembre de 2026.
 *
 * - Hasta ¥2.200.000: ¥740.000 (mínimo garantizado)
 * - ¥2.200.001 a ¥3.600.000: salario × 30 % + ¥80.000
 * - ¥3.600.001 a ¥6.600.000: salario × 20 % + ¥440.000
 * - ¥6.600.001 a ¥8.500.000: salario × 10 % + ¥1.100.000
 * - Más de ¥8.500.000: ¥1.950.000 (tope)
 */
export function calcSalaryIncomeDeduction2026(annualGrossSalary: number): number {
  const gross = Math.max(0, Math.floor(annualGrossSalary));
  if (gross === 0) return 0;
  if (gross <= 2200000) return Math.min(gross, 740000);
  if (gross <= 3600000) return Math.floor(gross * 0.3 + 80000);
  if (gross <= 6600000) return Math.floor(gross * 0.2 + 440000);
  if (gross <= 8500000) return Math.floor(gross * 0.1 + 1100000);
  return 1950000;
}

/**
 * Deducción básica (Kiso Kojo), NTA No. 1199, años fiscales 2026 y 2027 (Reiwa 8/9).
 * Vigente desde el 1 de diciembre de 2026.
 *
 * Residentes (según Gokei Shotoku Kingaku / renta neta total):
 * - ≤ ¥4.890.000: ¥1.040.000
 * - ¥4.890.001 a ¥6.550.000: ¥670.000
 * - ¥6.550.001 a ¥23.500.000: ¥620.000
 * - ¥23.500.001 a ¥24.000.000: ¥480.000
 * - ¥24.000.001 a ¥24.500.000: ¥320.000
 * - ¥24.500.001 a ¥25.000.000: ¥160.000
 * - > ¥25.000.000: ¥0
 *
 * No residentes (cuando corresponde fuera de retención fija salarial): tope ¥620.000 desde 2026.
 */
export function calcBasicDeduction2026(
  totalIncome: number,
  isResident: boolean = true,
): number {
  const income = Math.max(0, Math.floor(totalIncome));
  let base: number;
  if (income <= 4890000) base = 1040000;
  else if (income <= 6550000) base = 670000;
  else if (income <= 23500000) base = 620000;
  else if (income <= 24000000) base = 480000;
  else if (income <= 24500000) base = 320000;
  else if (income <= 25000000) base = 160000;
  else base = 0;

  return isResident ? base : Math.min(base, 620000);
}

/**
 * Escala progresiva nacional de impuesto a la renta (Shotokuzei) + 2,1 % recargo de reconstrucción.
 */
export function calcProgressiveNationalTax(taxableIncome: number): number {
  const taxable = Math.max(0, Math.floor(taxableIncome / 1000) * 1000);
  if (taxable <= 0) return 0;

  let baseTax = 0;
  if (taxable <= 1950000) baseTax = taxable * 0.05;
  else if (taxable <= 3300000) baseTax = taxable * 0.1 - 97500;
  else if (taxable <= 6950000) baseTax = taxable * 0.2 - 427500;
  else if (taxable <= 9000000) baseTax = taxable * 0.23 - 636000;
  else if (taxable <= 18000000) baseTax = taxable * 0.33 - 1536000;
  else if (taxable <= 40000000) baseTax = taxable * 0.4 - 2796000;
  else baseTax = taxable * 0.45 - 4796000;

  return Math.floor(baseTax * RECONSTRUCTION_SURTAX_MULTIPLIER);
}

export interface TaxProfileInput {
  profile: TaxProfile;
  monthlyGrossJpy: number;
  annualDeductibleExpensesJpy?: number; // Solo freelance_delivery
  annualSocialInsuranceJpy?: number; // NHI/Shakai Hoken/Nenkin pagados en el año
  stayJan1: boolean;
}

export interface TaxProfileResult {
  profile: TaxProfile;
  annualGrossJpy: number;
  salaryDeductionJpy: number;
  deductibleExpensesJpy: number;
  netIncomeBeforeBasicJpy: number;
  basicDeductionJpy: number;
  socialInsuranceDeductionJpy: number;
  nationalTaxableIncomeJpy: number;
  annualNationalTaxJpy: number;
  monthlyNationalTaxJpy: number;
  municipalTaxableEstimateJpy: number;
  annualJuminzeiEstimateJpy: number;
  monthlyJuminzeiReserveJpy: number;
  explanation: string;
}

/**
 * Calcula los impuestos orientativos anuales y mensuales según los 3 perfiles legales reales:
 * 1) wh_non_resident: 20,42 % fijo definitivo sobre salario (NTA No. 12020).
 * 2) resident_salary: deducción salarial + básica NTA 2026/2027 + escala progresiva.
 * 3) freelance_delivery: ingresos brutos - gastos reales deducibles (SIN deducción salarial).
 */
export function calculateTaxProfile(input: TaxProfileInput): TaxProfileResult {
  const monthlyGross = Math.max(0, Math.round(input.monthlyGrossJpy));
  const annualGrossJpy = monthlyGross * 12;
  const socialIns = Math.max(0, Math.round(input.annualSocialInsuranceJpy ?? 0));

  if (input.profile === 'wh_non_resident') {
    const annualNationalTaxJpy = Math.round(annualGrossJpy * WH_NON_RESIDENT_WITHHOLDING_RATE);
    const monthlyNationalTaxJpy = Math.round(monthlyGross * WH_NON_RESIDENT_WITHHOLDING_RATE);

    return {
      profile: input.profile,
      annualGrossJpy,
      salaryDeductionJpy: 0,
      deductibleExpensesJpy: 0,
      netIncomeBeforeBasicJpy: annualGrossJpy,
      basicDeductionJpy: 0,
      socialInsuranceDeductionJpy: 0,
      nationalTaxableIncomeJpy: annualGrossJpy,
      annualNationalTaxJpy,
      monthlyNationalTaxJpy,
      // El Juminzei estándar no se calcula dentro de la retención salarial del no residente:
      // nace únicamente si sigues empadronado al 1 de enero del año siguiente.
      municipalTaxableEstimateJpy: 0,
      annualJuminzeiEstimateJpy: 0,
      monthlyJuminzeiReserveJpy: 0,
      explanation:
        'Perfil WH No Residente (<1 año, NTA No. 12020): retención fija definitiva del 20,42 % sobre salario bruto (sin devolución salarial). El Juminzei municipal solo se devenga si figurás empadronado el 1 de enero del año siguiente.',
    };
  }

  if (input.profile === 'resident_salary') {
    const salaryDeductionJpy = calcSalaryIncomeDeduction2026(annualGrossJpy);
    const netIncomeBeforeBasicJpy = Math.max(0, annualGrossJpy - salaryDeductionJpy);
    const basicDeductionJpy = calcBasicDeduction2026(netIncomeBeforeBasicJpy, true);
    const nationalTaxableIncomeJpy = Math.max(
      0,
      netIncomeBeforeBasicJpy - basicDeductionJpy - socialIns,
    );
    const annualNationalTaxJpy = calcProgressiveNationalTax(nationalTaxableIncomeJpy);
    const monthlyNationalTaxJpy = Math.round(annualNationalTaxJpy / 12);

    const municipalTaxableEstimateJpy = Math.max(
      0,
      netIncomeBeforeBasicJpy - MUNICIPAL_BASIC_DEDUCTION_ESTIMATE - socialIns,
    );
    const annualJuminzeiEstimateJpy =
      input.stayJan1 && municipalTaxableEstimateJpy > 0
        ? Math.round(municipalTaxableEstimateJpy * 0.1 + MUNICIPAL_PER_CAPITA_ESTIMATE)
        : 0;
    const monthlyJuminzeiReserveJpy = Math.round(annualJuminzeiEstimateJpy / 12);

    return {
      profile: input.profile,
      annualGrossJpy,
      salaryDeductionJpy,
      deductibleExpensesJpy: 0,
      netIncomeBeforeBasicJpy,
      basicDeductionJpy,
      socialInsuranceDeductionJpy: socialIns,
      nationalTaxableIncomeJpy,
      annualNationalTaxJpy,
      monthlyNationalTaxJpy,
      municipalTaxableEstimateJpy,
      annualJuminzeiEstimateJpy,
      monthlyJuminzeiReserveJpy,
      explanation: `Perfil Residente Fiscal (NTA ${FISCAL_YEAR_LABEL}): aplica deducción salarial No. 1410 + deducción básica No. 1199 + aportes sociales. El Juminzei usa deducción básica municipal orientativa (~¥430.000) + cuota fija (~¥5.000).`,
    };
  }

  // freelance_delivery: sin deducción salarial; deduce gastos reales (Keihi)
  const deductibleExpensesJpy = Math.min(
    annualGrossJpy,
    Math.max(0, Math.round(input.annualDeductibleExpensesJpy ?? 0)),
  );
  const netIncomeBeforeBasicJpy = Math.max(0, annualGrossJpy - deductibleExpensesJpy);
  const basicDeductionJpy = calcBasicDeduction2026(netIncomeBeforeBasicJpy, true);
  const nationalTaxableIncomeJpy = Math.max(
    0,
    netIncomeBeforeBasicJpy - basicDeductionJpy - socialIns,
  );
  const annualNationalTaxJpy = calcProgressiveNationalTax(nationalTaxableIncomeJpy);
  const monthlyNationalTaxJpy = Math.round(annualNationalTaxJpy / 12);

  const municipalTaxableEstimateJpy = Math.max(
    0,
    netIncomeBeforeBasicJpy - MUNICIPAL_BASIC_DEDUCTION_ESTIMATE - socialIns,
  );
  const annualJuminzeiEstimateJpy =
    input.stayJan1 && municipalTaxableEstimateJpy > 0
      ? Math.round(municipalTaxableEstimateJpy * 0.1 + MUNICIPAL_PER_CAPITA_ESTIMATE)
      : 0;
  const monthlyJuminzeiReserveJpy = Math.round(annualJuminzeiEstimateJpy / 12);

  return {
    profile: input.profile,
    annualGrossJpy,
    salaryDeductionJpy: 0,
    deductibleExpensesJpy,
    netIncomeBeforeBasicJpy,
    basicDeductionJpy,
    socialInsuranceDeductionJpy: socialIns,
    nationalTaxableIncomeJpy,
    annualNationalTaxJpy,
    monthlyNationalTaxJpy,
    municipalTaxableEstimateJpy,
    annualJuminzeiEstimateJpy,
    monthlyJuminzeiReserveJpy,
    explanation: `Perfil Autónomo / Delivery (NTA ${FISCAL_YEAR_LABEL}): beneficio neto = ingresos brutos menos gastos deducibles reales (Keihi), SIN deducción salarial. Estimación orientativa antes de eventual deducción azul (Aoiro).`,
  };
}

export type HousingType = 'sharehouse' | '1k' | 'incluido';

export interface MonthlyBudgetInput {
  housing: HousingType;
  rentJpy: number;
  foodJpy: number;
  otherJpy: number;
  simJpy?: number;
  nhiMonthlyJpy: number;
  incomeMonthlyJpy: number;
  taxProfile: TaxProfile;
  annualDeductibleExpensesJpy?: number;
  stayJan1: boolean;
}

export interface MonthlyBudgetResult {
  moveInFeeJpy: number;
  utilitiesJpy: number;
  monthlyLivingJpy: number;
  initialCapitalJpy: number;
  rawBalanceJpy: number;
  tax: TaxProfileResult;
  balanceAfterTaxesAndReserveJpy: number;
  assumptions: string[];
}

export function calculateMonthlyBudget(
  input: MonthlyBudgetInput,
): MonthlyBudgetResult {
  const rent = Math.max(0, Math.round(input.rentJpy));
  const food = Math.max(0, Math.round(input.foodJpy));
  const other = Math.max(0, Math.round(input.otherJpy));
  const sim = Math.max(0, Math.round(input.simJpy ?? SIM_MONTHLY_DEFAULT));
  const nhi = Math.max(0, Math.round(input.nhiMonthlyJpy));
  const income = Math.max(0, Math.round(input.incomeMonthlyJpy));

  const is1k = input.housing === '1k';
  const isIncluido = input.housing === 'incluido' || rent === 0;
  const utilitiesJpy = is1k && rent > 0 ? 12000 : 0;
  const moveInFeeJpy = isIncluido
    ? 0
    : is1k
      ? Math.round(rent * 4.2) + 85000
      : rent + 30000;

  const monthlyLivingJpy = rent + utilitiesJpy + food + other + sim + nhi;
  const initialCapitalJpy = moveInFeeJpy + monthlyLivingJpy + ARRIVAL_KIT_DEFAULT;
  const rawBalanceJpy = income - monthlyLivingJpy;

  const tax = calculateTaxProfile({
    profile: input.taxProfile,
    monthlyGrossJpy: income,
    annualDeductibleExpensesJpy: input.annualDeductibleExpensesJpy,
    annualSocialInsuranceJpy: nhi * 12,
    stayJan1: input.stayJan1,
  });

  const balanceAfterTaxesAndReserveJpy =
    rawBalanceJpy - tax.monthlyNationalTaxJpy - tax.monthlyJuminzeiReserveJpy;

  return {
    moveInFeeJpy,
    utilitiesJpy,
    monthlyLivingJpy,
    initialCapitalJpy,
    rawBalanceJpy,
    tax,
    balanceAfterTaxesAndReserveJpy,
    assumptions: [
      `Tipo de cambio referencial: 1 USD ≈ ¥${USD_EXCHANGE_RATE}.`,
      `SIM ¥${sim.toLocaleString('es-AR')} + NHI orientativo editable ¥${nhi.toLocaleString('es-AR')}/mes (la tarifa exacta depende de tu municipio, hogar y edad).`,
      `Tablas fiscales NTA ${FISCAL_YEAR_LABEL}; Juminzei municipal estimado (~10 % + ¥5.000) si resides al 1 de enero.`,
      'Resultados estrictamente orientativos; no sustituyen asesoramiento de un Zeirishi o la NTA.',
    ],
  };
}

export type WorkMode = 'baito' | 'uber';

export interface WorkIncomeInput {
  mode: WorkMode;
  zoneId: PrefectureZoneId;
  hourlyRateJpy: number;
  uberScenarioId: UberScenarioId;
  hoursPerWeek: number;
  months: number;
}

export interface WorkIncomeResult {
  mode: WorkMode;
  minLegalWageJpy: number;
  effectiveHourlyRateJpy: number;
  wasClampedToMinWage: boolean;
  hoursPerWeek: number;
  monthlyHours: number;
  weeklyGrossJpy: number;
  monthlyGrossJpy: number;
  totalGrossJpy: number;
  uberScenario: UberScenario | null;
  disclaimer: string;
}

/**
 * Calcula ingresos orientativos de trabajo por hora (baito) o reparto independiente (Uber Eats).
 * - En `baito`, bloquea/ajusta la tarifa al mínimo legal de la prefectura elegida (MHLW oct. 2026).
 * - En `uber`, NO aplica ningún bono automático por Quests: usa la tarifa observada del escenario elegido.
 */
export function calculateWorkIncome(input: WorkIncomeInput): WorkIncomeResult {
  const zone = getMinWageForZone(input.zoneId);
  const hours = Math.max(0, Math.min(65, input.hoursPerWeek));
  const months = Math.max(1, Math.min(24, Math.round(input.months)));

  let effectiveHourlyRateJpy: number;
  let wasClampedToMinWage = false;
  let uberScenario: UberScenario | null = null;
  let disclaimer: string;

  if (input.mode === 'baito') {
    const requested = Math.max(0, Math.round(input.hourlyRateJpy));
    if (requested < zone.minHourlyJpy) {
      effectiveHourlyRateJpy = zone.minHourlyJpy;
      wasClampedToMinWage = true;
    } else {
      effectiveHourlyRateJpy = requested;
    }
    disclaimer = `Baito calculado sobre ~${WEEKS_PER_MONTH} semanas/mes respetando el mínimo legal de ${zone.label} (¥${zone.minHourlyJpy.toLocaleString('es-AR')}/h, MHLW vigente desde ${zone.effectiveDate}).`;
  } else {
    uberScenario = getUberScenario(input.uberScenarioId);
    effectiveHourlyRateJpy =
      input.hourlyRateJpy > 0
        ? Math.round(input.hourlyRateJpy)
        : uberScenario.hourlyObservedJpy;
    disclaimer =
      'Estimación lineal basada únicamente en tarifa observada × horas trabajadas. Los bonos/Quests de Uber Eats son campañas variables NO garantizadas y no se suman automáticamente.';
  }

  const rawMonthly = effectiveHourlyRateJpy * hours * WEEKS_PER_MONTH;
  const monthlyGrossJpy = hours === 0 ? 0 : Math.round(rawMonthly / 1000) * 1000;
  const weeklyGrossJpy =
    hours === 0 ? 0 : Math.round(effectiveHourlyRateJpy * hours / 100) * 100;
  const totalGrossJpy = monthlyGrossJpy * months;
  const monthlyHours = Math.round(hours * WEEKS_PER_MONTH);

  return {
    mode: input.mode,
    minLegalWageJpy: zone.minHourlyJpy,
    effectiveHourlyRateJpy,
    wasClampedToMinWage,
    hoursPerWeek: hours,
    monthlyHours,
    weeklyGrossJpy,
    monthlyGrossJpy,
    totalGrossJpy,
    uberScenario,
    disclaimer,
  };
}

export interface ArrivalRunwayInput {
  hasFlight: boolean;
  flightCostJpy: number;
  housingSetupFeeJpy: number;
  simAndKitCostJpy: number;
  monthlyRentJpy: number;
  monthlyLivingOtherJpy: number;
  monthlyNhiJpy: number;
  monthlySimJpy: number;
  availableCashJpy: number;
  weeksUntilFirstPaycheck: number;
  embassyFundsRefJpy: number;
}

export type RunwayStatus = 'critical' | 'tight' | 'healthy';

export interface ArrivalRunwayResult {
  /** 1) Referencia consular (no se gasta por ser requisito, se demuestra) */
  embassyFundsRefJpy: number;
  /** 2) Coste inicial único de instalación (pasaje si falta + depósito/ingreso + kit/SIM) */
  setupCostTotalJpy: number;
  /** 3) Gasto mensual recurrente */
  monthlyRecurringCostJpy: number;
  dailyBurnJpy: number;
  cashAfterSetupJpy: number;
  runwayDays: number;
  runwayWeeks: number;
  /** Capital total mínimo necesario para instalar + llegar al primer cobro */
  neededUntilFirstPaycheckJpy: number;
  /** Rango recomendado con margen de seguridad (+2 a +4 semanas de gasto recurrente) */
  recommendedMinJpy: number;
  recommendedMaxJpy: number;
  gapJpy: number;
  status: RunwayStatus;
  statusMessage: string;
}

/**
 * Calcula el Arrival Runway práctico separando las 3 cifras que no deben mezclarse:
 * (1) Solvencia consular exigida por la embajada.
 * (2) Coste inicial único de instalación.
 * (3) Gasto mensual recurrente.
 */
export function calculateArrivalRunway(
  input: ArrivalRunwayInput,
): ArrivalRunwayResult {
  const flight = input.hasFlight ? 0 : Math.max(0, Math.round(input.flightCostJpy));
  const housingSetup = Math.max(0, Math.round(input.housingSetupFeeJpy));
  const kit = Math.max(0, Math.round(input.simAndKitCostJpy));
  const setupCostTotalJpy = flight + housingSetup + kit;

  const monthlyRecurringCostJpy =
    Math.max(0, Math.round(input.monthlyRentJpy)) +
    Math.max(0, Math.round(input.monthlyLivingOtherJpy)) +
    Math.max(0, Math.round(input.monthlyNhiJpy)) +
    Math.max(0, Math.round(input.monthlySimJpy));

  const dailyBurnJpy = Math.max(1, Math.round(monthlyRecurringCostJpy / 30));
  const availableCash = Math.max(0, Math.round(input.availableCashJpy));
  const weeksWait = Math.max(1, Math.min(24, input.weeksUntilFirstPaycheck));
  const daysWait = weeksWait * 7;

  const cashAfterSetupJpy = availableCash - setupCostTotalJpy;
  const runwayDays =
    cashAfterSetupJpy <= 0 ? 0 : Math.floor(cashAfterSetupJpy / dailyBurnJpy);
  const runwayWeeks = Number((runwayDays / 7).toFixed(1));

  const livingUntilPaycheck = Math.round(dailyBurnJpy * daysWait);
  const neededUntilFirstPaycheckJpy = setupCostTotalJpy + livingUntilPaycheck;
  const recommendedMinJpy =
    neededUntilFirstPaycheckJpy + Math.round(dailyBurnJpy * 14); // +2 semanas colchón
  const recommendedMaxJpy =
    neededUntilFirstPaycheckJpy + Math.round(dailyBurnJpy * 30); // +1 mes colchón

  const gapJpy = availableCash - neededUntilFirstPaycheckJpy;

  let status: RunwayStatus;
  let statusMessage: string;

  if (cashAfterSetupJpy <= 0 || runwayDays < daysWait) {
    status = 'critical';
    statusMessage = `Alerta: tu efectivo no alcanza para cubrir la instalación y llegar a la semana ${weeksWait} sin ingresos (faltan aprox. ¥${Math.abs(gapJpy).toLocaleString('es-AR')}).`;
  } else if (availableCash < recommendedMinJpy) {
    status = 'tight';
    statusMessage = `Colchón ajustado: llegas al primer cobro, pero con menos de 2 semanas extra de margen ante imprevistos.`;
  } else {
    status = 'healthy';
    statusMessage = `Colchón holgado: cubres instalación, espera del primer sueldo y un margen de seguridad adicional.`;
  }

  return {
    embassyFundsRefJpy: Math.max(0, Math.round(input.embassyFundsRefJpy)),
    setupCostTotalJpy,
    monthlyRecurringCostJpy,
    dailyBurnJpy,
    cashAfterSetupJpy,
    runwayDays,
    runwayWeeks,
    neededUntilFirstPaycheckJpy,
    recommendedMinJpy,
    recommendedMaxJpy,
    gapJpy,
    status,
    statusMessage,
  };
}
