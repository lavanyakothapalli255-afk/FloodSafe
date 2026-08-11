export interface LocalVillage {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  state: string;
  district: string;
  mandal: string;
  village: string;
  pin?: string;
  aliases?: string[];
}

// Local database of villages, mandals, and towns in the Konaseema / East Godavari / Dr. B.R. Ambedkar Konaseema district area of Andhra Pradesh.
// Coordinates are approximate village centres, sufficient for weather/flood lookups.
export const LOCAL_VILLAGES: LocalVillage[] = [
  // === Bodasakurru & nearby ===
  { name: 'Bodasakurru', village: 'Bodasakurru', mandal: 'Amalapuram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5750, longitude: 81.7820, pin: '533216', aliases: ['Bodaskurru', 'Bodha Sakurru', 'Bodha-sakurru'] },
  { name: 'Bodasakurru (Mamidikolla)', village: 'Bodasakurru', mandal: 'Amalapuram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5765, longitude: 81.7835, aliases: ['Mamidikolla'] },

  // === Amalapuram region ===
  { name: 'Amalapuram', village: 'Amalapuram', mandal: 'Amalapuram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5789, longitude: 81.7833, pin: '533216', aliases: ['Amalapuram Town'] },
  { name: ' Ainavilli', village: 'Ainavilli', mandal: 'Ainavilli', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5480, longitude: 81.7230, pin: '533211', aliases: ['Ainavili', 'Aynavilli', 'Sri Vigneswara Temple'] },
  { name: 'Mamidikonda', village: 'Mamidikonda', mandal: 'Amalapuram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5700, longitude: 81.7700 },
  { name: 'Pallamkuru', village: 'Pallamkuru', mandal: 'Amalapuram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5650, longitude: 81.7950 },
  { name: 'Bhairavakothapadu', village: 'Bhairavakothapadu', mandal: 'Amalapuram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5600, longitude: 81.7600, aliases: ['Bhairava Kothapadu'] },
  { name: 'Vemulavada', village: 'Vemulavada', mandal: 'Amalapuram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5450, longitude: 81.7750 },
  { name: 'Karavaka', village: 'Karavaka', mandal: 'Amalapuram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5550, longitude: 81.7900 },

  // === Kothapeta region ===
  { name: 'Kothapeta', village: 'Kothapeta', mandal: 'Kothapeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6530, longitude: 81.8250, pin: '533222', aliases: ['Kothapetta', 'Kothapeta Town'] },
  { name: 'Mukkamala', village: 'Mukkamala', mandal: 'Kothapeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6600, longitude: 81.8400, aliases: ['Mukkamala'] },
  { name: 'Pothulamitta', village: 'Pothulamitta', mandal: 'Kothapeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6480, longitude: 81.8100 },
  { name: 'Kunduru', village: 'Kunduru', mandal: 'Kothapeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6450, longitude: 81.8350 },
  { name: 'Geddamvari Kothapeta', village: 'Geddamvari Kothapeta', mandal: 'Kothapeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6500, longitude: 81.8300 },
  { name: 'Vakkalanka', village: 'Vakkalanka', mandal: 'Kothapeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6550, longitude: 81.8450 },

  // === Mummidivaram region ===
  { name: 'Mummidivaram', village: 'Mummidivaram', mandal: 'Mummidivaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6380, longitude: 81.9430, pin: '533216', aliases: ['Mummidivaram Town', 'Mummidi Varam'] },
  { name: 'Gopalpuram', village: 'Gopalpuram', mandal: 'Mummidivaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6250, longitude: 81.9350 },
  { name: 'Kesanakurru', village: 'Kesanakurru', mandal: 'Mummidivaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6450, longitude: 81.9550, aliases: ['Kesanakurru'] },
  { name: 'Nagabandam', village: 'Nagabandam', mandal: 'Mummidivaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6300, longitude: 81.9450 },
  { name: 'Pallikarru', village: 'Pallikarru', mandal: 'Mummidivaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.6350, longitude: 81.9600 },

  // === Razole region ===
  { name: 'Razole', village: 'Razole', mandal: 'Razole', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.4830, longitude: 81.8430, pin: '533242', aliases: ['Rajole', 'Razole Town'] },
  { name: 'Lakshmipathipuram', village: 'Lakshmipathipuram', mandal: 'Razole', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.4750, longitude: 81.8350, aliases: ['Lakshmi Pathipuram'] },
  { name: 'Sivakodu', village: 'Sivakodu', mandal: 'Razole', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.4700, longitude: 81.8500, aliases: ['Sivakota'] },
  { name: 'Vakatippa', village: 'Vakatippa', mandal: 'Razole', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.4900, longitude: 81.8550 },
  { name: 'Keshavaram', village: 'Keshavaram', mandal: 'Razole', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.4850, longitude: 81.8300 },

  // === Ravulapalem region ===
  { name: 'Ravulapalem', village: 'Ravulapalem', mandal: 'Ravulapalem', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.7650, longitude: 81.8450, pin: '533238', aliases: ['Ravula Palem', 'Ravulapalem Town'] },
  { name: 'Ponnamanda', village: 'Ponnamanda', mandal: 'Ravulapalem', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.7550, longitude: 81.8350 },
  { name: 'Kesarpalli', village: 'Kesarpalli', mandal: 'Ravulapalem', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.7700, longitude: 81.8600 },
  { name: 'Vemulavada (Ravulapalem)', village: 'Vemulavada', mandal: 'Ravulapalem', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.7600, longitude: 81.8300 },

  // === P. Gannavaram region ===
  { name: 'P. Gannavaram', village: 'P. Gannavaram', mandal: 'P. Gannavaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5830, longitude: 81.9330, pin: '533240', aliases: ['P Gannavaram', 'P.Gannavaram', 'Pedda Gannavaram', 'Gannavaram'] },
  { name: 'Jaggannapeta', village: 'Jaggannapeta', mandal: 'P. Gannavaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5750, longitude: 81.9250, aliases: ['Jagganna Peta'] },
  { name: 'Koderu', village: 'Koderu', mandal: 'P. Gannavaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5900, longitude: 81.9450 },
  { name: 'Villaluru', village: 'Villaluru', mandal: 'P. Gannavaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5800, longitude: 81.9400 },

  // === Ainavilli region (additional) ===
  { name: 'Mukteswaram', village: 'Mukteswaram', mandal: 'Ainavilli', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5400, longitude: 81.7150, aliases: ['Mukteswar'] },
  { name: 'Pallamkuru (Ainavilli)', village: 'Pallamkuru', mandal: 'Ainavilli', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5350, longitude: 81.7300 },

  // === Other Konaseema villages ===
  { name: 'Ambajipeta', village: 'Ambajipeta', mandal: 'Ambajipeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5300, longitude: 81.7000, pin: '533220', aliases: ['Ambajipeta Town'] },
  { name: 'Pallamkuru (Ambajipeta)', village: 'Pallamkuru', mandal: 'Ambajipeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5250, longitude: 81.7100 },
  { name: 'Mamidikuru', village: 'Mamidikuru', mandal: 'Ambajipeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5350, longitude: 81.6900 },
  { name: 'Kesanapalli', village: 'Kesanapalli', mandal: 'Ambajipeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5400, longitude: 81.7050 },

  { name: 'I. Polavaram', village: 'I. Polavaram', mandal: 'I. Polavaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.4600, longitude: 81.9300, pin: '533220', aliases: ['I Polavaram', 'I.Polavaram', 'Inavilli Polavaram'] },
  { name: 'Pallamkuru (I. Polavaram)', village: 'Pallamkuru', mandal: 'I. Polavaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.4550, longitude: 81.9250 },
  { name: 'Bodasakurru (I. Polavaram)', village: 'Bodasakurru', mandal: 'I. Polavaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.4650, longitude: 81.9350, aliases: ['Bodaskurru I Polavaram'] },

  // === Katrenikona ===
  { name: 'Katrenikona', village: 'Katrenikona', mandal: 'Katrenikona', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5800, longitude: 81.9800, pin: '533212', aliases: ['Katrenikona Town'] },
  { name: 'Pallamkuru (Katrenikona)', village: 'Pallamkuru', mandal: 'Katrenikona', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5750, longitude: 81.9750 },
  { name: 'Gangalakurru', village: 'Gangalakurru', mandal: 'Katrenikona', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5850, longitude: 81.9850, aliases: ['Gangala Kurru'] },
  { name: 'Chintapalli', village: 'Chintapalli', mandal: 'Katrenikona', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.5900, longitude: 81.9900 },

  // === Muramalla / I. Polavaram ===
  { name: 'Muramalla', village: 'Muramalla', mandal: 'I. Polavaram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.4500, longitude: 81.9100, aliases: ['Muramalla Temple', 'Bhadrakali Temple'] },

  // === Nearby major towns (reference points) ===
  { name: 'Kakinada', village: 'Kakinada', mandal: 'Kakinada', district: 'East Godavari', state: 'Andhra Pradesh', country: 'India', latitude: 16.9891, longitude: 82.2485, pin: '533001', aliases: ['Kakinada City', 'Cocanada'] },
  { name: 'Rajahmundry', village: 'Rajahmundry', mandal: 'Rajahmundry', district: 'East Godavari', state: 'Andhra Pradesh', country: 'India', latitude: 17.0006, longitude: 81.7800, pin: '533101', aliases: ['Rajamahendravaram', 'Rajahmundry City'] },
  { name: 'Ramachandrapuram', village: 'Ramachandrapuram', mandal: 'Ramachandrapuram', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.8450, longitude: 82.0250, pin: '533255', aliases: ['Rama Chandrapuram', 'Ramachandrapuram Town'] },
  { name: 'Mandapeta', village: 'Mandapeta', mandal: 'Mandapeta', district: 'Konaseema', state: 'Andhra Pradesh', country: 'India', latitude: 16.8700, longitude: 81.9290, pin: '533308', aliases: ['Mandapeta Town', 'Mandapeta Village'] },
  { name: 'Yanam', village: 'Yanam', mandal: 'Yanam', district: 'Yanam', state: 'Puducherry', country: 'India', latitude: 16.7330, longitude: 82.2170, pin: '533464', aliases: ['Yanam Town'] },
  { name: 'Narasapuram', village: 'Narasapuram', mandal: 'Narasapuram', district: 'West Godavari', state: 'Andhra Pradesh', country: 'India', latitude: 16.4330, longitude: 81.7000, pin: '534275', aliases: ['Narsapur', 'Narasapur'] },
];

// Major towns used as fallback "nearest" results when a village is not found.
export const FALLBACK_TOWNS: LocalVillage[] = [
  LOCAL_VILLAGES.find((v) => v.name === 'Amalapuram')!,
  LOCAL_VILLAGES.find((v) => v.name === 'Kothapeta')!,
  LOCAL_VILLAGES.find((v) => v.name === 'Razole')!,
  LOCAL_VILLAGES.find((v) => v.name === 'Ravulapalem')!,
  LOCAL_VILLAGES.find((v) => v.name === 'Mummidivaram')!,
  LOCAL_VILLAGES.find((v) => v.name === 'P. Gannavaram')!,
  LOCAL_VILLAGES.find((v) => v.name === 'Rajahmundry')!,
  LOCAL_VILLAGES.find((v) => v.name === 'Kakinada')!,
];

function normalize(s: string): string {
  return s.toLowerCase().trim().replace(/[\s._-]+/g, ' ').replace(/\s+/g, ' ');
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const prev = new Array(n + 1);
  const curr = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

function fuzzyScore(query: string, candidate: string): number {
  const q = normalize(query);
  const c = normalize(candidate);
  if (!q || !c) return 0;
  if (q === c) return 100;
  if (c.includes(q)) return 90;
  if (q.includes(c) && c.length >= 4) return 85;
  // token overlap
  const qTokens = q.split(' ');
  const cTokens = c.split(' ');
  let tokenMatches = 0;
  for (const qt of qTokens) {
    if (qt.length < 3) continue;
    for (const ct of cTokens) {
      if (ct === qt || ct.includes(qt) || qt.includes(ct)) {
        tokenMatches++;
        break;
      }
    }
  }
  const tokenScore = qTokens.length > 0 ? (tokenMatches / qTokens.length) * 70 : 0;
  const dist = levenshtein(q, c);
  const maxLen = Math.max(q.length, c.length);
  const similarity = maxLen > 0 ? (1 - dist / maxLen) * 100 : 0;
  return Math.max(tokenScore, similarity);
}

export function searchLocalVillages(query: string): { results: LocalVillage[]; isExact: boolean } {
  const q = normalize(query);
  if (!q) return { results: [], isExact: false };

  const isPin = /^\d{6}$/.test(q.replace(/\s/g, ''));

  // Exact matches first
  const exact = LOCAL_VILLAGES.filter((v) => {
    if (isPin && v.pin) return v.pin === q.replace(/\s/g, '');
    return (
      normalize(v.name) === q ||
      normalize(v.village) === q ||
      (v.aliases && v.aliases.some((a) => normalize(a) === q))
    );
  });
  if (exact.length > 0) return { results: exact, isExact: true };

  // Fuzzy matches
  const scored = LOCAL_VILLAGES.map((v) => {
    let best = fuzzyScore(q, v.name);
    best = Math.max(best, fuzzyScore(q, v.village));
    best = Math.max(best, fuzzyScore(q, v.mandal));
    if (v.aliases) {
      for (const a of v.aliases) best = Math.max(best, fuzzyScore(q, a));
    }
    if (isPin && v.pin) best = Math.max(best, v.pin === q.replace(/\s/g, '') ? 100 : 0);
    return { v, score: best };
  })
    .filter((s) => s.score >= 55)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((s) => s.v);

  return { results: scored, isExact: false };
}

export function nearestFallbackTowns(lat: number, lng: number, limit = 5): LocalVillage[] {
  return [...FALLBACK_TOWNS]
    .map((t) => ({
      t,
      d: Math.sqrt((t.latitude - lat) ** 2 + (t.longitude - lng) ** 2),
    }))
    .sort((a, b) => a.d - b.d)
    .slice(0, limit)
    .map((x) => x.t);
}
