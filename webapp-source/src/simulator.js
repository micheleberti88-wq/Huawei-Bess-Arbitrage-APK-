import { SCENARIOS } from './catalog.js';

export const TERNA_AREA_PREMIUMS = {
  continente: 105000,
  sicilia: 126000,
  sardegna: 126000
};

export function formatEuro(value, digits = 0) {
  return new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: digits
  }).format(Number.isFinite(value) ? value : 0);
}

export function formatNumber(value, digits = 2) {
  return new Intl.NumberFormat('it-IT', {
    maximumFractionDigits: digits
  }).format(Number.isFinite(value) ? value : 0);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function generateDemoPrices() {
  return Array.from({ length: 24 }, (_, h) => {
    const morningPeak = 22 * Math.exp(-((h - 8) ** 2) / 12);
    const eveningPeak = 55 * Math.exp(-((h - 19) ** 2) / 16);
    const solarDip = -24 * Math.exp(-((h - 13) ** 2) / 18);
    const price = 92 + morningPeak + eveningPeak + solarDip;
    return {
      datetime: new Date(Date.now() - (23 - h) * 60 * 60 * 1000).toISOString(),
      hour: `${String(h).padStart(2, '0')}:00`,
      price: Math.max(20, Math.round(price * 10) / 10),
      source: 'demo'
    };
  });
}

export function getPriceSpread(priceRows, durationHours = 2) {
  const clean = (priceRows || []).map((row, index) => ({
    ...row,
    index,
    price: Number(row.price ?? row.prezzo ?? 0)
  })).filter((row) => Number.isFinite(row.price));

  if (!clean.length) return { spread: 90, buyAvg: 55, sellAvg: 145 };

  const hours = Math.max(1, Math.min(clean.length, Math.round(durationHours || 2)));
  const sorted = [...clean].sort((a, b) => a.price - b.price);
  const low = sorted.slice(0, hours);
  const high = sorted.slice(-hours);
  const avg = (rows) => rows.reduce((sum, row) => sum + row.price, 0) / rows.length;
  const buyAvg = avg(low);
  const sellAvg = avg(high);
  return {
    spread: Math.max(0, sellAvg - buyAvg),
    buyAvg,
    sellAvg,
    lowHours: low.map((r) => r.hour || r.datetime),
    highHours: high.map((r) => r.hour || r.datetime)
  };
}

export function calculateInterruptibilityService({
  enabled = false,
  product = 'durata_limitata',
  area = 'continente',
  contractPowerMw = 0,
  annualPremiumEurMw = TERNA_AREA_PREMIUMS.continente,
  months = 12,
  availabilityFactorPct = 100,
  offerEurMwIntervention = 0,
  expectedInterventionsYear = 0,
  activationDurationMinutes = 30,
  annualServiceCosts = 0,
  nonRemuneratedTestsYear = 2,
  solutionPowerMw = 0,
  capacityMwh = 0,
  dodPct = 90,
  sohStartPct = 100
}) {
  const warnings = [];
  const notes = [];
  const power = Math.max(0, Number(contractPowerMw || 0));
  const premium = Number(annualPremiumEurMw || TERNA_AREA_PREMIUMS[area] || 0);
  const validMonths = clamp(Number(months || 0), 0, 12);
  const availability = clamp(Number(availabilityFactorPct || 0), 0, 120) / 100;
  const interventions = Math.max(0, Number(expectedInterventionsYear || 0));
  const tests = Math.max(0, Number(nonRemuneratedTestsYear || 0));
  const durationMin = Math.max(1, Number(activationDurationMinutes || 30));
  const costs = Math.max(0, Number(annualServiceCosts || 0));

  if (!enabled) {
    return {
      enabled: false,
      eligible: false,
      product,
      area,
      contractPowerMw: power,
      annualPremiumEurMw: premium,
      capacityRevenue: 0,
      activationRevenue: 0,
      grossRevenue: 0,
      annualServiceCosts: costs,
      netRevenue: 0,
      serviceEnergyMwh: 0,
      requiredEnergyMwh: 0,
      testsEnergyMwh: 0,
      warnings,
      notes: ['Servizio Terna non abilitato nella simulazione.']
    };
  }

  if (power < 1) warnings.push('Potenza contrattuale inferiore a 1 MW: il regolamento richiede almeno 1 MW per sito/risorsa.');
  if (solutionPowerMw > 0 && power > solutionPowerMw + 1e-6) warnings.push('Potenza contrattuale superiore alla potenza installata della soluzione Huawei selezionata.');
  if (product === 'senza_limiti') warnings.push('Prodotto senza limiti: per BESS puro verificare configurazione e qualificazione; il modello economico qui è semplificato.');

  const requiredEnergyMwh = power * (durationMin / 60);
  const availableEnergyMwh = Math.max(0, Number(capacityMwh || 0) * (clamp(Number(dodPct || 90), 0, 100) / 100) * (clamp(Number(sohStartPct || 100), 0, 100) / 100));
  if (product === 'durata_limitata' && requiredEnergyMwh > availableEnergyMwh + 1e-6) {
    warnings.push('Energia disponibile insufficiente per sostenere la durata indicata alla potenza contrattuale.');
  }

  const capacityRevenue = power * premium * (validMonths / 12) * availability;
  const activationRevenue = power * Math.max(0, Number(offerEurMwIntervention || 0)) * interventions;
  const grossRevenue = capacityRevenue + activationRevenue;
  const netRevenue = grossRevenue - costs;
  const serviceEnergyMwh = power * (durationMin / 60) * (interventions + tests);
  const testsEnergyMwh = power * (durationMin / 60) * tests;

  if (warnings.length === 0) notes.push('Check preliminare superato: resta necessaria qualifica/certificazione Terna e verifica UPDC.');
  notes.push('Il premio è un input economico: impostare il valore effettivamente aggiudicato in asta quando disponibile.');

  return {
    enabled: true,
    eligible: warnings.length === 0,
    product,
    area,
    contractPowerMw: power,
    annualPremiumEurMw: premium,
    months: validMonths,
    availabilityFactorPct: availabilityFactorPct,
    offerEurMwIntervention: Number(offerEurMwIntervention || 0),
    expectedInterventionsYear: interventions,
    activationDurationMinutes: durationMin,
    nonRemuneratedTestsYear: tests,
    capacityRevenue,
    activationRevenue,
    grossRevenue,
    annualServiceCosts: costs,
    netRevenue,
    serviceEnergyMwh,
    requiredEnergyMwh,
    testsEnergyMwh,
    availableEnergyMwh,
    warnings,
    notes
  };
}

export function calculateSohDegradation({
  capacityMwh,
  capex,
  dischargedMwh,
  pvContributionMwh,
  serviceEnergyMwh,
  solutionPowerMw = 0,
  solutionMaxCRate = 0.5,
  sohModel = {}
}) {
  const capacity = Math.max(0.001, Number(capacityMwh || 0));
  const startSoh = clamp(Number(sohModel.startPct ?? 100), 1, 120);
  const eolSoh = clamp(Number(sohModel.eolPct ?? 70), 1, startSoh - 1);
  const warrantyCycles = Math.max(1, Number(sohModel.warrantyCycles ?? 6000));
  const batteryCapexSharePct = clamp(Number(sohModel.batteryCapexSharePct ?? 65), 1, 100);
  const calendarLossPctYear = Math.max(0, Number(sohModel.calendarLossPctYear ?? 0.6));
  const dodPct = clamp(Number(sohModel.dodPct ?? 90), 1, 100);
  const temperatureFactor = Math.max(0.1, Number(sohModel.temperatureFactor ?? 1));

  const throughputMwh = Math.max(0, Number(dischargedMwh || 0) + Number(pvContributionMwh || 0) + Number(serviceEnergyMwh || 0));
  const annualEfc = throughputMwh / capacity;
  const actualCRate = solutionPowerMw > 0 ? Math.max(0, Number(solutionPowerMw || 0) / capacity) : Math.max(0, Number(solutionMaxCRate || 0.5));
  const maxCRate = Math.max(0.1, Number(solutionMaxCRate || actualCRate || 0.5));
  const cRateStress = Math.max(1, (actualCRate / maxCRate) ** 1.3);
  const dodStress = (dodPct / 90) ** 1.15;
  const adjustedAnnualEfc = annualEfc * cRateStress * dodStress * temperatureFactor;
  const sohWindowPct = Math.max(1, startSoh - eolSoh);
  const cycleSohLossPctYear = (sohWindowPct * adjustedAnnualEfc) / warrantyCycles;
  const totalSohLossPctYear = cycleSohLossPctYear + calendarLossPctYear;
  const sohEndYear = Math.max(0, startSoh - totalSohLossPctYear);
  const estimatedYearsToEol = totalSohLossPctYear > 0 ? (startSoh - eolSoh) / totalSohLossPctYear : null;
  const batteryReplacementValue = Number(capex || 0) * (batteryCapexSharePct / 100);
  const degradationEurYear = batteryReplacementValue * (totalSohLossPctYear / sohWindowPct);

  return {
    model: 'SOH financial model',
    throughputMwh,
    annualEfc,
    adjustedAnnualEfc,
    actualCRate,
    maxCRate,
    cRateStress,
    dodStress,
    temperatureFactor,
    startSoh,
    eolSoh,
    warrantyCycles,
    batteryCapexSharePct,
    calendarLossPctYear,
    cycleSohLossPctYear,
    totalSohLossPctYear,
    sohEndYear,
    estimatedYearsToEol,
    batteryReplacementValue,
    degradationEurYear,
    note: 'Modello economico basato su SOH/EFC e input modificabili; non sostituisce la curva di garanzia Huawei.'
  };
}

export function simulateEconomics({
  capacityMwh,
  capex,
  cycles,
  efficiencyPct,
  scenarioKey,
  priceRows,
  pvPowerMwp = 0,
  pvYieldMwhPerMwp = 1450,
  pvToBessPct = 0,
  durationHours = 2,
  solutionPowerMw = 0,
  solutionMaxCRate = 0.5,
  sohModel = {},
  interruptibility = {}
}) {
  const scenario = SCENARIOS[scenarioKey] || SCENARIOS.realistico;
  const spreadData = getPriceSpread(priceRows, durationHours);
  const effectiveSpread = spreadData.spread * scenario.spreadMultiplier;
  const usefulCycles = Number(cycles || 0) * scenario.cyclesFactor;
  const efficiency = Number(efficiencyPct || 0) / 100;
  const dischargedMwh = Number(capacityMwh || 0) * usefulCycles * efficiency;

  const pvAnnualMwh = Number(pvPowerMwp || 0) * Number(pvYieldMwhPerMwp || 0);
  const pvToBessMwh = pvAnnualMwh * (Number(pvToBessPct || 0) / 100);
  const pvContributionMwh = Math.min(pvToBessMwh * efficiency, Number(capacityMwh || 0) * usefulCycles * 0.35);

  const energyArbitrageRevenue = dischargedMwh * effectiveSpread + pvContributionMwh * effectiveSpread;
  const interruptibilityResult = calculateInterruptibilityService({
    ...interruptibility,
    solutionPowerMw,
    capacityMwh,
    dodPct: sohModel.dodPct,
    sohStartPct: sohModel.startPct
  });
  const grossRevenue = energyArbitrageRevenue + interruptibilityResult.netRevenue;

  const soh = calculateSohDegradation({
    capacityMwh,
    capex,
    dischargedMwh,
    pvContributionMwh,
    serviceEnergyMwh: interruptibilityResult.serviceEnergyMwh,
    solutionPowerMw,
    solutionMaxCRate,
    sohModel
  });

  const degradation = soh.degradationEurYear;
  const om = Number(capex || 0) * scenario.omPct;
  const ebitda = grossRevenue - degradation - om;
  const roi = Number(capex || 0) > 0 ? ebitda / Number(capex) : 0;
  const payback = ebitda > 0 ? Number(capex) / ebitda : null;

  const monthly = Array.from({ length: 12 }, (_, i) => {
    const label = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'][i];
    const season = 1 + 0.16 * Math.sin((i / 12) * Math.PI * 2 - 0.7);
    const arbitrageMonthly = (energyArbitrageRevenue / 12) * season;
    const serviceMonthly = interruptibilityResult.enabled ? interruptibilityResult.netRevenue / 12 : 0;
    const ricavi = arbitrageMonthly + serviceMonthly;
    const costi = (degradation + om) / 12;
    return { mese: label, ricavi: Math.round(ricavi), costi: Math.round(costi), margine: Math.round(ricavi - costi) };
  });

  const avgPrice = priceRows?.length ? priceRows.reduce((sum, row) => sum + Number(row.price ?? row.prezzo ?? 0), 0) / priceRows.length : 90;
  const soc = (priceRows?.length ? priceRows : generateDemoPrices()).slice(0, 24).map((row, i) => {
    const price = Number(row.price ?? row.prezzo ?? avgPrice);
    const priceSignal = price >= avgPrice ? -22 : 22;
    const base = 55 + priceSignal + 10 * Math.sin(((i - 7) / 24) * Math.PI * 2);
    return {
      ora: row.hour || `${String(i).padStart(2, '0')}:00`,
      prezzo: Math.round(price),
      soc: Math.round(Math.max(15, Math.min(95, base)))
    };
  });

  const years = Array.from({ length: 12 }, (_, i) => {
    const annual = ebitda * Math.pow(0.985, i);
    const cumulative = -Number(capex || 0) + Array.from({ length: i + 1 }, (_, j) => ebitda * Math.pow(0.985, j)).reduce((a, b) => a + b, 0);
    return {
      anno: `Y${i + 1}`,
      ebitda: Math.round(annual),
      cumulato: Math.round(cumulative),
      soh: Math.round(Math.max(0, soh.startSoh - soh.totalSohLossPctYear * (i + 1)) * 10) / 10
    };
  });

  return {
    spreadData,
    effectiveSpread,
    usefulCycles,
    dischargedMwh,
    pvAnnualMwh,
    pvToBessMwh,
    pvContributionMwh,
    energyArbitrageRevenue,
    interruptibility: interruptibilityResult,
    grossRevenue,
    degradation,
    soh,
    om,
    ebitda,
    roi,
    payback,
    monthly,
    soc,
    years
  };
}
