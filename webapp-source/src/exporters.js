function htmlEscape(value) {
  return String(value ?? '').replace(/[&<>"]/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  }[char]));
}

function downloadBlob(content, filename, type) {
  if (typeof window !== 'undefined' && window.AndroidBridge?.saveText && typeof content === 'string') {
    window.AndroidBridge.saveText(filename, type, content);
    return;
  }
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const EXPORT_I18N = {
  it: {
    locale: 'it-IT', reportTitle: 'BESS Arbitraggio - Report simulazione', generated: 'Generato il', customer: 'Cliente', project: 'Progetto', owner: 'Referente',
    input: 'Input', mode: 'Modalità', category: 'Categoria Huawei', scenario: 'Scenario', targetMwh: 'Target BESS MWh', simMwh: 'Capacità simulata MWh', duration: 'Durata target h', budget: 'Budget €', costKwh: 'Costo €/kWh', cycles: 'Cicli annui arbitraggio', efficiency: 'Efficienza %', pvMwp: 'PV MWp', pvYield: 'PV produzione specifica MWh/MWp', pvShare: 'PV verso BESS %',
    energyPrices: 'Prezzi energia', source: 'Fonte', zone: 'Zona', date: 'Data', lastUpdate: 'Ultimo aggiornamento', spreadBase: 'Spread base €/MWh', spreadEffective: 'Spread effettivo €/MWh',
    economics: 'Risultati economici', arbitrage: 'Ricavo arbitraggio annuo', ternaNet: 'Servizio Terna netto annuo', gross: 'Ricavo lordo annuo totale', om: 'O&M annuo', degradation: 'Degrado SOH annuo', ebitda: 'EBITDA annuo', roi: 'ROI annuo', payback: 'Payback anni',
    huawei: 'Soluzione Huawei consigliata', solution: 'Soluzione', segment: 'Segmento', capacity: 'Capacità MWh', power: 'Potenza MW', deviation: 'Scostamento target', value: 'Valore', item: 'Voce', enabled: 'Abilitato', product: 'Prodotto', area: 'Area', contractPower: 'Potenza contrattuale MW', premium: 'Premio annuo €/MW', months: 'Mesi contratto', availability: 'Disponibilità %', activationOffer: 'Offerta €/MW/intervento', interventions: 'Interventi stimati/anno', eventDuration: 'Durata intervento min', tests: 'Test non remunerati/anno', serviceCosts: 'Costi servizio €/anno', capacityRevenue: 'Ricavo capacità', activationRevenue: 'Ricavo attivazioni', netService: 'Netto servizio', reservedEnergy: 'Energia riservata MWh/intervento', serviceEnergy: 'Energia servizio MWh/anno', warning: 'Warning', notes: 'Note',
    soh: 'Degrado SOH', sohStart: 'SOH iniziale %', sohEol: 'SOH fine vita %', efcEol: 'Cicli EFC fine vita', capexShare: 'Quota batteria su CAPEX %', calendar: 'Calendar aging %/anno', dod: 'DoD operativo %', temp: 'Fattore temperatura', throughput: 'Throughput MWh/anno', annualEfc: 'EFC annui', adjustedEfc: 'EFC corretti per stress', cRate: 'C-rate effettivo', cycleLoss: 'Perdita SOH ciclica %/anno', totalLoss: 'Perdita SOH totale %/anno', sohEnd: 'SOH fine anno %', yearsEol: 'Anni stimati a EOL', batteryValue: 'Valore batteria stimato', note: 'Nota',
    alternatives: 'Alternative Huawei', boq: 'BOQ', monthly: 'Economics', priceSheet: 'Prezzi energia', qty: 'Quantità', supplier: 'Fornitore', spec: 'Specifica', revenues: 'Ricavi', costs: 'Costi', margin: 'Margine', hour: 'Ora', price: 'Prezzo €/MWh', print: 'Stampa / Salva PDF',
    coverText: 'Report tecnico-commerciale generato dalla web app. Configurazione finale da validare in fase di offerta tecnica.', kpiInvestment: 'Investimento', kpiBess: 'Capacità BESS simulata', kpiHuawei: 'Soluzione Huawei', kpiPower: 'Potenza installata', kpiTerna: 'Terna netto', mainInput: 'Input principali', pvAbsent: 'Non presente', finalNote: 'Nota: la BOQ è una base preliminare per la proposta commerciale. Servizio Terna, qualifica A.40/A.41/A.42, garanzia SOH e configurazione Huawei finale devono essere validati tecnicamente.', yes: 'Sì', no: 'No', na: 'n.d.', years: 'anni'
  },
  en: {
    locale: 'en-US', reportTitle: 'BESS Arbitrage - Simulation report', generated: 'Generated on', customer: 'Customer', project: 'Project', owner: 'Sales owner',
    input: 'Input', mode: 'Mode', category: 'Huawei category', scenario: 'Scenario', targetMwh: 'Target BESS MWh', simMwh: 'Simulated capacity MWh', duration: 'Target duration h', budget: 'Budget €', costKwh: 'Cost €/kWh', cycles: 'Annual arbitrage cycles', efficiency: 'Efficiency %', pvMwp: 'PV MWp', pvYield: 'PV specific production MWh/MWp', pvShare: 'PV to BESS %',
    energyPrices: 'Energy prices', source: 'Source', zone: 'Zone', date: 'Date', lastUpdate: 'Last update', spreadBase: 'Base spread €/MWh', spreadEffective: 'Effective spread €/MWh',
    economics: 'Economic results', arbitrage: 'Annual arbitrage revenue', ternaNet: 'Annual net Terna service', gross: 'Total annual gross revenue', om: 'Annual O&M', degradation: 'Annual SOH degradation', ebitda: 'Annual EBITDA', roi: 'Annual ROI', payback: 'Payback years',
    huawei: 'Recommended Huawei solution', solution: 'Solution', segment: 'Segment', capacity: 'Capacity MWh', power: 'Power MW', deviation: 'Target deviation', value: 'Value', item: 'Item', enabled: 'Enabled', product: 'Product', area: 'Area', contractPower: 'Contracted power MW', premium: 'Annual premium €/MW', months: 'Contract months', availability: 'Availability %', activationOffer: 'Offer €/MW/event', interventions: 'Expected events/year', eventDuration: 'Event duration min', tests: 'Non-remunerated tests/year', serviceCosts: 'Service costs €/year', capacityRevenue: 'Capacity revenue', activationRevenue: 'Activation revenue', netService: 'Net service', reservedEnergy: 'Reserved energy MWh/event', serviceEnergy: 'Service energy MWh/year', warning: 'Warnings', notes: 'Notes',
    soh: 'SOH degradation', sohStart: 'Initial SOH %', sohEol: 'End-of-life SOH %', efcEol: 'EFC cycles at EOL', capexShare: 'Battery share of CAPEX %', calendar: 'Calendar aging %/year', dod: 'Operating DoD %', temp: 'Temperature factor', throughput: 'Throughput MWh/year', annualEfc: 'Annual EFC', adjustedEfc: 'Stress-adjusted EFC', cRate: 'Actual C-rate', cycleLoss: 'Cyclic SOH loss %/year', totalLoss: 'Total SOH loss %/year', sohEnd: 'Year-end SOH %', yearsEol: 'Estimated years to EOL', batteryValue: 'Estimated battery value', note: 'Note',
    alternatives: 'Huawei alternatives', boq: 'BOQ', monthly: 'Economics', priceSheet: 'Energy prices', qty: 'Qty', supplier: 'Supplier', spec: 'Specification', revenues: 'Revenues', costs: 'Costs', margin: 'Margin', hour: 'Hour', price: 'Price €/MWh', print: 'Print / Save PDF',
    coverText: 'Technical-commercial report generated by the web app. Final configuration to be validated during technical offer stage.', kpiInvestment: 'Investment', kpiBess: 'Simulated BESS capacity', kpiHuawei: 'Huawei solution', kpiPower: 'Installed power', kpiTerna: 'Net Terna', mainInput: 'Main inputs', pvAbsent: 'Not present', finalNote: 'Note: the BOQ is a preliminary basis for the commercial proposal. Terna service, A.40/A.41/A.42 qualification, SOH warranty and final Huawei configuration must be technically validated.', yes: 'Yes', no: 'No', na: 'n/a', years: 'years'
  },
  zh: {
    locale: 'zh-CN', reportTitle: 'BESS 套利 - 模拟报告', generated: '生成时间', customer: '客户', project: '项目', owner: '销售负责人',
    input: '输入', mode: '模式', category: '华为类别', scenario: '场景', targetMwh: '目标 BESS MWh', simMwh: '模拟容量 MWh', duration: '目标时长 h', budget: '预算 €', costKwh: '成本 €/kWh', cycles: '年度套利循环', efficiency: '效率 %', pvMwp: '光伏 MWp', pvYield: '光伏单位发电量 MWh/MWp', pvShare: '光伏进入 BESS %',
    energyPrices: '电价', source: '来源', zone: '区域', date: '日期', lastUpdate: '最后更新', spreadBase: '基础价差 €/MWh', spreadEffective: '有效价差 €/MWh',
    economics: '经济结果', arbitrage: '年度套利收益', ternaNet: '年度 Terna 净收益', gross: '年度总毛收益', om: '年度 O&M', degradation: '年度 SOH 衰减', ebitda: '年度 EBITDA', roi: '年度 ROI', payback: '回收期 年',
    huawei: '推荐华为方案', solution: '方案', segment: '类别', capacity: '容量 MWh', power: '功率 MW', deviation: '目标偏差', value: '值', item: '项目', enabled: '启用', product: '产品', area: '区域', contractPower: '合同功率 MW', premium: '年度容量费 €/MW', months: '合同月数', availability: '可用率 %', activationOffer: '报价 €/MW/次', interventions: '预计响应次数/年', eventDuration: '响应时长 min', tests: '无偿测试次数/年', serviceCosts: '服务成本 €/年', capacityRevenue: '容量收益', activationRevenue: '响应收益', netService: '服务净收益', reservedEnergy: '预留电量 MWh/次', serviceEnergy: '服务电量 MWh/年', warning: '预警', notes: '备注',
    soh: 'SOH 衰减', sohStart: '初始 SOH %', sohEol: 'EOL SOH %', efcEol: 'EOL 等效循环', capexShare: '电池占 CAPEX %', calendar: '日历衰减 %/年', dod: '运行 DoD %', temp: '温度系数', throughput: '吞吐量 MWh/年', annualEfc: '年度 EFC', adjustedEfc: '应力修正 EFC', cRate: '实际 C-rate', cycleLoss: '循环 SOH 损失 %/年', totalLoss: '总 SOH 损失 %/年', sohEnd: '年末 SOH %', yearsEol: '预计到 EOL 年数', batteryValue: '估算电池价值', note: '备注',
    alternatives: '华为备选方案', boq: 'BOQ', monthly: '经济测算', priceSheet: '电价', qty: '数量', supplier: '供应商', spec: '规格', revenues: '收益', costs: '成本', margin: '毛利', hour: '小时', price: '价格 €/MWh', print: '打印 / 保存 PDF',
    coverText: '由 Web App 生成的技术商务报告。最终配置需在技术报价阶段确认。', kpiInvestment: '投资', kpiBess: '模拟 BESS 容量', kpiHuawei: '华为方案', kpiPower: '装机功率', kpiTerna: 'Terna 净收益', mainInput: '主要输入', pvAbsent: '无', finalNote: '备注：BOQ 是商务方案的初步基础。Terna 服务、A.40/A.41/A.42 资格、SOH 质保和最终华为配置均需技术验证。', yes: '是', no: '否', na: '无', years: '年'
  }
};

function getLabels(payload) {
  return EXPORT_I18N[payload?.language] || EXPORT_I18N.it;
}
function fmtNumber(payload, value, digits = 2) {
  const labels = getLabels(payload);
  return new Intl.NumberFormat(labels.locale, { maximumFractionDigits: digits }).format(Number.isFinite(Number(value)) ? Number(value) : 0);
}
function fmtEuro(payload, value, digits = 0) {
  const labels = getLabels(payload);
  return new Intl.NumberFormat(labels.locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: digits }).format(Number.isFinite(Number(value)) ? Number(value) : 0);
}
function fmtDate(payload, value) {
  const labels = getLabels(payload);
  try { return new Date(value || Date.now()).toLocaleString(labels.locale); } catch { return ''; }
}

export function downloadJson(payload) {
  downloadBlob(JSON.stringify(payload, null, 2), `bess-arbitraggio-${new Date().toISOString().slice(0, 10)}.json`, 'application/json;charset=utf-8');
}

function worksheet(name, rows) {
  const cells = rows.map((row) => `<Row>${row.map((value) => `<Cell><Data ss:Type="String">${htmlEscape(value)}</Data></Cell>`).join('')}</Row>`).join('');
  return `<Worksheet ss:Name="${htmlEscape(name).slice(0, 31)}"><Table>${cells}</Table></Worksheet>`;
}

export function exportExcelXml(payload) {
  const l = getLabels(payload);
  const input = payload.input || {};
  const economics = payload.economics || {};
  const solution = payload.selectedSolution || {};
  const alternatives = payload.alternatives || [];
  const boq = solution.boq || [];
  const service = economics.interruptibility || {};
  const soh = economics.soh || {};
  const sohInput = input.soh || {};
  const ternaInput = input.interruptibility || {};

  const summaryRows = [
    [l.reportTitle],
    [l.generated, fmtDate(payload, payload.generatedAt)],
    [l.customer, payload.client?.clientName || ''],
    [l.project, payload.client?.projectName || ''],
    [l.owner, payload.client?.salesOwner || ''],
    [],
    [l.input],
    [l.mode, input.mode],
    [l.category, input.segment],
    [l.scenario, input.scenario],
    [l.targetMwh, fmtNumber(payload, input.targetCapacityMwh, 3)],
    [l.simMwh, fmtNumber(payload, input.simulationCapacityMwh, 3)],
    [l.duration, fmtNumber(payload, input.durationHours, 2)],
    [l.budget, fmtEuro(payload, input.budget)],
    [l.costKwh, fmtNumber(payload, input.costPerKwh, 0)],
    [l.cycles, fmtNumber(payload, input.cycles, 0)],
    [l.efficiency, fmtNumber(payload, input.efficiency, 1)],
    [l.pvMwp, fmtNumber(payload, input.pvPowerMwp, 2)],
    [l.pvYield, fmtNumber(payload, input.pvYieldMwhPerMwp, 0)],
    [l.pvShare, fmtNumber(payload, input.pvToBessPct, 1)],
    [],
    [l.energyPrices],
    [l.source, payload.priceSource],
    [l.zone, payload.priceZone],
    [l.date, payload.priceDate],
    [l.lastUpdate, payload.lastUpdate ? fmtDate(payload, payload.lastUpdate) : ''],
    [l.spreadBase, fmtNumber(payload, economics.spreadData?.spread, 1)],
    [l.spreadEffective, fmtNumber(payload, economics.effectiveSpread, 1)],
    [],
    [l.economics],
    [l.arbitrage, fmtEuro(payload, economics.energyArbitrageRevenue)],
    [l.ternaNet, fmtEuro(payload, service.netRevenue)],
    [l.gross, fmtEuro(payload, economics.grossRevenue)],
    [l.om, fmtEuro(payload, economics.om)],
    [l.degradation, fmtEuro(payload, economics.degradation)],
    [l.ebitda, fmtEuro(payload, economics.ebitda)],
    [l.roi, `${fmtNumber(payload, (economics.roi || 0) * 100, 1)}%`],
    [l.payback, economics.payback ? fmtNumber(payload, economics.payback, 1) : l.na],
    [],
    [l.huawei],
    [l.solution, solution.label],
    [l.segment, solution.segment],
    [l.capacity, fmtNumber(payload, solution.capacityMwh, 3)],
    [l.power, fmtNumber(payload, solution.powerMw, 3)],
    [l.duration, fmtNumber(payload, solution.durationHours, 2)],
    [l.deviation, `${solution.deltaPct > 0 ? '+' : ''}${fmtNumber(payload, solution.deltaPct, 1)}%`]
  ];

  const ternaRows = [
    [l.item, l.value],
    [l.enabled, ternaInput.interruptibilityEnabled ? l.yes : l.no],
    [l.product, ternaInput.ternaProduct || ''],
    [l.area, ternaInput.ternaArea || ''],
    [l.contractPower, fmtNumber(payload, ternaInput.ternaContractPowerMw, 3)],
    [l.premium, fmtEuro(payload, ternaInput.ternaAnnualPremium)],
    [l.months, ternaInput.ternaMonths],
    [l.availability, ternaInput.ternaAvailabilityPct],
    [l.activationOffer, fmtEuro(payload, ternaInput.ternaOfferEurMwIntervention)],
    [l.interventions, ternaInput.ternaExpectedInterventions],
    [l.eventDuration, ternaInput.ternaActivationMinutes],
    [l.tests, ternaInput.ternaTestsYear],
    [l.serviceCosts, fmtEuro(payload, ternaInput.ternaAnnualCosts)],
    [l.capacityRevenue, fmtEuro(payload, service.capacityRevenue)],
    [l.activationRevenue, fmtEuro(payload, service.activationRevenue)],
    [l.netService, fmtEuro(payload, service.netRevenue)],
    [l.reservedEnergy, fmtNumber(payload, service.requiredEnergyMwh, 3)],
    [l.serviceEnergy, fmtNumber(payload, service.serviceEnergyMwh, 3)],
    [l.warning, (service.warnings || []).join(' | ')],
    [l.notes, (service.notes || []).join(' | ')]
  ];

  const sohRows = [
    [l.item, l.value],
    [l.sohStart, fmtNumber(payload, sohInput.sohStartPct, 1)],
    [l.sohEol, fmtNumber(payload, sohInput.sohEolPct, 1)],
    [l.efcEol, fmtNumber(payload, sohInput.sohWarrantyCycles, 0)],
    [l.capexShare, fmtNumber(payload, sohInput.batteryCapexSharePct, 1)],
    [l.calendar, fmtNumber(payload, sohInput.calendarLossPctYear, 2)],
    [l.dod, fmtNumber(payload, sohInput.dodPct, 1)],
    [l.temp, fmtNumber(payload, sohInput.temperatureFactor, 2)],
    [l.throughput, fmtNumber(payload, soh.throughputMwh, 1)],
    [l.annualEfc, fmtNumber(payload, soh.annualEfc, 1)],
    [l.adjustedEfc, fmtNumber(payload, soh.adjustedAnnualEfc, 1)],
    [l.cRate, fmtNumber(payload, soh.actualCRate, 3)],
    [l.cycleLoss, fmtNumber(payload, soh.cycleSohLossPctYear, 3)],
    [l.totalLoss, fmtNumber(payload, soh.totalSohLossPctYear, 3)],
    [l.sohEnd, fmtNumber(payload, soh.sohEndYear, 2)],
    [l.yearsEol, soh.estimatedYearsToEol ? fmtNumber(payload, soh.estimatedYearsToEol, 1) : l.na],
    [l.batteryValue, fmtEuro(payload, soh.batteryReplacementValue)],
    [l.degradation, fmtEuro(payload, soh.degradationEurYear)],
    [l.note, soh.note || '']
  ];

  const alternativesRows = [
    [l.solution, l.segment, l.capacity, l.power, l.duration, l.deviation, l.notes],
    ...alternatives.map((item) => [
      item.label,
      item.segment,
      fmtNumber(payload, item.capacityMwh, 3),
      fmtNumber(payload, item.powerMw, 3),
      fmtNumber(payload, item.durationHours, 2),
      `${item.deltaPct > 0 ? '+' : ''}${fmtNumber(payload, item.deltaPct, 1)}%`,
      item.note
    ])
  ];

  const boqRows = [
    [l.item, l.spec, l.qty, l.supplier, l.notes],
    ...boq.map((line) => [line.item, line.specification, line.quantity, line.supplier, line.remark])
  ];

  const monthlyRows = [
    [l.hour.replace('Ora', 'Mese'), l.revenues, l.costs, l.margin],
    ...(economics.monthly || []).map((row) => [row.mese, row.ricavi, row.costi, row.margine])
  ];

  const pricesRows = [
    [l.hour, l.price, l.source, l.zone],
    ...(payload.prices || []).slice(0, 96).map((row) => [row.hour || row.datetime, row.price ?? row.prezzo, row.source, row.zone])
  ];

  const workbook = `<?xml version="1.0"?>
  <?mso-application progid="Excel.Sheet"?>
  <Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
    xmlns:o="urn:schemas-microsoft-com:office:office"
    xmlns:x="urn:schemas-microsoft-com:office:excel"
    xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
    xmlns:html="http://www.w3.org/TR/REC-html40">
    ${worksheet('Summary', summaryRows)}
    ${worksheet(l.ternaNet, ternaRows)}
    ${worksheet(l.soh, sohRows)}
    ${worksheet(l.alternatives, alternativesRows)}
    ${worksheet(l.boq, boqRows)}
    ${worksheet(l.monthly, monthlyRows)}
    ${worksheet(l.priceSheet, pricesRows)}
  </Workbook>`;

  downloadBlob(workbook, `bess-arbitraggio-report-${new Date().toISOString().slice(0, 10)}.xls`, 'application/vnd.ms-excel;charset=utf-8');
}

function tableHtml(headers, rows) {
  return `<table><thead><tr>${headers.map((h) => `<th>${htmlEscape(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${htmlEscape(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

export function openPrintablePdfReport(payload) {
  const l = getLabels(payload);
  const input = payload.input || {};
  const solution = payload.selectedSolution || {};
  const economics = payload.economics || {};
  const alternatives = payload.alternatives || [];
  const boq = solution.boq || [];
  const service = economics.interruptibility || {};
  const soh = economics.soh || {};

  const kpis = [
    [l.kpiInvestment, fmtEuro(payload, input.capex || 0)],
    [l.kpiBess, `${fmtNumber(payload, input.simulationCapacityMwh, 3)} MWh`],
    [l.kpiHuawei, solution.label || ''],
    [l.kpiPower, `${fmtNumber(payload, solution.powerMw, 3)} MW`],
    [l.ebitda, fmtEuro(payload, economics.ebitda)],
    [l.roi, `${fmtNumber(payload, (economics.roi || 0) * 100, 1)}%`],
    [l.payback, economics.payback ? `${fmtNumber(payload, economics.payback, 1)} ${l.years}` : l.na],
    [l.kpiTerna, fmtEuro(payload, service.netRevenue)]
  ];

  const html = `<!doctype html>
<html lang="${htmlEscape(payload.language || 'it')}">
<head>
<meta charset="utf-8" />
<title>${htmlEscape(l.reportTitle)}</title>
<style>
  body { font-family: Arial, "Noto Sans CJK SC", sans-serif; color: #111827; margin: 0; padding: 36px; background: #fff; }
  .cover { border-bottom: 4px solid #cf0a2c; padding-bottom: 18px; margin-bottom: 24px; }
  .brand { color:#cf0a2c; font-weight:800; letter-spacing:.1em; margin-bottom: 12px; }
  h1 { font-size: 32px; margin: 0 0 8px; letter-spacing: -0.04em; }
  h2 { margin: 28px 0 10px; font-size: 20px; }
  p { color: #4b5563; }
  .meta { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 18px; }
  .meta div, .kpi { border: 1px solid #e5e7eb; border-radius: 14px; padding: 12px; background: #f9fafb; }
  .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  .kpi span { display: block; color: #6b7280; font-size: 12px; }
  .kpi strong { display: block; margin-top: 4px; font-size: 18px; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; margin-top: 8px; }
  th, td { border: 1px solid #e5e7eb; padding: 8px; text-align: left; vertical-align: top; }
  th { background: #f3f4f6; }
  .note { margin-top: 20px; padding: 12px; background: #fff7ed; border: 1px solid #fed7aa; border-radius: 12px; }
  button { float:right;padding:10px 14px;border-radius:10px;border:0;background:#cf0a2c;color:white;font-weight:bold; }
  @media print { body { padding: 18mm; } button { display:none; } .page-break { page-break-before: always; } }
</style>
</head>
<body>
  <button onclick="window.print()">${htmlEscape(l.print)}</button>
  <section class="cover">
    <div class="brand">HUAWEI FusionSolar</div>
    <h1>${htmlEscape(l.reportTitle)}</h1>
    <p>${htmlEscape(l.coverText)}</p>
    <div class="meta">
      <div><strong>${htmlEscape(l.customer)}</strong><br>${htmlEscape(payload.client?.clientName || '-')}</div>
      <div><strong>${htmlEscape(l.project)}</strong><br>${htmlEscape(payload.client?.projectName || '-')}</div>
      <div><strong>${htmlEscape(l.date)}</strong><br>${htmlEscape(fmtDate(payload, payload.generatedAt))}</div>
    </div>
  </section>

  <section class="kpis">
    ${kpis.map(([label, value]) => `<div class="kpi"><span>${htmlEscape(label)}</span><strong>${htmlEscape(value)}</strong></div>`).join('')}
  </section>

  <h2>${htmlEscape(l.mainInput)}</h2>
  ${tableHtml([l.item, l.value], [
    [l.mode, input.mode],
    [l.category, input.segment],
    [l.scenario, input.scenario],
    [l.targetMwh, `${fmtNumber(payload, input.targetCapacityMwh, 3)} MWh`],
    [l.duration, `${fmtNumber(payload, input.durationHours, 2)} h`],
    ['PV', input.mode === 'bess_pv' ? `${fmtNumber(payload, input.pvPowerMwp, 2)} MWp` : l.pvAbsent],
    [l.source, `${payload.priceSource || ''} - ${l.zone} ${payload.priceZone || ''}`]
  ])}

  <h2>${htmlEscape(l.huawei)}</h2>
  ${tableHtml([l.item, l.value], [
    [l.solution, solution.label || ''],
    [l.segment, solution.segment || ''],
    [l.capacity, `${fmtNumber(payload, solution.capacityMwh, 3)} MWh`],
    [l.power, `${fmtNumber(payload, solution.powerMw, 3)} MW`],
    [l.duration, `${fmtNumber(payload, solution.durationHours, 2)} h`],
    [l.deviation, `${solution.deltaPct > 0 ? '+' : ''}${fmtNumber(payload, solution.deltaPct, 1)}%`],
    [l.notes, solution.note || '']
  ])}

  <h2>${htmlEscape(l.ternaNet)}</h2>
  ${tableHtml([l.item, l.value], [
    [l.enabled, input.interruptibility?.interruptibilityEnabled ? l.yes : l.no],
    [l.product, input.interruptibility?.ternaProduct || ''],
    [l.area, input.interruptibility?.ternaArea || ''],
    [l.contractPower, `${fmtNumber(payload, input.interruptibility?.ternaContractPowerMw, 3)} MW`],
    [l.premium, `${fmtEuro(payload, input.interruptibility?.ternaAnnualPremium)} / MW`],
    [l.capacityRevenue, fmtEuro(payload, service.capacityRevenue)],
    [l.activationRevenue, fmtEuro(payload, service.activationRevenue)],
    [l.serviceCosts, fmtEuro(payload, service.annualServiceCosts)],
    [l.netService, fmtEuro(payload, service.netRevenue)],
    [l.warning, (service.warnings || []).join(' | ') || '-']
  ])}

  <h2>${htmlEscape(l.soh)}</h2>
  ${tableHtml([l.item, l.value], [
    [l.degradation, fmtEuro(payload, soh.degradationEurYear)],
    [l.totalLoss, `${fmtNumber(payload, soh.totalSohLossPctYear, 2)}%`],
    [l.sohEnd, `${fmtNumber(payload, soh.sohEndYear, 1)}%`],
    [l.annualEfc, fmtNumber(payload, soh.annualEfc, 1)],
    [l.yearsEol, soh.estimatedYearsToEol ? `${fmtNumber(payload, soh.estimatedYearsToEol, 1)} ${l.years}` : l.na],
    [l.note, soh.note || '']
  ])}

  <h2>${htmlEscape(l.alternatives)}</h2>
  ${tableHtml([l.solution, l.segment, l.capacity, l.power, l.deviation], alternatives.slice(0, 5).map((item) => [
    item.label, item.segment, `${fmtNumber(payload, item.capacityMwh, 3)} MWh`, `${fmtNumber(payload, item.powerMw, 3)} MW`, `${item.deltaPct > 0 ? '+' : ''}${fmtNumber(payload, item.deltaPct, 1)}%`
  ]))}

  <div class="page-break"></div>
  <h2>${htmlEscape(l.economics)}</h2>
  ${tableHtml([l.item, l.value], [
    [l.arbitrage, fmtEuro(payload, economics.energyArbitrageRevenue)],
    [l.ternaNet, fmtEuro(payload, service.netRevenue)],
    [l.gross, fmtEuro(payload, economics.grossRevenue)],
    [l.om, fmtEuro(payload, economics.om)],
    [l.degradation, fmtEuro(payload, economics.degradation)],
    [l.ebitda, fmtEuro(payload, economics.ebitda)],
    [l.roi, `${fmtNumber(payload, (economics.roi || 0) * 100, 1)}%`],
    [l.payback, economics.payback ? `${fmtNumber(payload, economics.payback, 1)} ${l.years}` : l.na],
    ['MWh', `${fmtNumber(payload, economics.dischargedMwh, 1)} MWh`]
  ])}

  <h2>${htmlEscape(l.boq)}</h2>
  ${tableHtml([l.item, l.spec, l.qty, l.supplier, l.notes], boq.map((line) => [line.item, line.specification, line.quantity, line.supplier, line.remark]))}

  <div class="note">${htmlEscape(l.finalNote)}</div>
</body>
</html>`;

  if (typeof window !== 'undefined' && window.AndroidBridge?.printHtml) {
    window.AndroidBridge.printHtml(html);
    return;
  }

  const win = window.open('', '_blank');
  if (!win) return;
  win.document.write(html);
  win.document.close();
  win.focus();
}
