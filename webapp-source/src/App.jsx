import React, { useEffect, useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import {
  BatteryCharging,
  BarChart3,
  Clock,
  Download,
  Euro,
  FileText,
  Globe2,
  RefreshCw,
  Save,
  ShieldCheck,
  Sparkles,
  Table,
  Trash2,
  TrendingUp,
  Zap
} from 'lucide-react';
import { SCENARIOS } from './catalog.js';
import { getHuaweiRecommendations } from './selector.js';
import { TERNA_AREA_PREMIUMS, generateDemoPrices, simulateEconomics } from './simulator.js';
import { downloadJson, exportExcelXml, openPrintablePdfReport } from './exporters.js';
import './styles.css';

const STORAGE_KEY = 'bess-arbitraggio-simulations-v1';
const LANGUAGE_KEY = 'bess-arbitraggio-language-v1';
const PRICE_ZONES = ['PUN', 'NORD', 'CNOR', 'CSUD', 'SUD', 'CALA', 'SICI', 'SARD', 'ALL'];

const LOCALE_BY_LANG = {
  it: 'it-IT',
  en: 'en-US',
  zh: 'zh-CN'
};

const LANGUAGE_OPTIONS = [
  { key: 'it', label: 'Italiano', short: 'IT' },
  { key: 'en', label: 'English', short: 'EN' },
  { key: 'zh', label: '中文', short: '中文' }
];

const I18N = {
  it: {
    appName: 'BESS Arbitraggio',
    heroEyebrow: 'Huawei FusionSolar • Smart ESS',
    heroTitle: 'Simulatore tecnico-commerciale con configuratore Huawei',
    heroSubtitle: 'Input cliente, prezzi energia aggiornabili, calcolo economico, servizio Terna, degrado SOH, soluzione Huawei finale, BOQ preliminare ed export report.',
    brandLine: 'Utility & C&I ESS configurator',
    language: 'Lingua',
    refreshPrices: 'Aggiorna prezzi',
    save: 'Salva',
    pdf: 'PDF',
    excel: 'Excel',
    json: 'JSON',
    priceSource: 'Fonte prezzi',
    zone: 'Zona',
    priceDate: 'Data prezzi',
    lastUpdate: 'Ultimo aggiornamento',
    calculatedSpread: 'Spread calcolato',
    terna: 'Terna',
    inactive: 'non attivo',
    notAvailable: 'n.d.',
    years: 'anni',
    auto: 'Auto',
    yes: 'Sì',
    no: 'No',
    inputSimulation: 'Input simulazione',
    modes: { solo_bess: 'Solo BESS', bess_pv: 'BESS + PV', budget: 'Budget' },
    clientData: 'Dati cliente',
    client: 'Cliente',
    clientPlaceholder: 'Ragione sociale cliente',
    project: 'Progetto',
    projectPlaceholder: 'Nome progetto / sito',
    salesOwner: 'Referente commerciale',
    salesOwnerPlaceholder: 'Nome referente',
    productCategory: 'Categoria prodotto Huawei',
    segments: { auto: 'Auto', utility: 'Utility: solo 5015 / 2507', ci: 'C&I: 241 / 215 / 161 / 107' },
    budgetTotal: 'Investimento totale cliente (€)',
    budgetHint: 'La capacità target viene stimata dal budget e dal costo €/kWh.',
    bessRequired: 'Capacità BESS richiesta (MWh)',
    estimatedCost: 'Costo stimato €/kWh',
    targetDuration: 'Durata target (h)',
    cyclesYear: 'Cicli annui',
    efficiency: 'Efficienza %',
    sohTitle: 'Degrado batteria / SOH',
    sohStart: 'SOH iniziale %',
    sohEol: 'SOH fine vita %',
    efcEol: 'Cicli EFC a fine vita',
    efcHint: 'Input commerciale/garanzia da aggiornare con contratto Huawei.',
    batteryCapexShare: 'Quota batteria su CAPEX %',
    calendarAging: 'Calendar aging %/anno',
    dod: 'DoD operativo %',
    temperatureStress: 'Fattore stress temperatura / sito',
    ternaTitle: 'Servizio Terna / Interrompibilità',
    ternaEnable: 'Inserisci incentivo Terna nel ROI',
    product: 'Prodotto',
    areaTerna: 'Area Terna',
    annualPremium: 'Premio annuo €/MW',
    contractPower: 'Potenza contrattuale MW',
    contractMonths: 'Mesi contratto',
    availability: 'Fattore disponibilità %',
    serviceCosts: 'Costi servizio €/anno',
    activationOffer: 'Offerta attivazione €/MW/int.',
    expectedInterventions: 'Interventi stimati/anno',
    activationDuration: 'Durata intervento min',
    nonPaidTests: 'Test non remunerati/anno',
    ternaProducts: { durata_limitata: 'Durata limitata BESS (max erogazione)', senza_limiti: 'Senza limiti / distacco' },
    ternaAreas: { continente: 'Continente', sicilia: 'Sicilia', sardegna: 'Sardegna' },
    pvTitle: 'Dati impianto PV',
    pvSize: 'Taglia PV (MWp)',
    pvYield: 'Produzione specifica',
    pvShare: 'Quota energia PV verso BESS (%)',
    energyPrices: 'Prezzi energia',
    gmeZone: 'Zona GME',
    autoRefresh: 'Aggiorna automaticamente ogni 15 minuti',
    scenario: 'Scenario',
    scenarios: { conservativo: 'Conservativo', realistico: 'Realistico', aggressivo: 'Aggressivo' },
    useHuaweiCapacity: 'Usa capacità reale della soluzione Huawei selezionata nei calcoli',
    savedSimulations: 'Simulazioni salvate',
    noSaved: 'Nessuna simulazione salvata in locale.',
    load: 'Carica',
    delete: 'Elimina',
    investment: 'Investimento',
    customerBudget: 'Budget cliente',
    simulatedBess: 'BESS simulato',
    target: 'Target',
    annualEbitda: 'EBITDA annuo',
    withTerna: 'Con Terna + arbitraggio',
    payback: 'Payback',
    finalResult: 'Risultato finale possibile',
    finalResultSubtitle: 'Riepilogo immediato della proposta da portare al cliente.',
    recommendedSolution: 'Soluzione consigliata',
    finalCapacity: 'Capacità finale',
    finalPower: 'Potenza finale',
    deviation: 'Scostamento',
    arbitrageRevenue: 'Ricavo arbitraggio',
    ternaNet: 'Servizio Terna netto',
    oandm: 'O&M annuo',
    sohDegradationAnnual: 'Degrado SOH annuo',
    dischargedEnergy: 'Energia scaricata',
    annualEfc: 'EFC annui',
    pvAnnual: 'PV annuo',
    sohEndYear: 'SOH fine anno',
    equivalentCycles: 'cicli equivalenti',
    yearUnit: 'anno',
    ternaSectionTitle: 'Servizio Terna / Modulazione straordinaria',
    ternaSectionSubtitle: 'Il valore netto viene incluso in EBITDA, ROI e payback quando il servizio è attivo.',
    precheckOk: 'Pre-check OK',
    toVerify: 'Da verificare',
    capacityPremium: 'Premio capacità',
    activationRevenue: 'Ricavo attivazioni',
    netInRoi: 'Netto nel ROI',
    reservedEnergy: 'Energia riservata',
    serviceEnergy: 'Energia test/interventi',
    sohModelTitle: 'Degrado economico basato su SOH',
    sohModelSubtitle: 'Il vecchio costo €/MWh è sostituito da una stima €/anno legata a EFC, DoD, C-rate e valore batteria.',
    degradationYear: 'Degrado €/anno',
    sohLossAnnual: 'Perdita SOH annua',
    estimatedYearsEol: 'Anni stimati a EOL',
    estimatedBatteryValue: 'Valore batteria stimato',
    sohTechnicalNote: 'Modello finanziario parametrico: aggiornare cicli EFC, SOH EOL e quota batteria con la garanzia/contratto Huawei effettivo.',
    huaweiSolutionTitle: 'Soluzione Huawei consigliata',
    huaweiSolutionSubtitle: 'Il motore sceglie la configurazione più vicina al target, tenendo conto di categoria, scostamento, numero unità e durata.',
    mainProposal: 'Proposta principale',
    alternative: 'Alternativa',
    capacity: 'Capacità',
    power: 'Potenza',
    duration: 'Durata',
    revenuesCostsMargin: 'Ricavi, costi e margine',
    socAndPrice: 'SOC e prezzo energia',
    cumulativeCashflow: 'Cash flow cumulato',
    priceCurve: 'Prezzi energia usati nella simulazione',
    boqTitle: 'BOQ preliminare',
    boqSubtitle: 'Da usare come base per proposta commerciale; validazione tecnica finale necessaria.',
    boqColumns: ['Voce', 'Specifica', 'Q.tà', 'Fornitore', 'Note'],
    revenues: 'Ricavi',
    costs: 'Costi',
    margin: 'Margine',
    price: 'Prezzo €/MWh',
    printSavePdf: 'Stampa / Salva PDF',
    warningMap: {
      serviceOff: 'Servizio Terna non abilitato nella simulazione.',
      powerBelow: 'Potenza contrattuale inferiore a 1 MW: il regolamento richiede almeno 1 MW per sito/risorsa.',
      powerAbove: 'Potenza contrattuale superiore alla potenza installata della soluzione Huawei selezionata.',
      unlimited: 'Prodotto senza limiti: per BESS puro verificare configurazione e qualificazione; il modello economico qui è semplificato.',
      energyInsufficient: 'Energia disponibile insufficiente per sostenere la durata indicata alla potenza contrattuale.',
      precheck: 'Check preliminare superato: resta necessaria qualifica/certificazione Terna e verifica UPDC.',
      premiumInput: 'Il premio è un input economico: impostare il valore effettivamente aggiudicato in asta quando disponibile.'
    }
  },
  en: {
    appName: 'BESS Arbitrage',
    heroEyebrow: 'Huawei FusionSolar • Smart ESS',
    heroTitle: 'Technical-commercial simulator with Huawei configurator',
    heroSubtitle: 'Customer inputs, updateable energy prices, economics, Terna service revenues, SOH degradation, final Huawei solution, preliminary BOQ and report exports.',
    brandLine: 'Utility & C&I ESS configurator',
    language: 'Language',
    refreshPrices: 'Refresh prices',
    save: 'Save',
    pdf: 'PDF',
    excel: 'Excel',
    json: 'JSON',
    priceSource: 'Price source',
    zone: 'Zone',
    priceDate: 'Price date',
    lastUpdate: 'Last update',
    calculatedSpread: 'Calculated spread',
    terna: 'Terna',
    inactive: 'inactive',
    notAvailable: 'n/a',
    years: 'years',
    auto: 'Auto',
    yes: 'Yes',
    no: 'No',
    inputSimulation: 'Simulation inputs',
    modes: { solo_bess: 'BESS only', bess_pv: 'BESS + PV', budget: 'Budget' },
    clientData: 'Customer data',
    client: 'Customer',
    clientPlaceholder: 'Customer company name',
    project: 'Project',
    projectPlaceholder: 'Project / site name',
    salesOwner: 'Sales owner',
    salesOwnerPlaceholder: 'Owner name',
    productCategory: 'Huawei product category',
    segments: { auto: 'Auto', utility: 'Utility: 5015 / 2507 only', ci: 'C&I: 241 / 215 / 161 / 107' },
    budgetTotal: 'Total customer investment (€)',
    budgetHint: 'Target capacity is estimated from budget and €/kWh cost.',
    bessRequired: 'Required BESS capacity (MWh)',
    estimatedCost: 'Estimated cost €/kWh',
    targetDuration: 'Target duration (h)',
    cyclesYear: 'Annual cycles',
    efficiency: 'Efficiency %',
    sohTitle: 'Battery degradation / SOH',
    sohStart: 'Initial SOH %',
    sohEol: 'End-of-life SOH %',
    efcEol: 'EFC cycles at EOL',
    efcHint: 'Commercial/warranty input to be updated with the Huawei contract.',
    batteryCapexShare: 'Battery share of CAPEX %',
    calendarAging: 'Calendar aging %/year',
    dod: 'Operating DoD %',
    temperatureStress: 'Temperature / site stress factor',
    ternaTitle: 'Terna service / Interruptibility',
    ternaEnable: 'Include Terna incentive in ROI',
    product: 'Product',
    areaTerna: 'Terna area',
    annualPremium: 'Annual premium €/MW',
    contractPower: 'Contracted power MW',
    contractMonths: 'Contract months',
    availability: 'Availability factor %',
    serviceCosts: 'Service costs €/year',
    activationOffer: 'Activation offer €/MW/event',
    expectedInterventions: 'Expected events/year',
    activationDuration: 'Event duration min',
    nonPaidTests: 'Non-remunerated tests/year',
    ternaProducts: { durata_limitata: 'Limited-duration BESS (max injection)', senza_limiti: 'No limits / disconnection' },
    ternaAreas: { continente: 'Mainland', sicilia: 'Sicily', sardegna: 'Sardinia' },
    pvTitle: 'PV plant data',
    pvSize: 'PV size (MWp)',
    pvYield: 'Specific production',
    pvShare: 'PV energy routed to BESS (%)',
    energyPrices: 'Energy prices',
    gmeZone: 'GME zone',
    autoRefresh: 'Auto-refresh every 15 minutes',
    scenario: 'Scenario',
    scenarios: { conservativo: 'Conservative', realistico: 'Realistic', aggressivo: 'Aggressive' },
    useHuaweiCapacity: 'Use actual selected Huawei solution capacity in calculations',
    savedSimulations: 'Saved simulations',
    noSaved: 'No local simulation saved.',
    load: 'Load',
    delete: 'Delete',
    investment: 'Investment',
    customerBudget: 'Customer budget',
    simulatedBess: 'Simulated BESS',
    target: 'Target',
    annualEbitda: 'Annual EBITDA',
    withTerna: 'With Terna + arbitrage',
    payback: 'Payback',
    finalResult: 'Final possible result',
    finalResultSubtitle: 'Immediate summary of the proposal to present to the customer.',
    recommendedSolution: 'Recommended solution',
    finalCapacity: 'Final capacity',
    finalPower: 'Final power',
    deviation: 'Deviation',
    arbitrageRevenue: 'Arbitrage revenue',
    ternaNet: 'Net Terna service',
    oandm: 'Annual O&M',
    sohDegradationAnnual: 'Annual SOH degradation',
    dischargedEnergy: 'Discharged energy',
    annualEfc: 'Annual EFC',
    pvAnnual: 'Annual PV',
    sohEndYear: 'Year-end SOH',
    equivalentCycles: 'equivalent cycles',
    yearUnit: 'year',
    ternaSectionTitle: 'Terna service / Extraordinary modulation',
    ternaSectionSubtitle: 'The net value is included in EBITDA, ROI and payback when the service is enabled.',
    precheckOk: 'Pre-check OK',
    toVerify: 'To verify',
    capacityPremium: 'Capacity premium',
    activationRevenue: 'Activation revenue',
    netInRoi: 'Net in ROI',
    reservedEnergy: 'Reserved energy',
    serviceEnergy: 'Test/event energy',
    sohModelTitle: 'SOH-based economic degradation',
    sohModelSubtitle: 'The old €/MWh cost is replaced by a yearly estimate linked to EFC, DoD, C-rate and battery value.',
    degradationYear: 'Degradation €/year',
    sohLossAnnual: 'Annual SOH loss',
    estimatedYearsEol: 'Estimated years to EOL',
    estimatedBatteryValue: 'Estimated battery value',
    sohTechnicalNote: 'Parametric financial model: update EFC cycles, EOL SOH and battery CAPEX share with the actual Huawei warranty/contract.',
    huaweiSolutionTitle: 'Recommended Huawei solution',
    huaweiSolutionSubtitle: 'The engine selects the closest configuration to the target, considering category, deviation, number of units and duration.',
    mainProposal: 'Main proposal',
    alternative: 'Alternative',
    capacity: 'Capacity',
    power: 'Power',
    duration: 'Duration',
    revenuesCostsMargin: 'Revenues, costs and margin',
    socAndPrice: 'SOC and energy price',
    cumulativeCashflow: 'Cumulative cash flow',
    priceCurve: 'Energy prices used in the simulation',
    boqTitle: 'Preliminary BOQ',
    boqSubtitle: 'Commercial proposal basis; final technical validation required.',
    boqColumns: ['Item', 'Specification', 'Qty', 'Supplier', 'Notes'],
    revenues: 'Revenues',
    costs: 'Costs',
    margin: 'Margin',
    price: 'Price €/MWh',
    printSavePdf: 'Print / Save PDF',
    warningMap: {
      serviceOff: 'Terna service is not enabled in this simulation.',
      powerBelow: 'Contracted power below 1 MW: the regulation requires at least 1 MW per site/resource.',
      powerAbove: 'Contracted power exceeds the installed power of the selected Huawei solution.',
      unlimited: 'No-limit product: for pure BESS, verify configuration and qualification; this economic model is simplified.',
      energyInsufficient: 'Available energy is not sufficient to sustain the selected duration at contracted power.',
      precheck: 'Preliminary check passed: Terna qualification/certification and UPDC verification remain necessary.',
      premiumInput: 'The premium is an economic input: set the actual auction-awarded value when available.'
    }
  },
  zh: {
    appName: 'BESS 套利模拟器',
    heroEyebrow: '华为 FusionSolar • 智能储能',
    heroTitle: '带华为方案配置器的技术商务模拟器',
    heroSubtitle: '支持客户输入、可更新电价、经济测算、Terna 服务收益、SOH 衰减、华为最终方案、初步 BOQ 以及报告导出。',
    brandLine: 'Utility 与 C&I 储能配置器',
    language: '语言',
    refreshPrices: '更新电价',
    save: '保存',
    pdf: 'PDF',
    excel: 'Excel',
    json: 'JSON',
    priceSource: '电价来源',
    zone: '区域',
    priceDate: '电价日期',
    lastUpdate: '最后更新',
    calculatedSpread: '计算价差',
    terna: 'Terna',
    inactive: '未启用',
    notAvailable: '无',
    years: '年',
    auto: '自动',
    yes: '是',
    no: '否',
    inputSimulation: '模拟输入',
    modes: { solo_bess: '仅 BESS', bess_pv: 'BESS + 光伏', budget: '预算' },
    clientData: '客户信息',
    client: '客户',
    clientPlaceholder: '客户公司名称',
    project: '项目',
    projectPlaceholder: '项目 / 站点名称',
    salesOwner: '销售负责人',
    salesOwnerPlaceholder: '负责人姓名',
    productCategory: '华为产品类别',
    segments: { auto: '自动', utility: 'Utility：仅 5015 / 2507', ci: 'C&I：241 / 215 / 161 / 107' },
    budgetTotal: '客户总投资 (€)',
    budgetHint: '目标容量根据预算和 €/kWh 成本估算。',
    bessRequired: '所需 BESS 容量 (MWh)',
    estimatedCost: '估算成本 €/kWh',
    targetDuration: '目标时长 (h)',
    cyclesYear: '年循环次数',
    efficiency: '效率 %',
    sohTitle: '电池衰减 / SOH',
    sohStart: '初始 SOH %',
    sohEol: '寿命终止 SOH %',
    efcEol: 'EOL 等效循环次数',
    efcHint: '商务/质保参数，需要按华为合同更新。',
    batteryCapexShare: '电池占 CAPEX 比例 %',
    calendarAging: '日历衰减 %/年',
    dod: '运行 DoD %',
    temperatureStress: '温度 / 站点应力系数',
    ternaTitle: 'Terna 服务 / 可中断性',
    ternaEnable: '将 Terna 激励计入 ROI',
    product: '产品',
    areaTerna: 'Terna 区域',
    annualPremium: '年度容量费 €/MW',
    contractPower: '合同功率 MW',
    contractMonths: '合同月数',
    availability: '可用率 %',
    serviceCosts: '服务成本 €/年',
    activationOffer: '响应报价 €/MW/次',
    expectedInterventions: '预计响应次数/年',
    activationDuration: '响应时长 min',
    nonPaidTests: '无偿测试次数/年',
    ternaProducts: { durata_limitata: 'BESS 限时产品（最大出力）', senza_limiti: '无限制 / 断开' },
    ternaAreas: { continente: '意大利大陆', sicilia: '西西里', sardegna: '撒丁岛' },
    pvTitle: '光伏电站数据',
    pvSize: '光伏规模 (MWp)',
    pvYield: '单位发电量',
    pvShare: '进入 BESS 的光伏电量 (%)',
    energyPrices: '电价',
    gmeZone: 'GME 区域',
    autoRefresh: '每 15 分钟自动更新',
    scenario: '场景',
    scenarios: { conservativo: '保守', realistico: '现实', aggressivo: '激进' },
    useHuaweiCapacity: '在计算中使用所选华为方案的实际容量',
    savedSimulations: '已保存模拟',
    noSaved: '本地没有保存的模拟。',
    load: '载入',
    delete: '删除',
    investment: '投资',
    customerBudget: '客户预算',
    simulatedBess: '模拟 BESS',
    target: '目标',
    annualEbitda: '年度 EBITDA',
    withTerna: 'Terna + 套利',
    payback: '回收期',
    finalResult: '最终可行结果',
    finalResultSubtitle: '可直接向客户展示的方案摘要。',
    recommendedSolution: '推荐方案',
    finalCapacity: '最终容量',
    finalPower: '最终功率',
    deviation: '偏差',
    arbitrageRevenue: '套利收益',
    ternaNet: 'Terna 净收益',
    oandm: '年度 O&M',
    sohDegradationAnnual: '年度 SOH 衰减成本',
    dischargedEnergy: '放电电量',
    annualEfc: '年度 EFC',
    pvAnnual: '年度光伏',
    sohEndYear: '年末 SOH',
    equivalentCycles: '等效循环',
    yearUnit: '年',
    ternaSectionTitle: 'Terna 服务 / 特殊调节',
    ternaSectionSubtitle: '服务启用时，净收益会计入 EBITDA、ROI 和回收期。',
    precheckOk: '预检查通过',
    toVerify: '需核验',
    capacityPremium: '容量收益',
    activationRevenue: '响应收益',
    netInRoi: '计入 ROI 的净值',
    reservedEnergy: '预留电量',
    serviceEnergy: '测试/响应电量',
    sohModelTitle: '基于 SOH 的经济衰减模型',
    sohModelSubtitle: '旧的 €/MWh 衰减成本替换为与 EFC、DoD、C-rate 和电池价值相关的年度估算。',
    degradationYear: '衰减 €/年',
    sohLossAnnual: '年度 SOH 损失',
    estimatedYearsEol: '预计到 EOL 年数',
    estimatedBatteryValue: '估算电池价值',
    sohTechnicalNote: '参数化财务模型：EFC、EOL SOH 和电池 CAPEX 比例需按实际华为质保/合同更新。',
    huaweiSolutionTitle: '推荐华为方案',
    huaweiSolutionSubtitle: '系统根据类别、偏差、设备数量和时长选择最接近目标的配置。',
    mainProposal: '主方案',
    alternative: '备选方案',
    capacity: '容量',
    power: '功率',
    duration: '时长',
    revenuesCostsMargin: '收益、成本与毛利',
    socAndPrice: 'SOC 与电价',
    cumulativeCashflow: '累计现金流',
    priceCurve: '本次模拟使用的电价',
    boqTitle: '初步 BOQ',
    boqSubtitle: '可作为商务方案基础；最终配置需技术验证。',
    boqColumns: ['项目', '规格', '数量', '供应商', '备注'],
    revenues: '收益',
    costs: '成本',
    margin: '毛利',
    price: '价格 €/MWh',
    printSavePdf: '打印 / 保存 PDF',
    warningMap: {
      serviceOff: '本次模拟未启用 Terna 服务。',
      powerBelow: '合同功率低于 1 MW：规则要求每个站点/资源至少 1 MW。',
      powerAbove: '合同功率高于所选华为方案的装机功率。',
      unlimited: '无限制产品：纯 BESS 需核验配置和资格；此经济模型为简化版本。',
      energyInsufficient: '可用电量不足以在合同功率下支撑所选时长。',
      precheck: '初步检查通过：仍需 Terna 资格/认证和 UPDC 核验。',
      premiumInput: '容量费为经济输入项：有拍卖结果时请填入实际中标值。'
    }
  }
};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function loadSavedSimulations() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_KEY) || 'it';
  } catch {
    return 'it';
  }
}

function safeNumber(value) {
  return Number.isFinite(Number(value)) ? Number(value) : 0;
}

function getFormatter(language) {
  const locale = LOCALE_BY_LANG[language] || 'it-IT';
  return {
    locale,
    money(value, digits = 0) {
      return new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: digits }).format(safeNumber(value));
    },
    number(value, digits = 2) {
      return new Intl.NumberFormat(locale, { maximumFractionDigits: digits }).format(safeNumber(value));
    },
    date(value) {
      try {
        return new Date(value).toLocaleString(locale);
      } catch {
        return '';
      }
    }
  };
}

function translateTernaMessage(message, labels) {
  if (!message) return '';
  const text = String(message);
  const map = labels.warningMap;
  if (text.includes('non abilitato')) return map.serviceOff;
  if (text.includes('inferiore a 1 MW')) return map.powerBelow;
  if (text.includes('superiore alla potenza installata')) return map.powerAbove;
  if (text.includes('Prodotto senza limiti')) return map.unlimited;
  if (text.includes('Energia disponibile insufficiente')) return map.energyInsufficient;
  if (text.includes('Check preliminare')) return map.precheck;
  if (text.includes('premio')) return map.premiumInput;
  return text;
}

function Field({ label, children, hint }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint ? <small>{hint}</small> : null}
    </label>
  );
}

function HuaweiLogo({ compact = false }) {
  return (
    <div className={compact ? 'huawei-logo compact' : 'huawei-logo'} aria-label="Huawei FusionSolar">
      <img className="huawei-mark" src="/logos/huawei-logo.png" alt="Huawei" />
      {!compact ? (
        <div className="fusion-brand">
          <img className="fusionsolar-mark" src="/logos/fusionsolar-logo.png" alt="FusionSolar" />
          <span>Smart String ESS</span>
        </div>
      ) : null}
    </div>
  );
}

function LanguageSelector({ language, setLanguage, labels }) {
  function changeLanguage(value) {
    setLanguage(value);
    try { localStorage.setItem(LANGUAGE_KEY, value); } catch { /* noop */ }
  }
  return (
    <div className="language-selector" title={labels.language}>
      <Globe2 size={16} />
      <select value={language} onChange={(event) => changeLanguage(event.target.value)} aria-label={labels.language}>
        {LANGUAGE_OPTIONS.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
      </select>
    </div>
  );
}

function MetricCard({ icon: Icon, label, value, sub }) {
  return (
    <div className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <Icon size={19} />
      </div>
      <strong>{value}</strong>
      {sub ? <small>{sub}</small> : null}
    </div>
  );
}

function SolutionCard({ title, solution, highlighted = false, labels, number }) {
  if (!solution) return null;
  return (
    <div className={highlighted ? 'solution-card highlighted' : 'solution-card'}>
      <div className="solution-head">
        <div>
          <small>{title}</small>
          <h3>{solution.label}</h3>
        </div>
        <span className="badge">{solution.segment}</span>
      </div>
      <div className="solution-grid">
        <div><span>{labels.capacity}</span><strong>{number(solution.capacityMwh, 3)} MWh</strong></div>
        <div><span>{labels.power}</span><strong>{number(solution.powerMw, 3)} MW</strong></div>
        <div><span>{labels.duration}</span><strong>{number(solution.durationHours, 2)} h</strong></div>
        <div><span>{labels.deviation}</span><strong>{solution.deltaPct > 0 ? '+' : ''}{number(solution.deltaPct, 1)}%</strong></div>
      </div>
      <p>{solution.note}</p>
    </div>
  );
}

function BoqTable({ lines, labels }) {
  if (!lines?.length) return null;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {labels.boqColumns.map((column) => <th key={column}>{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {lines.map((line, index) => (
            <tr key={`${line.item}-${index}`}>
              <td>{line.item}</td>
              <td>{line.specification}</td>
              <td>{line.quantity}</td>
              <td>{line.supplier}</td>
              <td>{line.remark}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DetailGrid({ items }) {
  return (
    <div className="detail-grid">
      {items.map((item) => (
        <div key={item.label}>
          <span>{item.label}</span>
          <strong>{item.value}</strong>
          {item.sub ? <small>{item.sub}</small> : null}
        </div>
      ))}
    </div>
  );
}

function WarningList({ warnings, notes, labels }) {
  const hasWarnings = warnings?.length > 0;
  return (
    <div className={hasWarnings ? 'warning-list' : 'note-list'}>
      {hasWarnings ? warnings.map((warning) => <div className="warning" key={warning}>{translateTernaMessage(warning, labels)}</div>) : null}
      {notes?.map((note) => <div className="note-chip" key={note}>{translateTernaMessage(note, labels)}</div>)}
    </div>
  );
}

function SavedSimulations({ items, onLoad, onDelete, labels, locale }) {
  if (!items.length) {
    return <p className="empty-state">{labels.noSaved}</p>;
  }
  return (
    <div className="saved-list">
      {items.slice(0, 6).map((item) => (
        <div className="saved-item" key={item.id}>
          <div>
            <strong>{item.title}</strong>
            <small>{new Date(item.savedAt).toLocaleString(locale)}</small>
          </div>
          <div className="saved-actions">
            <button className="mini" onClick={() => onLoad(item)}>{labels.load}</button>
            <button className="mini danger" onClick={() => onDelete(item.id)} title={labels.delete}><Trash2 size={14} /></button>
          </div>
        </div>
      ))}
    </div>
  );
}

function getApiBaseUrl() {
  try {
    const fromStorage = window.localStorage?.getItem('BESS_API_BASE_URL');
    const fromConfig = window.BESS_CONFIG?.API_BASE_URL;
    return String(fromStorage || fromConfig || '').replace(/\/$/, '');
  } catch {
    return '';
  }
}

async function fetchPrices({ zone, date }) {
  try {
    const params = new URLSearchParams({ market: 'IT', zone: zone || 'PUN' });
    if (date) params.set('date', date.replace(/-/g, ''));
    const apiBaseUrl = getApiBaseUrl();
    const endpoint = `${apiBaseUrl}/api/energy-prices?${params.toString()}`;
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error('Backend non disponibile');
    const payload = await response.json();
    return {
      prices: payload.prices?.length ? payload.prices : generateDemoPrices(),
      source: payload.source || 'backend',
      updatedAt: payload.updatedAt || new Date().toISOString(),
      cached: Boolean(payload.cached)
    };
  } catch (error) {
    return {
      prices: generateDemoPrices(),
      source: `demo fallback (${error.message})`,
      updatedAt: new Date().toISOString(),
      cached: false
    };
  }
}

export default function App() {
  const [language, setLanguage] = useState(loadLanguage);
  const labels = I18N[language] || I18N.it;
  const { locale, money, number, date } = useMemo(() => getFormatter(language), [language]);

  const [mode, setMode] = useState('solo_bess');
  const [segment, setSegment] = useState('auto');
  const [scenario, setScenario] = useState('realistico');
  const [requestedCapacityMwh, setRequestedCapacityMwh] = useState(3.5);
  const [budget, setBudget] = useState(750000);
  const [costPerKwh, setCostPerKwh] = useState(520);
  const [cycles, setCycles] = useState(280);
  const [efficiency, setEfficiency] = useState(88);
  const [durationHours, setDurationHours] = useState(2);
  const [sohStartPct, setSohStartPct] = useState(100);
  const [sohEolPct, setSohEolPct] = useState(70);
  const [sohWarrantyCycles, setSohWarrantyCycles] = useState(6000);
  const [batteryCapexSharePct, setBatteryCapexSharePct] = useState(65);
  const [calendarLossPctYear, setCalendarLossPctYear] = useState(0.6);
  const [dodPct, setDodPct] = useState(90);
  const [temperatureFactor, setTemperatureFactor] = useState(1.0);
  const [interruptibilityEnabled, setInterruptibilityEnabled] = useState(false);
  const [ternaArea, setTernaArea] = useState('continente');
  const [ternaProduct, setTernaProduct] = useState('durata_limitata');
  const [ternaContractPowerMw, setTernaContractPowerMw] = useState(1);
  const [ternaAnnualPremium, setTernaAnnualPremium] = useState(TERNA_AREA_PREMIUMS.continente);
  const [ternaMonths, setTernaMonths] = useState(12);
  const [ternaAvailabilityPct, setTernaAvailabilityPct] = useState(100);
  const [ternaOfferEurMwIntervention, setTernaOfferEurMwIntervention] = useState(0);
  const [ternaExpectedInterventions, setTernaExpectedInterventions] = useState(0);
  const [ternaActivationMinutes, setTernaActivationMinutes] = useState(30);
  const [ternaAnnualCosts, setTernaAnnualCosts] = useState(8000);
  const [ternaTestsYear, setTernaTestsYear] = useState(2);
  const [pvPowerMwp, setPvPowerMwp] = useState(1.0);
  const [pvYieldMwhPerMwp, setPvYieldMwhPerMwp] = useState(1450);
  const [pvToBessPct, setPvToBessPct] = useState(65);
  const [useActualHuaweiCapacity, setUseActualHuaweiCapacity] = useState(true);
  const [clientName, setClientName] = useState('');
  const [projectName, setProjectName] = useState('');
  const [salesOwner, setSalesOwner] = useState('');
  const [priceZone, setPriceZone] = useState('PUN');
  const [priceDate, setPriceDate] = useState(todayIso());
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [prices, setPrices] = useState(generateDemoPrices());
  const [priceSource, setPriceSource] = useState('demo');
  const [lastUpdate, setLastUpdate] = useState(new Date().toISOString());
  const [loadingPrices, setLoadingPrices] = useState(false);
  const [savedSimulations, setSavedSimulations] = useState(loadSavedSimulations);

  async function refreshPrices(force = false) {
    setLoadingPrices(true);
    const payload = await fetchPrices({ zone: priceZone, date: priceDate });
    setPrices(payload.prices);
    setPriceSource(`${payload.source}${payload.cached && !force ? ' cache' : ''}`);
    setLastUpdate(payload.updatedAt);
    setLoadingPrices(false);
  }

  useEffect(() => {
    refreshPrices();
    if (!autoRefresh) return undefined;
    const interval = setInterval(refreshPrices, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, [priceZone, priceDate, autoRefresh]);

  const targetCapacityMwh = useMemo(() => {
    if (mode === 'budget') return Math.max(0.001, Number(budget || 0) / Number(costPerKwh || 1) / 1000);
    return Math.max(0.001, Number(requestedCapacityMwh || 0));
  }, [mode, budget, costPerKwh, requestedCapacityMwh]);

  const recommendations = useMemo(() => getHuaweiRecommendations(targetCapacityMwh, segment, { targetDurationHours: durationHours }), [targetCapacityMwh, segment, durationHours]);
  const selectedSolution = recommendations.best;
  const simulationCapacityMwh = useActualHuaweiCapacity && selectedSolution ? selectedSolution.capacityMwh : targetCapacityMwh;
  const capex = mode === 'budget' ? Number(budget || 0) : simulationCapacityMwh * 1000 * Number(costPerKwh || 0);

  const economics = useMemo(() => simulateEconomics({
    capacityMwh: simulationCapacityMwh,
    capex,
    cycles,
    efficiencyPct: efficiency,
    scenarioKey: scenario,
    priceRows: prices,
    pvPowerMwp: mode === 'bess_pv' ? pvPowerMwp : 0,
    pvYieldMwhPerMwp,
    pvToBessPct: mode === 'bess_pv' ? pvToBessPct : 0,
    durationHours,
    solutionPowerMw: selectedSolution?.powerMw || 0,
    solutionMaxCRate: selectedSolution?.maxCRate || 0.5,
    sohModel: {
      startPct: sohStartPct,
      eolPct: sohEolPct,
      warrantyCycles: sohWarrantyCycles,
      batteryCapexSharePct,
      calendarLossPctYear,
      dodPct,
      temperatureFactor
    },
    interruptibility: {
      enabled: interruptibilityEnabled,
      product: ternaProduct,
      area: ternaArea,
      contractPowerMw: ternaContractPowerMw,
      annualPremiumEurMw: ternaAnnualPremium,
      months: ternaMonths,
      availabilityFactorPct: ternaAvailabilityPct,
      offerEurMwIntervention: ternaOfferEurMwIntervention,
      expectedInterventionsYear: ternaExpectedInterventions,
      activationDurationMinutes: ternaActivationMinutes,
      annualServiceCosts: ternaAnnualCosts,
      nonRemuneratedTestsYear: ternaTestsYear
    }
  }), [simulationCapacityMwh, capex, cycles, efficiency, scenario, prices, pvPowerMwp, pvYieldMwhPerMwp, pvToBessPct, mode, durationHours, selectedSolution, sohStartPct, sohEolPct, sohWarrantyCycles, batteryCapexSharePct, calendarLossPctYear, dodPct, temperatureFactor, interruptibilityEnabled, ternaProduct, ternaArea, ternaContractPowerMw, ternaAnnualPremium, ternaMonths, ternaAvailabilityPct, ternaOfferEurMwIntervention, ternaExpectedInterventions, ternaActivationMinutes, ternaAnnualCosts, ternaTestsYear]);

  const exportPayload = useMemo(() => ({
    generatedAt: new Date().toISOString(),
    language,
    client: { clientName, projectName, salesOwner },
    input: {
      mode,
      segment,
      scenario,
      targetCapacityMwh,
      simulationCapacityMwh,
      capex,
      budget,
      costPerKwh,
      cycles,
      efficiency,
      soh: { sohStartPct, sohEolPct, sohWarrantyCycles, batteryCapexSharePct, calendarLossPctYear, dodPct, temperatureFactor },
      interruptibility: { interruptibilityEnabled, ternaArea, ternaProduct, ternaContractPowerMw, ternaAnnualPremium, ternaMonths, ternaAvailabilityPct, ternaOfferEurMwIntervention, ternaExpectedInterventions, ternaActivationMinutes, ternaAnnualCosts, ternaTestsYear },
      durationHours,
      pvPowerMwp: mode === 'bess_pv' ? pvPowerMwp : 0,
      pvYieldMwhPerMwp,
      pvToBessPct: mode === 'bess_pv' ? pvToBessPct : 0,
      useActualHuaweiCapacity
    },
    selectedSolution,
    alternatives: recommendations.alternatives,
    economics,
    priceSource,
    priceZone,
    priceDate,
    lastUpdate,
    prices
  }), [language, clientName, projectName, salesOwner, mode, segment, scenario, targetCapacityMwh, simulationCapacityMwh, capex, budget, costPerKwh, cycles, efficiency, durationHours, pvPowerMwp, pvYieldMwhPerMwp, pvToBessPct, useActualHuaweiCapacity, sohStartPct, sohEolPct, sohWarrantyCycles, batteryCapexSharePct, calendarLossPctYear, dodPct, temperatureFactor, interruptibilityEnabled, ternaArea, ternaProduct, ternaContractPowerMw, ternaAnnualPremium, ternaMonths, ternaAvailabilityPct, ternaOfferEurMwIntervention, ternaExpectedInterventions, ternaActivationMinutes, ternaAnnualCosts, ternaTestsYear, selectedSolution, recommendations.alternatives, economics, priceSource, priceZone, priceDate, lastUpdate, prices]);

  const metrics = [
    { icon: Euro, label: labels.investment, value: money(capex), sub: mode === 'budget' ? labels.customerBudget : `${number(costPerKwh, 0)} €/kWh` },
    { icon: BatteryCharging, label: labels.simulatedBess, value: `${number(simulationCapacityMwh, 3)} MWh`, sub: `${labels.target}: ${number(targetCapacityMwh, 3)} MWh` },
    { icon: TrendingUp, label: labels.annualEbitda, value: money(economics.ebitda), sub: interruptibilityEnabled ? labels.withTerna : `Spread: ${number(economics.effectiveSpread, 1)} €/MWh` },
    { icon: Clock, label: labels.payback, value: economics.payback ? `${number(economics.payback, 1)} ${labels.years}` : labels.notAvailable, sub: `ROI: ${number(economics.roi * 100, 1)}%` }
  ];

  const detailItems = [
    { label: labels.arbitrageRevenue, value: money(economics.energyArbitrageRevenue) },
    { label: labels.ternaNet, value: interruptibilityEnabled ? money(economics.interruptibility.netRevenue) : labels.inactive },
    { label: labels.oandm, value: money(economics.om) },
    { label: labels.sohDegradationAnnual, value: money(economics.degradation), sub: `${number(economics.soh.totalSohLossPctYear, 2)}% SOH/${labels.yearUnit}` },
    { label: labels.dischargedEnergy, value: `${number(economics.dischargedMwh, 1)} MWh/${labels.yearUnit}` },
    { label: labels.annualEfc, value: `${number(economics.soh.annualEfc, 1)} ${labels.equivalentCycles}` },
    { label: labels.pvAnnual, value: mode === 'bess_pv' ? `${number(economics.pvAnnualMwh, 1)} MWh` : labels.notAvailable },
    { label: labels.sohEndYear, value: `${number(economics.soh.sohEndYear, 1)}%` }
  ];

  function handleTernaAreaChange(area) {
    setTernaArea(area);
    setTernaAnnualPremium(TERNA_AREA_PREMIUMS[area] || TERNA_AREA_PREMIUMS.continente);
  }

  function saveSimulation() {
    const title = projectName || clientName || `${selectedSolution?.label || labels.inputSimulation} - ${number(simulationCapacityMwh, 2)} MWh`;
    const item = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      title,
      savedAt: new Date().toISOString(),
      snapshot: exportPayload
    };
    const next = [item, ...savedSimulations].slice(0, 20);
    setSavedSimulations(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function loadSimulation(item) {
    const input = item.snapshot?.input || {};
    const client = item.snapshot?.client || {};
    setClientName(client.clientName || '');
    setProjectName(client.projectName || '');
    setSalesOwner(client.salesOwner || '');
    setMode(input.mode || 'solo_bess');
    setSegment(input.segment || 'auto');
    setScenario(input.scenario || 'realistico');
    setRequestedCapacityMwh(Number(input.targetCapacityMwh || 3.5));
    setBudget(Number(input.budget || 750000));
    setCostPerKwh(Number(input.costPerKwh || 520));
    setCycles(Number(input.cycles || 280));
    setEfficiency(Number(input.efficiency || 88));
    const sohInput = input.soh || {};
    setSohStartPct(Number(sohInput.sohStartPct || 100));
    setSohEolPct(Number(sohInput.sohEolPct || 70));
    setSohWarrantyCycles(Number(sohInput.sohWarrantyCycles || 6000));
    setBatteryCapexSharePct(Number(sohInput.batteryCapexSharePct || 65));
    setCalendarLossPctYear(Number(sohInput.calendarLossPctYear || 0.6));
    setDodPct(Number(sohInput.dodPct || 90));
    setTemperatureFactor(Number(sohInput.temperatureFactor || 1));
    const ternaInput = input.interruptibility || {};
    setInterruptibilityEnabled(Boolean(ternaInput.interruptibilityEnabled));
    setTernaArea(ternaInput.ternaArea || 'continente');
    setTernaProduct(ternaInput.ternaProduct || 'durata_limitata');
    setTernaContractPowerMw(Number(ternaInput.ternaContractPowerMw || 1));
    setTernaAnnualPremium(Number(ternaInput.ternaAnnualPremium || TERNA_AREA_PREMIUMS[ternaInput.ternaArea || 'continente']));
    setTernaMonths(Number(ternaInput.ternaMonths || 12));
    setTernaAvailabilityPct(Number(ternaInput.ternaAvailabilityPct || 100));
    setTernaOfferEurMwIntervention(Number(ternaInput.ternaOfferEurMwIntervention || 0));
    setTernaExpectedInterventions(Number(ternaInput.ternaExpectedInterventions || 0));
    setTernaActivationMinutes(Number(ternaInput.ternaActivationMinutes || 30));
    setTernaAnnualCosts(Number(ternaInput.ternaAnnualCosts || 8000));
    setTernaTestsYear(Number(ternaInput.ternaTestsYear || 2));
    setDurationHours(Number(input.durationHours || 2));
    setPvPowerMwp(Number(input.pvPowerMwp || 1));
    setPvYieldMwhPerMwp(Number(input.pvYieldMwhPerMwp || 1450));
    setPvToBessPct(Number(input.pvToBessPct || 65));
    setUseActualHuaweiCapacity(input.useActualHuaweiCapacity !== false);
    setPriceZone(item.snapshot?.priceZone || 'PUN');
    setPriceDate(item.snapshot?.priceDate || todayIso());
    if (item.snapshot?.language && I18N[item.snapshot.language]) {
      setLanguage(item.snapshot.language);
    }
  }

  function deleteSimulation(id) {
    const next = savedSimulations.filter((item) => item.id !== id);
    setSavedSimulations(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-bg-orb one" />
        <div className="hero-bg-orb two" />
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={16} /> {labels.heroEyebrow}</div>
          <h1>{labels.heroTitle}</h1>
          <p>{labels.heroSubtitle}</p>
          <div className="hero-badges">
            <span><ShieldCheck size={15} /> SOH model</span>
            <span><Zap size={15} /> Terna ROI</span>
            <span><BatteryCharging size={15} /> Huawei BOQ</span>
          </div>
        </div>
        <div className="brand-panel">
          <HuaweiLogo />
          <div className="brand-copy">{labels.brandLine}</div>
          <LanguageSelector language={language} setLanguage={setLanguage} labels={labels} />
          <div className="hero-actions">
            <button className="secondary" onClick={() => refreshPrices(true)} disabled={loadingPrices}>
              <RefreshCw size={16} className={loadingPrices ? 'spin' : ''} /> {labels.refreshPrices}
            </button>
            <button onClick={saveSimulation}><Save size={16} /> {labels.save}</button>
            <button onClick={() => openPrintablePdfReport(exportPayload)}><FileText size={16} /> {labels.pdf}</button>
            <button onClick={() => exportExcelXml(exportPayload)}><Table size={16} /> {labels.excel}</button>
            <button onClick={() => downloadJson(exportPayload)}><Download size={16} /> {labels.json}</button>
          </div>
        </div>
      </section>

      <section className="status-bar">
        <span>{labels.priceSource}: <strong>{priceSource}</strong></span>
        <span>{labels.zone}: <strong>{priceZone}</strong></span>
        <span>{labels.priceDate}: <strong>{priceDate}</strong></span>
        <span>{labels.lastUpdate}: <strong>{date(lastUpdate)}</strong></span>
        <span>{labels.calculatedSpread}: <strong>{number(economics.spreadData.spread, 1)} €/MWh</strong></span>
        <span>{labels.terna}: <strong>{interruptibilityEnabled ? money(economics.interruptibility.netRevenue) : labels.inactive}</strong></span>
      </section>

      <section className="layout">
        <aside className="panel inputs-panel">
          <div className="panel-heading">
            <HuaweiLogo compact />
            <h2>{labels.inputSimulation}</h2>
          </div>
          <div className="segmented three">
            <button className={mode === 'solo_bess' ? 'active' : ''} onClick={() => setMode('solo_bess')}>{labels.modes.solo_bess}</button>
            <button className={mode === 'bess_pv' ? 'active' : ''} onClick={() => setMode('bess_pv')}>{labels.modes.bess_pv}</button>
            <button className={mode === 'budget' ? 'active' : ''} onClick={() => setMode('budget')}>{labels.modes.budget}</button>
          </div>

          <div className="input-group">
            <h3>{labels.clientData}</h3>
            <Field label={labels.client}>
              <input type="text" value={clientName} onChange={(event) => setClientName(event.target.value)} placeholder={labels.clientPlaceholder} />
            </Field>
            <Field label={labels.project}>
              <input type="text" value={projectName} onChange={(event) => setProjectName(event.target.value)} placeholder={labels.projectPlaceholder} />
            </Field>
            <Field label={labels.salesOwner}>
              <input type="text" value={salesOwner} onChange={(event) => setSalesOwner(event.target.value)} placeholder={labels.salesOwnerPlaceholder} />
            </Field>
          </div>

          <Field label={labels.productCategory}>
            <select value={segment} onChange={(event) => setSegment(event.target.value)}>
              <option value="auto">{labels.segments.auto}</option>
              <option value="utility">{labels.segments.utility}</option>
              <option value="ci">{labels.segments.ci}</option>
            </select>
          </Field>

          {mode === 'budget' ? (
            <Field label={labels.budgetTotal} hint={labels.budgetHint}>
              <input type="number" value={budget} onChange={(event) => setBudget(Number(event.target.value))} />
            </Field>
          ) : (
            <Field label={labels.bessRequired}>
              <input type="number" step="0.1" value={requestedCapacityMwh} onChange={(event) => setRequestedCapacityMwh(Number(event.target.value))} />
            </Field>
          )}

          <div className="two-cols">
            <Field label={labels.estimatedCost}>
              <input type="number" value={costPerKwh} onChange={(event) => setCostPerKwh(Number(event.target.value))} />
            </Field>
            <Field label={labels.targetDuration}>
              <input type="number" step="0.5" value={durationHours} onChange={(event) => setDurationHours(Number(event.target.value))} />
            </Field>
          </div>

          <div className="two-cols">
            <Field label={labels.cyclesYear}>
              <input type="number" value={cycles} onChange={(event) => setCycles(Number(event.target.value))} />
            </Field>
            <Field label={labels.efficiency}>
              <input type="number" value={efficiency} onChange={(event) => setEfficiency(Number(event.target.value))} />
            </Field>
          </div>

          <div className="input-group soh-box">
            <h3>{labels.sohTitle}</h3>
            <div className="two-cols">
              <Field label={labels.sohStart}>
                <input type="number" value={sohStartPct} onChange={(event) => setSohStartPct(Number(event.target.value))} />
              </Field>
              <Field label={labels.sohEol}>
                <input type="number" value={sohEolPct} onChange={(event) => setSohEolPct(Number(event.target.value))} />
              </Field>
            </div>
            <div className="two-cols">
              <Field label={labels.efcEol} hint={labels.efcHint}>
                <input type="number" value={sohWarrantyCycles} onChange={(event) => setSohWarrantyCycles(Number(event.target.value))} />
              </Field>
              <Field label={labels.batteryCapexShare}>
                <input type="number" value={batteryCapexSharePct} onChange={(event) => setBatteryCapexSharePct(Number(event.target.value))} />
              </Field>
            </div>
            <div className="two-cols">
              <Field label={labels.calendarAging}>
                <input type="number" step="0.1" value={calendarLossPctYear} onChange={(event) => setCalendarLossPctYear(Number(event.target.value))} />
              </Field>
              <Field label={labels.dod}>
                <input type="number" value={dodPct} onChange={(event) => setDodPct(Number(event.target.value))} />
              </Field>
            </div>
            <Field label={labels.temperatureStress}>
              <input type="number" step="0.05" value={temperatureFactor} onChange={(event) => setTemperatureFactor(Number(event.target.value))} />
            </Field>
          </div>

          <div className="input-group service-box">
            <h3>{labels.ternaTitle}</h3>
            <label className="checkbox-row compact">
              <input type="checkbox" checked={interruptibilityEnabled} onChange={(event) => setInterruptibilityEnabled(event.target.checked)} />
              <span>{labels.ternaEnable}</span>
            </label>
            <Field label={labels.product}>
              <select value={ternaProduct} onChange={(event) => setTernaProduct(event.target.value)}>
                {Object.entries(labels.ternaProducts).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </Field>
            <div className="two-cols">
              <Field label={labels.areaTerna}>
                <select value={ternaArea} onChange={(event) => handleTernaAreaChange(event.target.value)}>
                  {Object.entries(labels.ternaAreas).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                </select>
              </Field>
              <Field label={labels.annualPremium}>
                <input type="number" value={ternaAnnualPremium} onChange={(event) => setTernaAnnualPremium(Number(event.target.value))} />
              </Field>
            </div>
            <div className="two-cols">
              <Field label={labels.contractPower}>
                <input type="number" step="0.1" value={ternaContractPowerMw} onChange={(event) => setTernaContractPowerMw(Number(event.target.value))} />
              </Field>
              <Field label={labels.contractMonths}>
                <input type="number" min="1" max="12" value={ternaMonths} onChange={(event) => setTernaMonths(Number(event.target.value))} />
              </Field>
            </div>
            <div className="two-cols">
              <Field label={labels.availability}>
                <input type="number" value={ternaAvailabilityPct} onChange={(event) => setTernaAvailabilityPct(Number(event.target.value))} />
              </Field>
              <Field label={labels.serviceCosts}>
                <input type="number" value={ternaAnnualCosts} onChange={(event) => setTernaAnnualCosts(Number(event.target.value))} />
              </Field>
            </div>
            <div className="two-cols">
              <Field label={labels.activationOffer}>
                <input type="number" value={ternaOfferEurMwIntervention} onChange={(event) => setTernaOfferEurMwIntervention(Number(event.target.value))} />
              </Field>
              <Field label={labels.expectedInterventions}>
                <input type="number" value={ternaExpectedInterventions} onChange={(event) => setTernaExpectedInterventions(Number(event.target.value))} />
              </Field>
            </div>
            <div className="two-cols">
              <Field label={labels.activationDuration}>
                <input type="number" value={ternaActivationMinutes} onChange={(event) => setTernaActivationMinutes(Number(event.target.value))} />
              </Field>
              <Field label={labels.nonPaidTests}>
                <input type="number" value={ternaTestsYear} onChange={(event) => setTernaTestsYear(Number(event.target.value))} />
              </Field>
            </div>
          </div>

          {mode === 'bess_pv' ? (
            <div className="pv-box">
              <h3>{labels.pvTitle}</h3>
              <div className="two-cols">
                <Field label={labels.pvSize}>
                  <input type="number" step="0.1" value={pvPowerMwp} onChange={(event) => setPvPowerMwp(Number(event.target.value))} />
                </Field>
                <Field label={labels.pvYield}>
                  <input type="number" value={pvYieldMwhPerMwp} onChange={(event) => setPvYieldMwhPerMwp(Number(event.target.value))} />
                </Field>
              </div>
              <Field label={labels.pvShare}>
                <input type="number" value={pvToBessPct} onChange={(event) => setPvToBessPct(Number(event.target.value))} />
              </Field>
            </div>
          ) : null}

          <div className="input-group price-box">
            <h3>{labels.energyPrices}</h3>
            <div className="two-cols">
              <Field label={labels.gmeZone}>
                <select value={priceZone} onChange={(event) => setPriceZone(event.target.value)}>
                  {PRICE_ZONES.map((zone) => <option value={zone} key={zone}>{zone}</option>)}
                </select>
              </Field>
              <Field label={labels.priceDate}>
                <input type="date" value={priceDate} onChange={(event) => setPriceDate(event.target.value)} />
              </Field>
            </div>
            <label className="checkbox-row compact">
              <input type="checkbox" checked={autoRefresh} onChange={(event) => setAutoRefresh(event.target.checked)} />
              <span>{labels.autoRefresh}</span>
            </label>
          </div>

          <Field label={labels.scenario}>
            <div className="segmented three">
              {Object.entries(SCENARIOS).map(([key]) => (
                <button key={key} className={scenario === key ? 'active' : ''} onClick={() => setScenario(key)}>{labels.scenarios[key]}</button>
              ))}
            </div>
          </Field>

          <label className="checkbox-row">
            <input type="checkbox" checked={useActualHuaweiCapacity} onChange={(event) => setUseActualHuaweiCapacity(event.target.checked)} />
            <span>{labels.useHuaweiCapacity}</span>
          </label>

          <div className="input-group saved-box">
            <h3>{labels.savedSimulations}</h3>
            <SavedSimulations items={savedSimulations} onLoad={loadSimulation} onDelete={deleteSimulation} labels={labels} locale={locale} />
          </div>
        </aside>

        <section className="main-panel">
          <div className="metrics-grid">
            {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
          </div>

          <div className="panel solution-section result-final">
            <div className="section-title">
              <div>
                <h2>{labels.finalResult}</h2>
                <p>{labels.finalResultSubtitle}</p>
              </div>
              <span className="badge large">{recommendations.selectedSegment}</span>
            </div>
            <div className="final-summary">
              <div>
                <span>{labels.recommendedSolution}</span>
                <strong>{selectedSolution?.label}</strong>
              </div>
              <div>
                <span>{labels.finalCapacity}</span>
                <strong>{number(selectedSolution?.capacityMwh, 3)} MWh</strong>
              </div>
              <div>
                <span>{labels.finalPower}</span>
                <strong>{number(selectedSolution?.powerMw, 3)} MW</strong>
              </div>
              <div>
                <span>{labels.deviation}</span>
                <strong>{selectedSolution?.deltaPct > 0 ? '+' : ''}{number(selectedSolution?.deltaPct, 1)}%</strong>
              </div>
            </div>
            <DetailGrid items={detailItems} />
          </div>

          <div className="panel service-section">
            <div className="section-title">
              <div>
                <h2>{labels.ternaSectionTitle}</h2>
                <p>{labels.ternaSectionSubtitle}</p>
              </div>
              <span className={economics.interruptibility.eligible ? 'badge large' : 'badge large warn'}>{interruptibilityEnabled ? (economics.interruptibility.eligible ? labels.precheckOk : labels.toVerify) : labels.inactive}</span>
            </div>
            <DetailGrid items={[
              { label: labels.capacityPremium, value: money(economics.interruptibility.capacityRevenue) },
              { label: labels.activationRevenue, value: money(economics.interruptibility.activationRevenue) },
              { label: labels.serviceCosts, value: money(economics.interruptibility.annualServiceCosts) },
              { label: labels.netInRoi, value: money(economics.interruptibility.netRevenue) },
              { label: labels.reservedEnergy, value: `${number(economics.interruptibility.requiredEnergyMwh, 2)} MWh/event` },
              { label: labels.serviceEnergy, value: `${number(economics.interruptibility.serviceEnergyMwh, 2)} MWh/${labels.yearUnit}` }
            ]} />
            <WarningList warnings={economics.interruptibility.warnings} notes={economics.interruptibility.notes} labels={labels} />
          </div>

          <div className="panel service-section soh-result-section">
            <div className="section-title">
              <div>
                <h2>{labels.sohModelTitle}</h2>
                <p>{labels.sohModelSubtitle}</p>
              </div>
            </div>
            <DetailGrid items={[
              { label: labels.degradationYear, value: money(economics.soh.degradationEurYear) },
              { label: labels.sohLossAnnual, value: `${number(economics.soh.totalSohLossPctYear, 2)}%` },
              { label: labels.sohEndYear, value: `${number(economics.soh.sohEndYear, 1)}%` },
              { label: labels.estimatedYearsEol, value: economics.soh.estimatedYearsToEol ? `${number(economics.soh.estimatedYearsToEol, 1)} ${labels.years}` : labels.notAvailable },
              { label: labels.annualEfc, value: number(economics.soh.annualEfc, 1) },
              { label: labels.estimatedBatteryValue, value: money(economics.soh.batteryReplacementValue) }
            ]} />
            <p className="technical-note">{labels.sohTechnicalNote}</p>
          </div>

          <div className="panel solution-section">
            <div className="section-title">
              <div>
                <h2>{labels.huaweiSolutionTitle}</h2>
                <p>{labels.huaweiSolutionSubtitle}</p>
              </div>
              <HuaweiLogo compact />
            </div>
            <SolutionCard title={labels.mainProposal} solution={selectedSolution} highlighted labels={labels} number={number} />
            <div className="alternatives-grid">
              {recommendations.alternatives?.filter((item) => item.label !== selectedSolution?.label).slice(0, 4).map((solution) => (
                <SolutionCard key={solution.label} title={labels.alternative} solution={solution} labels={labels} number={number} />
              ))}
            </div>
          </div>

          <div className="charts-grid">
            <div className="panel chart-panel">
              <h2><BarChart3 size={20} /> {labels.revenuesCostsMargin}</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={economics.monthly}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="mese" />
                  <YAxis />
                  <Tooltip formatter={(value) => money(value)} />
                  <Bar dataKey="ricavi" name={labels.revenues} radius={[8, 8, 0, 0]} fill="var(--chart-red)" />
                  <Bar dataKey="costi" name={labels.costs} radius={[8, 8, 0, 0]} fill="var(--chart-gold)" />
                  <Bar dataKey="margine" name={labels.margin} radius={[8, 8, 0, 0]} fill="var(--chart-emerald)" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="panel chart-panel">
              <h2><BatteryCharging size={20} /> {labels.socAndPrice}</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={economics.soc}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="ora" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="soc" name="SOC %" strokeWidth={3} dot={false} stroke="var(--chart-red)" />
                  <Line type="monotone" dataKey="prezzo" name={labels.price} strokeWidth={3} dot={false} stroke="var(--chart-blue)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="panel chart-panel">
            <h2>{labels.cumulativeCashflow}</h2>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={economics.years}>
                <defs>
                  <linearGradient id="cashGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--chart-red)" stopOpacity={0.38}/>
                    <stop offset="95%" stopColor="var(--chart-red)" stopOpacity={0.04}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="anno" />
                <YAxis />
                <Tooltip formatter={(value) => money(value)} />
                <Area type="monotone" dataKey="cumulato" name={labels.cumulativeCashflow} stroke="var(--chart-red)" fill="url(#cashGradient)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="panel chart-panel">
            <h2>{labels.priceCurve}</h2>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={prices.slice(0, 96).map((row, index) => ({ ora: row.hour || `${index + 1}`, prezzo: Number(row.price ?? row.prezzo ?? 0) }))}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ora" />
                <YAxis />
                <Tooltip formatter={(value) => `${number(value, 1)} €/MWh`} />
                <Line type="monotone" dataKey="prezzo" name={labels.price} strokeWidth={3} dot={false} stroke="var(--chart-blue)" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="panel boq-panel">
            <div className="section-title">
              <div>
                <h2>{labels.boqTitle}</h2>
                <p>{labels.boqSubtitle}</p>
              </div>
            </div>
            <BoqTable lines={selectedSolution?.boq} labels={labels} />
          </div>
        </section>
      </section>
    </main>
  );
}
