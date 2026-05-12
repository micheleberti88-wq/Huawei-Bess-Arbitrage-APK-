import AdmZip from 'adm-zip';

function pad(value) {
  return String(value).padStart(2, '0');
}

function formatEntsoeDate(date) {
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}`;
}

function todayInRome(offsetDays = 0) {
  const now = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Rome',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(now).reduce((acc, part) => {
    acc[part.type] = part.value;
    return acc;
  }, {});
  return `${parts.year}${parts.month}${parts.day}`;
}

function yyyymmddToIsoDate(value) {
  const text = String(value || '').replace(/[^0-9]/g, '');
  if (text.length !== 8) return new Date().toISOString().slice(0, 10);
  return `${text.slice(0, 4)}-${text.slice(4, 6)}-${text.slice(6, 8)}`;
}

export function generateFallbackPriceCurve() {
  return Array.from({ length: 24 }, (_, h) => {
    const morningPeak = 22 * Math.exp(-((h - 8) ** 2) / 12);
    const eveningPeak = 55 * Math.exp(-((h - 19) ** 2) / 16);
    const solarDip = -24 * Math.exp(-((h - 13) ** 2) / 18);
    const price = 92 + morningPeak + eveningPeak + solarDip;
    return {
      datetime: new Date(Date.now() - (23 - h) * 60 * 60 * 1000).toISOString(),
      hour: `${pad(h)}:00`,
      period: h + 1,
      price: Math.max(20, Math.round(price * 10) / 10),
      zone: 'PUN',
      source: 'demo-fallback'
    };
  });
}

function extractXmlTag(block, tag) {
  const match = block.match(new RegExp(`<${tag}[^>]*>(.*?)<\\/${tag}>`, 's'));
  return match ? match[1].trim() : null;
}

function parseEntsoePublicationMarketDocument(xml) {
  const periods = xml.match(/<Period>[\s\S]*?<\/Period>/g) || [];
  const rows = [];
  for (const period of periods) {
    const start = extractXmlTag(period, 'start');
    const resolution = extractXmlTag(period, 'resolution') || 'PT60M';
    const pointBlocks = period.match(/<Point>[\s\S]*?<\/Point>/g) || [];
    const startDate = start ? new Date(start) : new Date();
    const minutes = resolution.includes('15M') ? 15 : 60;

    for (const point of pointBlocks) {
      const position = Number(extractXmlTag(point, 'position')) || 1;
      const priceAmount = Number(extractXmlTag(point, 'price.amount'));
      if (!Number.isFinite(priceAmount)) continue;
      const date = new Date(startDate.getTime() + (position - 1) * minutes * 60 * 1000);
      rows.push({
        datetime: date.toISOString(),
        hour: `${pad(date.getHours())}:00`,
        period: position,
        price: priceAmount,
        zone: 'IT',
        source: 'ENTSO-E'
      });
    }
  }
  return rows;
}

export async function fetchEntsoeDayAheadPrices(options = {}) {
  const token = process.env.ENTSOE_SECURITY_TOKEN;
  if (!token) throw new Error('ENTSOE_SECURITY_TOKEN non configurato');

  const domain = process.env.ENTSOE_DOMAIN_IT || '10YIT-GRTN-----B';
  const offsetDays = Number(options.offsetDays ?? process.env.ENTSOE_FLOW_DATE_OFFSET_DAYS ?? 0);
  const now = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000);
  const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0));
  const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);

  const params = new URLSearchParams({
    securityToken: token,
    documentType: 'A44',
    in_Domain: domain,
    out_Domain: domain,
    periodStart: formatEntsoeDate(start),
    periodEnd: formatEntsoeDate(end)
  });

  const url = `https://web-api.tp.entsoe.eu/api?${params.toString()}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`ENTSO-E non disponibile: ${response.status}`);
  }
  const xml = await response.text();
  const rows = parseEntsoePublicationMarketDocument(xml);
  if (!rows.length) throw new Error('ENTSO-E: nessun prezzo parsato');
  return rows;
}

function collectObjectsWithPrice(value, output = []) {
  if (Array.isArray(value)) {
    value.forEach((item) => collectObjectsWithPrice(item, output));
    return output;
  }
  if (value && typeof value === 'object') {
    const hasPrice = Object.prototype.hasOwnProperty.call(value, 'Price') ||
      Object.prototype.hasOwnProperty.call(value, 'price') ||
      Object.prototype.hasOwnProperty.call(value, 'PUN') ||
      Object.prototype.hasOwnProperty.call(value, 'pun');
    const hasDate = Object.prototype.hasOwnProperty.call(value, 'FlowDate') ||
      Object.prototype.hasOwnProperty.call(value, 'flowDate') ||
      Object.prototype.hasOwnProperty.call(value, 'Date') ||
      Object.prototype.hasOwnProperty.call(value, 'date');

    if (hasPrice && hasDate) {
      output.push(value);
      return output;
    }

    Object.values(value).forEach((nested) => collectObjectsWithPrice(nested, output));
  }
  return output;
}

function decodeGmeZipJson(contentResponse) {
  const zipBuffer = Buffer.from(contentResponse, 'base64');
  const zip = new AdmZip(zipBuffer);
  const jsonEntry = zip.getEntries().find((entry) => entry.entryName.toLowerCase().endsWith('.json')) || zip.getEntries()[0];
  if (!jsonEntry) throw new Error('GME API: zip senza file JSON');
  const jsonText = jsonEntry.getData().toString('utf8').replace(/^\uFEFF/, '');
  return JSON.parse(jsonText);
}

function normalizeGmeZonalRows(payload, requestedZone = 'PUN') {
  const rows = collectObjectsWithPrice(payload);
  const zoneWanted = String(requestedZone || 'PUN').toUpperCase();

  return rows.map((row) => {
    const flowDate = row.FlowDate ?? row.flowDate ?? row.Date ?? row.date;
    const hourRaw = Number(row.Hour ?? row.hour ?? row.Ora ?? row.ora ?? 1);
    const periodRaw = row.Period ?? row.period ?? String(hourRaw);
    const zone = String(row.Zone ?? row.zone ?? row.MarketZone ?? row.marketZone ?? 'PUN').toUpperCase();
    const price = Number(row.Price ?? row.price ?? row.PUN ?? row.pun ?? row.Value ?? row.value);
    const hourZeroBased = Math.max(0, Math.min(24, hourRaw - 1));
    const isoDate = yyyymmddToIsoDate(flowDate);

    return {
      datetime: `${isoDate}T${pad(hourZeroBased)}:00:00+01:00`,
      hour: `${pad(hourZeroBased)}:00`,
      gmeHour: hourRaw,
      period: periodRaw,
      price,
      zone,
      market: row.Market ?? row.market ?? 'MGP',
      source: 'GME API'
    };
  }).filter((row) => Number.isFinite(row.price))
    .filter((row) => zoneWanted === 'ALL' || row.zone === zoneWanted)
    .sort((a, b) => String(a.period).localeCompare(String(b.period), undefined, { numeric: true }));
}

async function getGmeJwt() {
  const login = process.env.GME_API_LOGIN || process.env.GME_LOGIN;
  const password = process.env.GME_API_PASSWORD || process.env.GME_PASSWORD;
  const baseUrl = process.env.GME_API_BASE_URL || 'https://api.mercatoelettrico.org/request';

  if (!login || !password) {
    throw new Error('GME_API_LOGIN/GME_API_PASSWORD non configurati');
  }

  const response = await fetch(`${baseUrl}/api/v1/Auth`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ Login: login, Password: password })
  });

  if (!response.ok) throw new Error(`GME Auth non disponibile: ${response.status}`);
  const json = await response.json();
  const token = json.token || json.Token || json.jwt || json.JWT;
  if (!json.Success && !json.success && !token) {
    throw new Error(`GME Auth fallita: ${json.Reason || json.reason || 'token non ricevuto'}`);
  }
  if (!token) throw new Error('GME Auth: token non ricevuto');
  return token;
}

export async function fetchGmeApiZonalPrices(options = {}) {
  const baseUrl = process.env.GME_API_BASE_URL || 'https://api.mercatoelettrico.org/request';
  const flowDate = String(options.date || process.env.GME_FLOW_DATE || todayInRome(Number(process.env.GME_FLOW_DATE_OFFSET_DAYS || 0))).replace(/[^0-9]/g, '');
  const intervalEnd = String(options.endDate || process.env.GME_FLOW_DATE_END || flowDate).replace(/[^0-9]/g, '');
  const zone = options.zone || process.env.GME_ZONE || 'PUN';
  const granularity = options.granularity || process.env.GME_GRANULARITY_TYPE || 'PT60';
  const token = await getGmeJwt();

  const payload = {
    Platform: 'PublicMarketResults',
    Segment: 'MGP',
    DataName: 'ME_ZonalPrices',
    IntervalStart: Number(flowDate),
    IntervalEnd: Number(intervalEnd),
    Attributes: granularity ? { GranularityType: granularity } : {}
  };

  const response = await fetch(`${baseUrl}/api/v1/RequestData`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) throw new Error(`GME RequestData non disponibile: ${response.status}`);
  const json = await response.json();
  const result = json.ResultRequest || json.resultRequest || '';
  if (result && !String(result).toLowerCase().includes('success') && !json.ContentResponse && !json.contentResponse) {
    throw new Error(`GME RequestData fallita: ${result}`);
  }

  const contentResponse = json.ContentResponse || json.contentResponse;
  if (!contentResponse) throw new Error('GME RequestData: ContentResponse vuoto');
  const decoded = decodeGmeZipJson(contentResponse);
  const rows = normalizeGmeZonalRows(decoded, zone);
  if (!rows.length) throw new Error(`GME API: nessun prezzo per zona ${zone} in data ${flowDate}`);
  return rows;
}

export async function fetchGmePricesIfConfigured(options = {}) {
  // Modalità 1: API ufficiale GME con credenziali.
  if (process.env.GME_API_LOGIN || process.env.GME_LOGIN) {
    return fetchGmeApiZonalPrices(options);
  }

  // Modalità 2: endpoint proprietario/data provider già normalizzato in JSON.
  const url = process.env.GME_API_URL;
  if (!url) throw new Error('GME_API_URL o credenziali GME API non configurati');

  const response = await fetch(url);
  if (!response.ok) throw new Error(`GME endpoint non disponibile: ${response.status}`);
  const rows = await response.json();
  if (!Array.isArray(rows) || !rows.length) throw new Error('GME endpoint: formato non valido');

  return rows.map((row, index) => {
    const datetime = row.datetime || row.dateTime || row.time || new Date(Date.now() - (23 - index) * 60 * 60 * 1000).toISOString();
    const date = new Date(datetime);
    return {
      datetime: Number.isNaN(date.getTime()) ? datetime : date.toISOString(),
      hour: row.hour || `${pad(Number.isNaN(date.getTime()) ? index : date.getHours())}:00`,
      period: row.period || index + 1,
      price: Number(row.price ?? row.prezzo ?? row.pun ?? row.value),
      zone: row.zone || 'PUN',
      source: 'GME JSON feed'
    };
  }).filter((row) => Number.isFinite(row.price));
}

export async function fetchBestAvailablePrices(options = {}) {
  const attempts = [];

  try {
    const gme = await fetchGmePricesIfConfigured(options);
    return { source: 'GME API ufficiale', prices: gme };
  } catch (error) {
    attempts.push(error.message);
  }

  try {
    const entsoe = await fetchEntsoeDayAheadPrices(options);
    return { source: 'ENTSO-E Transparency Platform', prices: entsoe };
  } catch (error) {
    attempts.push(error.message);
  }

  return {
    source: `demo fallback (${attempts.join(' | ')})`,
    prices: generateFallbackPriceCurve()
  };
}
