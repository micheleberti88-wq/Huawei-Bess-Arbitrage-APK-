import { CI_PRODUCTS, UTILITY_PRODUCTS } from './catalog.js';

function pctDiff(actual, target) {
  if (!target) return 0;
  return ((actual - target) / target) * 100;
}

function round(value, digits = 3) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function utilityBoqFromCounts(count5015, count2507, targetDurationHours = 2) {
  const duration = Number(targetDurationHours || 2);
  const pcsPer5015 = duration >= 4 ? 6 : 12;
  const pcsPer2507 = duration >= 4 ? 3 : 6;
  const pcsCount = count5015 * pcsPer5015 + count2507 * pcsPer2507;
  const acPowerMw = pcsCount * 0.213;
  let sts = 'JUPITER / STS da validare';
  if (acPowerMw <= 3) sts = 'JUPITER-3000K-H1 / STS-3000K-H1';
  else if (acPowerMw <= 6.8) sts = 'JUPITER-6000K-H1 / STS-6000K-H1';
  else sts = 'JUPITER-9000K-H1/H0';

  const lines = [];
  if (count5015 > 0) {
    lines.push({ item: 'Utility GFM ESS', specification: 'LUNA2000-5015-2S', quantity: count5015, supplier: 'Huawei', remark: 'Mandatory' });
  }
  if (count2507 > 0) {
    lines.push({ item: 'Utility GFM ESS', specification: 'LUNA2000-2507-2S', quantity: count2507, supplier: 'Huawei', remark: 'Mandatory' });
  }
  lines.push(
    { item: 'Smart PCS', specification: 'LUNA2000-213KTL-H0', quantity: pcsCount, supplier: 'Huawei', remark: 'Mandatory' },
    { item: 'PCS Support', specification: '/', quantity: Math.max(1, Math.ceil(pcsCount / 6)), supplier: 'Huawei', remark: 'Recommended' },
    { item: 'STS', specification: sts, quantity: 1, supplier: 'Huawei', remark: 'Recommended' },
    { item: 'DTS', specification: 'DTS-200K-D0', quantity: acPowerMw > 6.8 ? 2 : 1, supplier: 'Huawei', remark: 'Recommended' },
    { item: 'SACU', specification: 'SmartACU2000D-D-11', quantity: 1, supplier: 'Huawei', remark: 'Mandatory' },
    { item: 'Power Plant Controller', specification: 'SPPC2000-A01/A02', quantity: 2, supplier: 'Huawei', remark: '1 active + 1 standby, dove richiesto' },
    { item: 'Plant Management System', specification: 'SPMS2000 oppure Smart PVMS', quantity: 1, supplier: 'Huawei', remark: 'Secondo paese/listino' }
  );
  return lines;
}

function ciBoq(product, units) {
  return [
    {
      item: 'C&I Smart String ESS',
      specification: product.model,
      quantity: units,
      supplier: 'Huawei',
      remark: `${product.commercialName}; PCS integrato 108 kW per cabinet`
    },
    {
      item: 'Quadri / protezioni / cablaggi',
      specification: 'Da definire a progetto',
      quantity: 1,
      supplier: 'Huawei / EPC',
      remark: 'BOQ preliminare, da validare tecnicamente'
    },
    {
      item: 'EMS / controllo locale',
      specification: 'Da definire',
      quantity: 1,
      supplier: 'Huawei / EPC',
      remark: 'Secondo architettura finale'
    }
  ];
}

export function getUtilityRecommendations(targetMwh, options = {}) {
  const maxUnits = Math.max(4, Math.ceil(targetMwh / 2.507) + 4);
  const recommendations = [];

  for (let n5015 = 0; n5015 <= maxUnits; n5015 += 1) {
    for (let n2507 = 0; n2507 <= maxUnits; n2507 += 1) {
      if (n5015 + n2507 === 0) continue;
      const capacityMwh = n5015 * UTILITY_PRODUCTS[0].capacityMwh + n2507 * UTILITY_PRODUCTS[1].capacityMwh;
      const powerMw = n5015 * UTILITY_PRODUCTS[0].powerMw + n2507 * UTILITY_PRODUCTS[1].powerMw;
      const deltaPct = pctDiff(capacityMwh, targetMwh);
      const units = n5015 + n2507;
      const mixedPenalty = n5015 > 0 && n2507 > 0 ? 0.8 : 0;
      const oversizePenalty = deltaPct > 40 ? 2 : 0;
      const undersizePenalty = deltaPct < -15 ? 1.5 : 0;
      const score = Math.abs(deltaPct) + units * 0.35 + mixedPenalty + oversizePenalty + undersizePenalty;

      recommendations.push({
        segment: 'Utility',
        technology: 'Huawei Utility',
        label: [n5015 ? `${n5015} × LUNA2000-5015-2S` : null, n2507 ? `${n2507} × LUNA2000-2507-2S` : null].filter(Boolean).join(' + '),
        count5015: n5015,
        count2507: n2507,
        units,
        capacityMwh: round(capacityMwh, 3),
        powerMw: round(powerMw, 3),
        durationHours: round(capacityMwh / powerMw, 2),
        deltaPct: round(deltaPct, 1),
        maxCRate: round(powerMw / capacityMwh, 3),
        rte: 0.901,
        cooling: 'Liquid Cooling',
        sohProfile: { startPct: 100, eolPct: 70, warrantyCycles: 6000, batteryCapexSharePct: 65, calendarLossPctYear: 0.6 },
        score,
        boq: utilityBoqFromCounts(n5015, n2507, options.targetDurationHours || 2),
        note: 'Utility limitata ai soli modelli 5015 e 2507.'
      });
    }
  }

  recommendations.sort((a, b) => a.score - b.score);
  const closestOver = recommendations.filter((r) => r.capacityMwh >= targetMwh).sort((a, b) => Math.abs(a.deltaPct) - Math.abs(b.deltaPct))[0];
  const closestUnder = recommendations.filter((r) => r.capacityMwh < targetMwh).sort((a, b) => Math.abs(a.deltaPct) - Math.abs(b.deltaPct))[0];
  return {
    best: recommendations[0],
    alternatives: [closestUnder, closestOver, ...recommendations.slice(0, 5)].filter(Boolean).filter((value, index, array) => array.findIndex((x) => x.label === value.label) === index).slice(0, 4),
    all: recommendations.slice(0, 20)
  };
}

export function getCIRecommendations(targetMwh, options = {}) {
  const targetKwh = targetMwh * 1000;
  const targetDurationHours = Number(options.targetDurationHours || 2);
  const recommendations = [];

  CI_PRODUCTS.forEach((product) => {
    const maxUnits = Math.max(1, Math.ceil(targetKwh / product.capacityKwh) + 5);
    for (let units = 1; units <= maxUnits; units += 1) {
      const capacityKwh = units * product.capacityKwh;
      const powerKw = units * product.powerKw;
      const capacityMwh = capacityKwh / 1000;
      const powerMw = powerKw / 1000;
      const deltaPct = pctDiff(capacityMwh, targetMwh);
      const durationMismatch = Math.abs(product.durationHours - targetDurationHours) * 0.35;
      const efficiencyPenalty = (1 - product.rte) * 5;
      const cabinetPenalty = units * 0.18;
      const oversizePenalty = deltaPct > 35 ? 2 : 0;
      const undersizePenalty = deltaPct < -10 ? 1 : 0;
      const score = Math.abs(deltaPct) + cabinetPenalty + durationMismatch + efficiencyPenalty + oversizePenalty + undersizePenalty;
      recommendations.push({
        segment: 'C&I',
        technology: 'Huawei C&I',
        label: `${units} × ${product.commercialName} (${product.model})`,
        model: product.model,
        commercialName: product.commercialName,
        units,
        capacityMwh: round(capacityMwh, 3),
        powerMw: round(powerMw, 3),
        durationHours: round(product.durationHours, 2),
        deltaPct: round(deltaPct, 1),
        rte: product.rte,
        maxCRate: product.maxCRate,
        cooling: product.cooling,
        sohProfile: { startPct: 100, eolPct: 70, warrantyCycles: 6000, batteryCapexSharePct: 65, calendarLossPctYear: 0.7 },
        score,
        boq: ciBoq(product, units),
        note: product.notes
      });
    }
  });

  recommendations.sort((a, b) => a.score - b.score);
  const closestOver = recommendations.filter((r) => r.capacityMwh >= targetMwh).sort((a, b) => Math.abs(a.deltaPct) - Math.abs(b.deltaPct))[0];
  const closestUnder = recommendations.filter((r) => r.capacityMwh < targetMwh).sort((a, b) => Math.abs(a.deltaPct) - Math.abs(b.deltaPct))[0];
  const bestByModel = [];
  CI_PRODUCTS.forEach((product) => {
    const first = recommendations.find((r) => r.model === product.model);
    if (first) bestByModel.push(first);
  });

  return {
    best: recommendations[0],
    alternatives: [closestUnder, closestOver, ...bestByModel, ...recommendations.slice(0, 5)].filter(Boolean).filter((value, index, array) => array.findIndex((x) => x.label === value.label) === index).slice(0, 5),
    all: recommendations.slice(0, 20)
  };
}

export function getHuaweiRecommendations(targetMwh, segment = 'auto', options = {}) {
  const utility = getUtilityRecommendations(targetMwh, options);
  const ci = getCIRecommendations(targetMwh, options);

  if (segment === 'utility') return { selectedSegment: 'Utility', ...utility };
  if (segment === 'ci') return { selectedSegment: 'C&I', ...ci };

  const candidates = [utility.best, ci.best].filter(Boolean);
  candidates.sort((a, b) => {
    const targetIsUtilityScale = targetMwh >= 5;
    const utilityPreference = targetIsUtilityScale ? (a.segment === 'Utility' ? -1.2 : 0) - (b.segment === 'Utility' ? -1.2 : 0) : 0;
    return a.score - b.score + utilityPreference;
  });

  const selected = candidates[0];
  const alternatives = [utility.best, ci.best, ...utility.alternatives, ...ci.alternatives]
    .filter(Boolean)
    .filter((value, index, array) => array.findIndex((x) => x.label === value.label) === index)
    .slice(0, 6);

  return {
    selectedSegment: selected?.segment || 'Auto',
    best: selected,
    alternatives,
    utility,
    ci
  };
}
