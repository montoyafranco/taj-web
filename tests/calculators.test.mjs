import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calcSalaryIncomeDeduction2026,
  calcBasicDeduction2026,
  calculateTaxProfile,
  calculateMonthlyBudget,
  calculateWorkIncome,
  calculateArrivalRunway,
  getUberScenario,
} from '../src/lib/calculators.ts';

test('NTA 2026/2027: deducción salarial No. 1410 por tramos', () => {
  assert.equal(calcSalaryIncomeDeduction2026(0), 0);
  assert.equal(calcSalaryIncomeDeduction2026(500000), 500000);
  assert.equal(calcSalaryIncomeDeduction2026(2000000), 740000);
  assert.equal(calcSalaryIncomeDeduction2026(2200000), 740000);
  assert.equal(calcSalaryIncomeDeduction2026(2640000), 872000);
  assert.equal(calcSalaryIncomeDeduction2026(4000000), 1240000);
  assert.equal(calcSalaryIncomeDeduction2026(7000000), 1800000);
  assert.equal(calcSalaryIncomeDeduction2026(9000000), 1950000);
});

test('NTA 2026/2027: deducción básica No. 1199 (residente y no residente)', () => {
  assert.equal(calcBasicDeduction2026(1000000, true), 1040000);
  assert.equal(calcBasicDeduction2026(4890000, true), 1040000);
  assert.equal(calcBasicDeduction2026(5500000, true), 670000);
  assert.equal(calcBasicDeduction2026(8000000, true), 620000);
  assert.equal(calcBasicDeduction2026(26000000, true), 0);
  assert.equal(calcBasicDeduction2026(2000000, false), 620000);
});

test('WH No Residente: retención fija 20,42 % definitiva y Juminzei = 0', () => {
  const res = calculateTaxProfile({
    profile: 'wh_non_resident',
    monthlyGrossJpy: 220000,
    stayJan1: false,
  });
  assert.equal(res.annualGrossJpy, 2640000);
  assert.equal(res.monthlyNationalTaxJpy, 44924);
  assert.equal(res.annualNationalTaxJpy, 539088);
  assert.equal(res.annualJuminzeiEstimateJpy, 0);
  assert.equal(res.monthlyJuminzeiReserveJpy, 0);
});

test('Residente fiscal: aplica deducción salarial y básica 2026/2027', () => {
  const res = calculateTaxProfile({
    profile: 'resident_salary',
    monthlyGrossJpy: 220000,
    annualSocialInsuranceJpy: 350000,
    stayJan1: true,
  });
  assert.equal(res.salaryDeductionJpy, 872000);
  assert.equal(res.netIncomeBeforeBasicJpy, 1768000);
  assert.equal(res.basicDeductionJpy, 1040000);
  assert.equal(res.nationalTaxableIncomeJpy, 378000);
  assert.ok(res.annualNationalTaxJpy > 19000 && res.annualNationalTaxJpy < 20000);
  assert.ok(res.annualJuminzeiEstimateJpy > 0);
});

test('Autónomo / Uber Eats: deduce gastos reales y NO aplica deducción salarial', () => {
  const res = calculateTaxProfile({
    profile: 'freelance_delivery',
    monthlyGrossJpy: 250000,
    annualDeductibleExpensesJpy: 600000,
    annualSocialInsuranceJpy: 30000,
    stayJan1: true,
  });
  assert.equal(res.salaryDeductionJpy, 0);
  assert.equal(res.deductibleExpensesJpy, 600000);
  assert.equal(res.netIncomeBeforeBasicJpy, 2400000);
  assert.equal(res.basicDeductionJpy, 1040000);
  assert.equal(res.nationalTaxableIncomeJpy, 1330000);
});

test('BudgetCalculator: NHI editable impacta gasto mensual', () => {
  const base = calculateMonthlyBudget({
    housing: 'sharehouse',
    rentJpy: 62000,
    foodJpy: 40000,
    otherJpy: 34000,
    nhiMonthlyJpy: 2000,
    incomeMonthlyJpy: 220000,
    taxProfile: 'wh_non_resident',
    stayJan1: false,
  });
  const higher = calculateMonthlyBudget({
    housing: 'sharehouse',
    rentJpy: 62000,
    foodJpy: 40000,
    otherJpy: 34000,
    nhiMonthlyJpy: 3200,
    incomeMonthlyJpy: 220000,
    taxProfile: 'wh_non_resident',
    stayJan1: false,
  });
  assert.equal(higher.monthlyLivingJpy - base.monthlyLivingJpy, 1200);
  assert.ok(base.assumptions.length >= 3);
});

test('Trabajo baito: bloquea tarifa por debajo del salario mínimo legal de la zona', () => {
  const tokyo = calculateWorkIncome({
    mode: 'baito',
    zoneId: 'tokio',
    hourlyRateJpy: 1050,
    uberScenarioId: 'base',
    hoursPerWeek: 28,
    months: 6,
  });
  assert.equal(tokyo.minLegalWageJpy, 1280);
  assert.equal(tokyo.effectiveHourlyRateJpy, 1280);
  assert.equal(tokyo.wasClampedToMinWage, true);

  const fukuoka = calculateWorkIncome({
    mode: 'baito',
    zoneId: 'fukuoka',
    hourlyRateJpy: 1000,
    uberScenarioId: 'base',
    hoursPerWeek: 28,
    months: 6,
  });
  assert.equal(fukuoka.effectiveHourlyRateJpy, 1114);
  assert.equal(fukuoka.wasClampedToMinWage, true);
});

test('Trabajo Uber Eats: sin bonus automático desde 35 h (estrictamente lineal)', () => {
  const scenario = getUberScenario('base');
  const h30 = calculateWorkIncome({
    mode: 'uber',
    zoneId: 'tokio',
    hourlyRateJpy: scenario.hourlyObservedJpy,
    uberScenarioId: 'base',
    hoursPerWeek: 30,
    months: 1,
  });
  const h45 = calculateWorkIncome({
    mode: 'uber',
    zoneId: 'tokio',
    hourlyRateJpy: scenario.hourlyObservedJpy,
    uberScenarioId: 'base',
    hoursPerWeek: 45,
    months: 1,
  });
  // Relación 45 / 30 = 1.5; con redondeo a ¥1.000 debe mantener proporcionalidad lineal
  const ratio = h45.monthlyGrossJpy / h30.monthlyGrossJpy;
  assert.ok(Math.abs(ratio - 1.5) < 0.02, `ratio esperado ~1.5, obtenido ${ratio}`);
  assert.match(h45.disclaimer, /NO garantizadas/i);
});

test('Arrival Runway: separa las 3 cifras y detecta critical / tight / healthy', () => {
  const common = {
    hasFlight: true,
    flightCostJpy: 180000,
    housingSetupFeeJpy: 95000,
    simAndKitCostJpy: 25000,
    monthlyRentJpy: 65000,
    monthlyLivingOtherJpy: 60000,
    monthlyNhiJpy: 2200,
    monthlySimJpy: 3278,
    weeksUntilFirstPaycheck: 6,
    embassyFundsRefJpy: 600000,
  };

  const critical = calculateArrivalRunway({ ...common, availableCashJpy: 200000 });
  assert.equal(critical.embassyFundsRefJpy, 600000);
  assert.equal(critical.setupCostTotalJpy, 120000);
  assert.equal(critical.monthlyRecurringCostJpy, 130478);
  assert.equal(critical.status, 'critical');

  const tight = calculateArrivalRunway({ ...common, availableCashJpy: 330000 });
  assert.equal(tight.status, 'tight');

  const healthy = calculateArrivalRunway({ ...common, availableCashJpy: 500000 });
  assert.equal(healthy.status, 'healthy');
  assert.ok(healthy.runwayDays > 42);
});
