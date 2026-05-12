export const UTILITY_PRODUCTS = [
  {
    segment: 'Utility',
    commercialName: 'BESS Utility 5015',
    model: 'LUNA2000-5015-2S',
    capacityMwh: 5.015,
    powerMw: 2.5075,
    durationHours: 2,
    maxCRate: 0.5,
    rte: 0.901,
    designLifeYears: 20,
    sohProfile: { startPct: 100, eolPct: 70, warrantyCycles: 6000, batteryCapexSharePct: 65, calendarLossPctYear: 0.6 },
    cooling: 'Liquid Cooling',
    protection: 'IP55',
    weightTon: 43,
    notes: 'Prodotto utility principale per circa 5 MWh.'
  },
  {
    segment: 'Utility',
    commercialName: 'BESS Utility 2507',
    model: 'LUNA2000-2507-2S',
    capacityMwh: 2.507,
    powerMw: 1.2535,
    durationHours: 2,
    maxCRate: 0.5,
    rte: 0.901,
    designLifeYears: 20,
    sohProfile: { startPct: 100, eolPct: 70, warrantyCycles: 6000, batteryCapexSharePct: 65, calendarLossPctYear: 0.6 },
    cooling: 'Liquid Cooling',
    protection: 'IP55',
    weightTon: 27,
    notes: 'Prodotto utility modulare per circa 2,5 MWh.'
  }
];

export const CI_PRODUCTS = [
  {
    segment: 'C&I',
    commercialName: 'BESS 241',
    model: 'LUNA2000-241-2S1',
    capacityKwh: 241.0,
    powerKw: 108,
    durationHours: 241.0 / 108,
    rte: 0.913,
    maxCRate: 0.45,
    cooling: 'Hybrid cooling',
    protection: 'IP55',
    weightTon: 2.8,
    notes: 'C&I più energetico, meno cabinet a parità di MWh.'
  },
  {
    segment: 'C&I',
    commercialName: 'BESS 215',
    model: 'LUNA2000-215-2S10',
    capacityKwh: 215.0,
    powerKw: 108,
    durationHours: 215.0 / 108,
    rte: 0.913,
    maxCRate: 0.5,
    cooling: 'Hybrid cooling',
    protection: 'IP55',
    weightTon: 2.8,
    notes: 'C&I standard circa 2h, molto utile per target intermedi.'
  },
  {
    segment: 'C&I',
    commercialName: 'BESS 161',
    model: 'LUNA2000-161-2S11',
    capacityKwh: 161.3,
    powerKw: 108,
    durationHours: 161.3 / 108,
    rte: 0.88,
    maxCRate: 0.67,
    cooling: 'Hybrid cooling',
    protection: 'IP55',
    weightTon: 2.4,
    notes: 'C&I più orientato alla potenza, circa 1,5h.'
  },
  {
    segment: 'C&I',
    commercialName: 'BESS 107',
    model: 'LUNA2000-107-1S11',
    capacityKwh: 107.5,
    powerKw: 108,
    durationHours: 107.5 / 108,
    rte: 0.86,
    maxCRate: 1.0,
    cooling: 'Hybrid cooling',
    protection: 'IP55',
    weightTon: 2.0,
    notes: 'C&I alta potenza, circa 1h.'
  }
];

export const RESIDENTIAL_PRODUCTS = [
  {
    segment: 'Residenziale / piccolo impianto',
    commercialName: 'LUNA2000 S0',
    model: 'LUNA2000-5/10/15-S0',
    capacitiesKwh: [5, 10, 15],
    notes: 'Usare solo quando il cliente ragiona in kWh piccoli, non in MWh.'
  },
  {
    segment: 'Residenziale / piccolo impianto',
    commercialName: 'LUNA2000 S1',
    model: 'LUNA2000-5/7/10/12/14/15/17/19/21-S1',
    capacitiesKwh: [5, 7, 10, 12, 14, 15, 17, 19, 21],
    notes: 'Nuova serie residenziale/piccolo commerciale.'
  }
];

export const SCENARIOS = {
  conservativo: {
    label: 'Conservativo',
    spreadMultiplier: 0.75,
    cyclesFactor: 0.75,
    omPct: 0.025
  },
  realistico: {
    label: 'Realistico',
    spreadMultiplier: 1.0,
    cyclesFactor: 1.0,
    omPct: 0.02
  },
  aggressivo: {
    label: 'Aggressivo',
    spreadMultiplier: 1.15,
    cyclesFactor: 1.15,
    omPct: 0.018
  }
};
