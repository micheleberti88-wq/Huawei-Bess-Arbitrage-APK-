export const LANGUAGE_OPTIONS = [
  { code: 'it', label: 'Italiano', short: 'IT' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'zh', label: '中文', short: '中文' }
];

export const LOCALES = {
  it: 'it-IT',
  en: 'en-US',
  zh: 'zh-CN'
};

export const UI_COPY = {
  it: {
    appName: 'BESS Arbitraggio',
    brandLine: 'Huawei FusionSolar Ready',
    title: 'Simulatore tecnico-commerciale con configuratore Huawei',
    subtitle: 'Input cliente, prezzi energia aggiornabili, calcolo economico, servizio Terna, modello SOH, soluzione Huawei finale, BOQ preliminare ed export report.',
    logoHint: 'Carica il logo ufficiale autorizzato in public/logos/huawei-logo.png',
    actions: { refresh: 'Aggiorna prezzi', save: 'Salva', pdf: 'PDF', excel: 'Excel', json: 'JSON', print: 'Stampa / Salva PDF' },
    language: 'Lingua',
    status: { priceSource: 'Fonte prezzi', zone: 'Zona', priceDate: 'Data prezzi', lastUpdate: 'Ultimo aggiornamento', spread: 'Spread calcolato', terna: 'Terna', inactive: 'non attivo' },
    inputTitle: 'Input simulazione',
    modes: { solo_bess: 'Solo BESS', bess_pv: 'BESS + PV', budget: 'Budget' },
    customer: { title: 'Dati cliente', client: 'Cliente', clientPh: 'Ragione sociale cliente', project: 'Progetto', projectPh: 'Nome progetto / sito', owner: 'Referente commerciale', ownerPh: 'Nome referente' },
    segment: { label: 'Categoria prodotto Huawei', auto: 'Auto', utility: 'Utility: solo 5015 / 2507', ci: 'C&I: 241 / 215 / 161 / 107' },
    fields: { investment: 'Investimento totale cliente (€)', investmentHint: 'La capacità target viene stimata dal budget e dal costo €/kWh.', requestedCapacity: 'Capacità BESS richiesta (MWh)', costKwh: 'Costo stimato €/kWh', duration: 'Durata target (h)', cycles: 'Cicli annui', efficiency: 'Efficienza %', scenario: 'Scenario', useHuaweiCapacity: 'Usa capacità reale della soluzione Huawei selezionata nei calcoli' },
    soh: { title: 'Degrado batteria / SOH', start: 'SOH iniziale %', eol: 'SOH fine vita %', warrantyCycles: 'Cicli EFC a fine vita', warrantyHint: 'Input commerciale/garanzia da aggiornare con contratto Huawei.', batteryShare: 'Quota batteria su CAPEX %', calendar: 'Calendar aging %/anno', dod: 'DoD operativo %', temp: 'Fattore stress temperatura / sito', sectionTitle: 'Degrado economico basato su SOH', sectionSub: 'Il vecchio costo €/MWh è sostituito da una stima €/anno legata a EFC, DoD, C-rate e valore batteria.', annualCost: 'Degrado €/anno', annualLoss: 'Perdita SOH annua', sohEnd: 'SOH fine anno', yearsEol: 'Anni stimati a EOL', annualEfc: 'EFC annui', batteryValue: 'Valore batteria stimato', note: 'Modello finanziario parametrico: aggiornare cicli EFC, SOH EOL e quota batteria con la garanzia/contratto Huawei effettivo.' },
    terna: { title: 'Servizio Terna / Interrompibilità', enable: 'Inserisci incentivo Terna nel ROI', product: 'Prodotto', area: 'Area Terna', premium: 'Premio annuo €/MW', power: 'Potenza contrattuale MW', months: 'Mesi contratto', availability: 'Fattore disponibilità %', costs: 'Costi servizio €/anno', offer: 'Offerta attivazione €/MW/int.', interventions: 'Interventi stimati/anno', duration: 'Durata intervento min', tests: 'Test non remunerati/anno', sectionTitle: 'Servizio Terna / Modulazione straordinaria', sectionSub: 'Il valore netto viene incluso in EBITDA, ROI e payback quando il servizio è attivo.', precheckOk: 'Pre-check OK', verify: 'Da verificare', inactive: 'Non attivo', capacityPremium: 'Premio capacità', activationRevenue: 'Ricavo attivazioni', serviceCosts: 'Costi servizio', netRoi: 'Netto nel ROI', reservedEnergy: 'Energia riservata', testsEnergy: 'Energia test/interventi', areas: { continente: 'Continente', sicilia: 'Sicilia', sardegna: 'Sardegna' }, products: { durata_limitata: 'Durata limitata BESS (max erogazione)', senza_limiti: 'Senza limiti / distacco' } },
    pv: { title: 'Dati impianto PV', size: 'Taglia PV (MWp)', yield: 'Produzione specifica', toBess: 'Quota energia PV verso BESS (%)' },
    prices: { title: 'Prezzi energia', zone: 'Zona GME', date: 'Data prezzi', autoRefresh: 'Aggiorna automaticamente ogni 15 minuti' },
    scenarios: { conservativo: 'Conservativo', realistico: 'Realistico', aggressivo: 'Aggressivo' },
    saved: { title: 'Simulazioni salvate', empty: 'Nessuna simulazione salvata in locale.', load: 'Carica', delete: 'Elimina' },
    metrics: { investment: 'Investimento', customerBudget: 'Budget cliente', bess: 'BESS simulato', target: 'Target', ebitda: 'EBITDA annuo', withTerna: 'Con Terna + arbitraggio', spread: 'Spread', payback: 'Payback', roi: 'ROI' },
    final: { title: 'Risultato finale possibile', sub: 'Riepilogo immediato della proposta da portare al cliente.', solution: 'Soluzione consigliata', capacity: 'Capacità finale', power: 'Potenza finale', deviation: 'Scostamento', arbitrageRevenue: 'Ricavo arbitraggio', ternaNet: 'Servizio Terna netto', om: 'O&M annuo', sohDegradation: 'Degrado SOH annuo', discharged: 'Energia scaricata', annualEfc: 'EFC annui', pvAnnual: 'PV annuo', sohEnd: 'SOH fine anno' },
    solution: { title: 'Soluzione Huawei consigliata', sub: 'Il motore sceglie la configurazione più vicina al target, tenendo conto di categoria, scostamento, numero unità e durata.', main: 'Proposta principale', alternative: 'Alternativa', capacity: 'Capacità', power: 'Potenza', duration: 'Durata', deviation: 'Scostamento' },
    charts: { revenue: 'Ricavi, costi e margine', soc: 'SOC e prezzo energia', cashflow: 'Cash flow cumulato', prices: 'Prezzi energia usati nella simulazione', revenueKey: 'Ricavi', costsKey: 'Costi', marginKey: 'Margine', socKey: 'SOC %', priceKey: 'Prezzo €/MWh', cashflowKey: 'Cash flow cumulato' },
    boq: { title: 'BOQ preliminare', sub: 'Da usare come base per proposta commerciale; validazione tecnica finale necessaria.', item: 'Voce', specification: 'Specifica', quantity: 'Q.tà', supplier: 'Fornitore', notes: 'Note' },
    na: 'n.d.', no: 'No', yes: 'Sì'
  },
  en: {
    appName: 'BESS Arbitrage',
    brandLine: 'Huawei FusionSolar Ready',
    title: 'Technical-commercial simulator with Huawei configurator',
    subtitle: 'Customer inputs, updateable energy prices, economic model, Terna service, SOH degradation model, final Huawei solution, preliminary BOQ and report exports.',
    logoHint: 'Place the authorized official logo in public/logos/huawei-logo.png',
    actions: { refresh: 'Refresh prices', save: 'Save', pdf: 'PDF', excel: 'Excel', json: 'JSON', print: 'Print / Save PDF' },
    language: 'Language',
    status: { priceSource: 'Price source', zone: 'Zone', priceDate: 'Price date', lastUpdate: 'Last update', spread: 'Calculated spread', terna: 'Terna', inactive: 'inactive' },
    inputTitle: 'Simulation inputs',
    modes: { solo_bess: 'BESS only', bess_pv: 'BESS + PV', budget: 'Budget' },
    customer: { title: 'Customer data', client: 'Customer', clientPh: 'Customer legal name', project: 'Project', projectPh: 'Project / site name', owner: 'Sales owner', ownerPh: 'Sales contact name' },
    segment: { label: 'Huawei product category', auto: 'Auto', utility: 'Utility: 5015 / 2507 only', ci: 'C&I: 241 / 215 / 161 / 107' },
    fields: { investment: 'Customer total investment (€)', investmentHint: 'The target capacity is estimated from budget and €/kWh cost.', requestedCapacity: 'Requested BESS capacity (MWh)', costKwh: 'Estimated cost €/kWh', duration: 'Target duration (h)', cycles: 'Annual cycles', efficiency: 'Efficiency %', scenario: 'Scenario', useHuaweiCapacity: 'Use actual selected Huawei solution capacity in calculations' },
    soh: { title: 'Battery degradation / SOH', start: 'Initial SOH %', eol: 'End-of-life SOH %', warrantyCycles: 'EFC cycles to end of life', warrantyHint: 'Commercial/warranty input to update with the Huawei contract.', batteryShare: 'Battery share of CAPEX %', calendar: 'Calendar aging %/year', dod: 'Operating DoD %', temp: 'Temperature / site stress factor', sectionTitle: 'SOH-based economic degradation', sectionSub: 'The old €/MWh cost is replaced by a yearly estimate linked to EFC, DoD, C-rate and battery value.', annualCost: 'Degradation €/year', annualLoss: 'Annual SOH loss', sohEnd: 'SOH at year end', yearsEol: 'Estimated years to EOL', annualEfc: 'Annual EFC', batteryValue: 'Estimated battery value', note: 'Parametric financial model: update EFC cycles, EOL SOH and battery share with the actual Huawei warranty/contract.' },
    terna: { title: 'Terna service / Interruptibility', enable: 'Include Terna incentive in ROI', product: 'Product', area: 'Terna area', premium: 'Annual premium €/MW', power: 'Contracted power MW', months: 'Contract months', availability: 'Availability factor %', costs: 'Service costs €/year', offer: 'Activation bid €/MW/event', interventions: 'Estimated events/year', duration: 'Event duration min', tests: 'Unpaid tests/year', sectionTitle: 'Terna service / Extraordinary modulation', sectionSub: 'Net service value is included in EBITDA, ROI and payback when enabled.', precheckOk: 'Pre-check OK', verify: 'To be checked', inactive: 'Inactive', capacityPremium: 'Capacity premium', activationRevenue: 'Activation revenue', serviceCosts: 'Service costs', netRoi: 'Net in ROI', reservedEnergy: 'Reserved energy', testsEnergy: 'Tests/events energy', areas: { continente: 'Mainland', sicilia: 'Sicily', sardegna: 'Sardinia' }, products: { durata_limitata: 'Limited-duration BESS (max injection)', senza_limiti: 'No-limit / load shedding' } },
    pv: { title: 'PV plant data', size: 'PV size (MWp)', yield: 'Specific production', toBess: 'PV energy to BESS (%)' },
    prices: { title: 'Energy prices', zone: 'GME zone', date: 'Price date', autoRefresh: 'Auto-refresh every 15 minutes' },
    scenarios: { conservativo: 'Conservative', realistico: 'Realistic', aggressivo: 'Aggressive' },
    saved: { title: 'Saved simulations', empty: 'No local simulations saved.', load: 'Load', delete: 'Delete' },
    metrics: { investment: 'Investment', customerBudget: 'Customer budget', bess: 'Simulated BESS', target: 'Target', ebitda: 'Annual EBITDA', withTerna: 'Terna + arbitrage', spread: 'Spread', payback: 'Payback', roi: 'ROI' },
    final: { title: 'Final feasible result', sub: 'Immediate proposal summary for the customer.', solution: 'Recommended solution', capacity: 'Final capacity', power: 'Final power', deviation: 'Deviation', arbitrageRevenue: 'Arbitrage revenue', ternaNet: 'Net Terna service', om: 'Annual O&M', sohDegradation: 'Annual SOH degradation', discharged: 'Discharged energy', annualEfc: 'Annual EFC', pvAnnual: 'Annual PV', sohEnd: 'SOH at year end' },
    solution: { title: 'Recommended Huawei solution', sub: 'The engine selects the closest configuration to target, considering category, deviation, unit count and duration.', main: 'Main proposal', alternative: 'Alternative', capacity: 'Capacity', power: 'Power', duration: 'Duration', deviation: 'Deviation' },
    charts: { revenue: 'Revenue, costs and margin', soc: 'SOC and energy price', cashflow: 'Cumulative cash flow', prices: 'Energy prices used in the simulation', revenueKey: 'Revenue', costsKey: 'Costs', marginKey: 'Margin', socKey: 'SOC %', priceKey: 'Price €/MWh', cashflowKey: 'Cumulative cash flow' },
    boq: { title: 'Preliminary BOQ', sub: 'Commercial proposal basis; final technical validation required.', item: 'Item', specification: 'Specification', quantity: 'Qty', supplier: 'Supplier', notes: 'Notes' },
    na: 'n/a', no: 'No', yes: 'Yes'
  },
  zh: {
    appName: 'BESS 套利',
    brandLine: 'Huawei FusionSolar Ready',
    title: '集成华为配置器的技术商务模拟器',
    subtitle: '客户输入、可更新电价、经济测算、Terna 服务、SOH 衰减模型、最终华为方案、初步 BOQ 以及报告导出。',
    logoHint: '请将授权的官方标识放入 public/logos/huawei-logo.png',
    actions: { refresh: '更新电价', save: '保存', pdf: 'PDF', excel: 'Excel', json: 'JSON', print: '打印 / 保存 PDF' },
    language: '语言',
    status: { priceSource: '电价来源', zone: '区域', priceDate: '电价日期', lastUpdate: '最后更新', spread: '计算价差', terna: 'Terna', inactive: '未启用' },
    inputTitle: '仿真输入',
    modes: { solo_bess: '仅 BESS', bess_pv: 'BESS + 光伏', budget: '预算' },
    customer: { title: '客户信息', client: '客户', clientPh: '客户公司名称', project: '项目', projectPh: '项目 / 场站名称', owner: '销售负责人', ownerPh: '联系人姓名' },
    segment: { label: '华为产品类别', auto: '自动', utility: 'Utility：仅 5015 / 2507', ci: '工商业：241 / 215 / 161 / 107' },
    fields: { investment: '客户总投资 (€)', investmentHint: '目标容量根据预算和 €/kWh 成本估算。', requestedCapacity: '需求 BESS 容量 (MWh)', costKwh: '估算成本 €/kWh', duration: '目标时长 (h)', cycles: '年循环次数', efficiency: '效率 %', scenario: '场景', useHuaweiCapacity: '在计算中使用所选华为方案的实际容量' },
    soh: { title: '电池衰减 / SOH', start: '初始 SOH %', eol: '寿命终止 SOH %', warrantyCycles: '至寿命终止的 EFC 循环', warrantyHint: '商务/质保输入，需根据华为合同更新。', batteryShare: '电池占 CAPEX 比例 %', calendar: '日历衰减 %/年', dod: '运行 DoD %', temp: '温度/场站应力系数', sectionTitle: '基于 SOH 的经济衰减', sectionSub: '用与 EFC、DoD、C-rate 和电池价值相关的年度估算，替代旧的 €/MWh 成本。', annualCost: '衰减 €/年', annualLoss: '年度 SOH 损失', sohEnd: '年末 SOH', yearsEol: '预计到 EOL 年限', annualEfc: '年度 EFC', batteryValue: '估算电池价值', note: '参数化财务模型：EFC、EOL SOH 和电池占比需根据华为实际质保/合同更新。' },
    terna: { title: 'Terna 服务 / 可中断性', enable: '将 Terna 激励计入 ROI', product: '产品', area: 'Terna 区域', premium: '年度补贴 €/MW', power: '合同功率 MW', months: '合同月份', availability: '可用率 %', costs: '服务成本 €/年', offer: '激活报价 €/MW/次', interventions: '预计事件/年', duration: '事件时长 min', tests: '无偿测试/年', sectionTitle: 'Terna 服务 / 特殊调制', sectionSub: '启用后，服务净值计入 EBITDA、ROI 和回收期。', precheckOk: '预检查通过', verify: '需核查', inactive: '未启用', capacityPremium: '容量补贴', activationRevenue: '激活收入', serviceCosts: '服务成本', netRoi: '计入 ROI 净值', reservedEnergy: '预留电量', testsEnergy: '测试/事件电量', areas: { continente: '意大利大陆', sicilia: '西西里', sardegna: '撒丁岛' }, products: { durata_limitata: '限时 BESS（最大出力）', senza_limiti: '无限制 / 负荷切除' } },
    pv: { title: '光伏电站数据', size: '光伏规模 (MWp)', yield: '单位发电量', toBess: '进入 BESS 的光伏电量 (%)' },
    prices: { title: '电价', zone: 'GME 区域', date: '电价日期', autoRefresh: '每 15 分钟自动刷新' },
    scenarios: { conservativo: '保守', realistico: '现实', aggressivo: '激进' },
    saved: { title: '已保存仿真', empty: '本地没有已保存的仿真。', load: '加载', delete: '删除' },
    metrics: { investment: '投资', customerBudget: '客户预算', bess: '仿真 BESS', target: '目标', ebitda: '年度 EBITDA', withTerna: 'Terna + 套利', spread: '价差', payback: '回收期', roi: 'ROI' },
    final: { title: '最终可行结果', sub: '面向客户的即时方案摘要。', solution: '推荐方案', capacity: '最终容量', power: '最终功率', deviation: '偏差', arbitrageRevenue: '套利收入', ternaNet: 'Terna 服务净值', om: '年度 O&M', sohDegradation: '年度 SOH 衰减', discharged: '放电电量', annualEfc: '年度 EFC', pvAnnual: '年度光伏', sohEnd: '年末 SOH' },
    solution: { title: '推荐华为方案', sub: '引擎根据类别、偏差、设备数量和时长选择最接近目标的配置。', main: '主方案', alternative: '备选方案', capacity: '容量', power: '功率', duration: '时长', deviation: '偏差' },
    charts: { revenue: '收入、成本和毛利', soc: 'SOC 与电价', cashflow: '累计现金流', prices: '仿真使用的电价', revenueKey: '收入', costsKey: '成本', marginKey: '毛利', socKey: 'SOC %', priceKey: '价格 €/MWh', cashflowKey: '累计现金流' },
    boq: { title: '初步 BOQ', sub: '用于商务方案基础；最终配置需技术验证。', item: '项目', specification: '规格', quantity: '数量', supplier: '供应商', notes: '备注' },
    na: '不适用', no: '否', yes: '是'
  }
};

export const REPORT_COPY = {
  it: {
    locale: 'it-IT', htmlLang: 'it', title: 'BESS Arbitraggio - Report simulazione', subtitle: 'Report tecnico-commerciale generato dalla web app. Configurazione finale da validare in fase di offerta tecnica.', generated: 'Generato il', customer: 'Cliente', project: 'Progetto', salesOwner: 'Referente', date: 'Data', kpis: 'KPI principali', inputs: 'Input principali', solution: 'Soluzione Huawei consigliata', terna: 'Servizio Terna / Modulazione straordinaria', soh: 'Degrado SOH', alternatives: 'Alternative', economics: 'Economics', boq: 'BOQ preliminare', note: 'Nota: la BOQ è una base preliminare per la proposta commerciale. Servizio Terna, qualifica A.40/A.41/A.42, garanzia SOH e configurazione Huawei finale devono essere validati tecnicamente.', item: 'Voce', value: 'Valore', print: 'Stampa / Salva PDF'
  },
  en: {
    locale: 'en-US', htmlLang: 'en', title: 'BESS Arbitrage - Simulation report', subtitle: 'Technical-commercial report generated by the web app. Final configuration must be technically validated before quotation.', generated: 'Generated on', customer: 'Customer', project: 'Project', salesOwner: 'Sales owner', date: 'Date', kpis: 'Main KPIs', inputs: 'Main inputs', solution: 'Recommended Huawei solution', terna: 'Terna service / Extraordinary modulation', soh: 'SOH degradation', alternatives: 'Alternatives', economics: 'Economics', boq: 'Preliminary BOQ', note: 'Note: the BOQ is a preliminary basis for the commercial proposal. Terna service, A.40/A.41/A.42 qualification, SOH warranty and final Huawei configuration must be technically validated.', item: 'Item', value: 'Value', print: 'Print / Save PDF'
  },
  zh: {
    locale: 'zh-CN', htmlLang: 'zh-CN', title: 'BESS 套利 - 仿真报告', subtitle: '由 Web 应用生成的技术商务报告。最终配置在报价前必须完成技术验证。', generated: '生成时间', customer: '客户', project: '项目', salesOwner: '销售负责人', date: '日期', kpis: '主要 KPI', inputs: '主要输入', solution: '推荐华为方案', terna: 'Terna 服务 / 特殊调制', soh: 'SOH 衰减', alternatives: '备选方案', economics: '经济性', boq: '初步 BOQ', note: '备注：BOQ 仅作为商务方案初步基础。Terna 服务、A.40/A.41/A.42 资质、SOH 质保和最终华为配置均需技术验证。', item: '项目', value: '数值', print: '打印 / 保存 PDF'
  }
};

export function getCopy(language) {
  return UI_COPY[language] || UI_COPY.it;
}

export function getReportCopy(language) {
  return REPORT_COPY[language] || REPORT_COPY.it;
}

export function getLocale(language) {
  return LOCALES[language] || LOCALES.it;
}
