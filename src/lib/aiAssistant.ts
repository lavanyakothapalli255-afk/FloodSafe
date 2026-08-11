import type { WeatherData, ForecastDay, FloodRisk } from './weather';
import type { ShelterWithDistance } from './shelters';
import type { AlertItem } from '@/components/AlertCard';
import type { EmergencyContact } from '@/data/emergencyContacts';

export interface AssistantContext {
  locationName: string;
  weather: WeatherData | null;
  forecast: ForecastDay[] | null;
  risk: FloodRisk | null;
  shelters: ShelterWithDistance[];
  contacts: EmergencyContact[];
  alerts: AlertItem[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export const quickSuggestions = [
  'Will floods occur in this area?',
  'What precautions should I take?',
  'Where is the nearest shelter?',
  'What are the emergency numbers?',
  'What is the current weather?',
  'Flood safety tips',
];

function riskSummary(ctx: AssistantContext): string {
  if (!ctx.risk || !ctx.weather) return 'Weather data is still loading.';
  const r = ctx.risk;
  const w = ctx.weather;
  const tomorrow = ctx.forecast?.[1]?.precipitation ?? 0;
  return `Based on today's rainfall (${w.rainfall}mm), tomorrow's precipitation forecast (${tomorrow}mm), wind speed (${w.windSpeed} km/h), and the flood index for ${ctx.locationName}, the current flood risk is ${r.title.toUpperCase()}. ${r.explanation}`;
}

function weatherSummary(ctx: AssistantContext): string {
  if (!ctx.weather) return 'Weather data is still loading.';
  const w = ctx.weather;
  return `Current weather in ${ctx.locationName}: ${w.weatherDescription}, ${w.temperature}°C (feels like ${w.apparentTemperature}°C), humidity ${w.humidity}%, wind ${w.windSpeed} km/h, rainfall ${w.rainfall}mm.`;
}

function shelterSummary(ctx: AssistantContext): string {
  if (ctx.shelters.length === 0) return 'No shelter data available right now.';
  const top = ctx.shelters.slice(0, 3);
  const lines = top.map((s, i) => `${i + 1}. ${s.name} (${s.type}) — ${s.distance} km away, ${s.contact || 'contact unavailable'}`);
  return `Here are the nearest shelters to ${ctx.locationName}:\n\n${lines.join('\n')}`;
}

function contactsSummary(ctx: AssistantContext): string {
  if (ctx.contacts.length === 0) return 'No emergency contacts available.';
  const lines = ctx.contacts.map((c) => `• ${c.name}: ${c.number}`);
  return `Key emergency numbers for your area:\n\n${lines.join('\n')}`;
}

function alertsSummary(ctx: AssistantContext): string {
  if (ctx.alerts.length === 0) return 'No active alerts right now.';
  const lines = ctx.alerts.map((a) => `• [${a.level.toUpperCase()}] ${a.title}: ${a.message}`);
  return `Current active alerts for ${ctx.locationName}:\n\n${lines.join('\n')}`;
}

const PRECAUTIONS = `Here are the precautions you should take:

1. Keep your emergency kit packed with water, dry food, medicines, first-aid, flashlight, and important documents in a waterproof bag.
2. Identify the nearest shelter and safe evacuation routes ahead of time.
3. Charge your phone and power bank fully.
4. Store important documents in a waterproof container or take photos and save them to cloud storage.
5. Monitor weather updates and official advisories regularly.
6. If flood risk rises, move to higher ground early — do not wait for water to block your route.
7. Help elderly family members, children, and disabled neighbours prepare and evacuate.`;

const SAFETY_TIPS = `Essential flood safety tips:

• Do not walk or drive through flood water — just 15 cm can knock you down.
• Move to higher ground immediately if water is rising.
• Switch off electricity, gas, and water at the mains before evacuating.
• Keep your emergency kit and documents ready at all times.
• Stay informed through official weather advisories.
• Help elderly neighbours, children, and disabled family members first.
• Never let children play in or near flood water.
• Keep emergency contacts saved on your phone.`;

const FIRST_AID = `Basic first aid during floods:

• For minor cuts: Clean with safe water, apply antiseptic, and cover with a sterile bandage.
• For bleeding: Apply firm pressure with a clean cloth and elevate the wound.
• For hypothermia (from cold water): Remove wet clothes, wrap in dry blankets, and give warm fluids.
• For near-drowning: If the person is not breathing, begin CPR and call 102 (ambulance) immediately.
• Keep a first-aid kit in your emergency pack with bandages, antiseptic, painkillers, and any prescription medicines.

For serious injuries, call 102 (Ambulance) or head to the nearest hospital immediately.`;

const WATER_SAFETY = `Water safety during floods:

• Do not drink tap water until authorities confirm it is safe.
• Use bottled, boiled, or properly filtered water for drinking and cooking.
• Boil water for at least 1 minute (3 minutes at higher altitudes) to kill germs.
• If you cannot boil water, use water purification tablets or bleach (2 drops of unscented household bleach per litre).
• Store at least 3 litres of drinking water per person per day.
• Flood water is often contaminated with sewage and chemicals — avoid all contact.`;

const POWER_OUTAGE = `During a power outage in a flood:

• Turn off all electrical switches and unplug appliances to prevent damage when power returns.
• Never touch electrical switches or appliances while standing in water.
• Use battery-powered flashlights instead of candles to avoid fire risk.
• Keep your phone charged using a power bank.
• Do not use generators indoors — they produce deadly carbon monoxide.
• Report the outage to your electricity provider.`;

const AFTER_FLOOD = `After a flood, recovery must be done carefully:

1. Return home only when authorities confirm it is safe.
2. Check for structural cracks, gas leaks, and loose wiring before entering.
3. Photograph all damage for insurance claims.
4. Do not drink tap water until officials declare it safe. Use bottled or boiled water.
5. Throw away any food or medicine that touched flood water.
6. Disinfect all surfaces with a bleach solution.
7. Wear boots and gloves during cleanup to avoid infections.
8. Check on elderly and isolated neighbours.

Recovery takes time. Prioritise safety over speed.`;

const EMERGENCY_KIT = `A well-packed emergency kit is essential during floods. Include:

• Drinking water (at least 3 litres per person per day)
• Dry food and ready-to-eat meals
• Essential medicines and prescriptions
• First-aid kit
• Flashlight with extra batteries
• Power bank (fully charged)
• Copies of important documents in a waterproof bag
• Warm clothes and a raincoat
• Cash in small denominations
• Whistle to signal for help

Keep the kit near your exit so you can grab it quickly during an evacuation.`;

const WATER_IN_HOUSE = `If flood water enters your house, act quickly and calmly:

1. Move to the highest floor or the roof if needed.
2. Take your emergency kit, phone, and important documents with you.
3. Switch off electricity, gas, and water at the mains if you can reach them safely.
4. Do NOT touch electrical appliances while standing in water.
5. Call emergency services (100 for police, 102 for ambulance, 1070 for disaster management) and share your exact location.
6. Signal for help using a whistle, torch, or bright cloth.
7. Do not try to swim through fast-moving water.

Your safety comes first. Property can be replaced. Lives cannot.`;

const TRAVEL = `During heavy rain, it is NOT safe to travel unless absolutely necessary.

• Just 15 cm of moving water can knock you off your feet.
• 60 cm of water can sweep a car away.
• Flooded roads often hide debris, open manholes, and strong currents.

If you must travel:
- Use only officially designated safe routes.
- Avoid underpasses, bridges over rivers, and low-lying roads.
- Share your live location with family.

If water is already on the road, turn around. It is never worth the risk.`;

interface Rule {
  keywords: string[];
  build: (ctx: AssistantContext) => string;
}

const rules: Rule[] = [
  {
    keywords: ['will flood', 'floods occur', 'will there be flood', 'is there flood', 'flood risk', 'how bad', 'danger', 'flood happen', 'flooding expected'],
    build: (ctx) => riskSummary(ctx),
  },
  {
    keywords: ['weather', 'temperature', 'rain', 'how is the weather', 'current condition'],
    build: (ctx) => weatherSummary(ctx),
  },
  {
    keywords: ['nearest shelter', 'where is shelter', 'find shelter', 'shelter near', 'relief camp', 'where to go', 'evacuate', 'evacuation', 'where can i go', 'safe place'],
    build: (ctx) => `${shelterSummary(ctx)}\n\nIf you need evacuation assistance, call 1070 (Disaster Management Authority).`,
  },
  {
    keywords: ['emergency number', 'emergency contact', 'helpline', 'phone number', 'call', 'contact', 'who to call'],
    build: (ctx) => contactsSummary(ctx),
  },
  {
    keywords: ['alert', 'warning', 'advisory', 'active alert', 'current alert'],
    build: (ctx) => alertsSummary(ctx),
  },
  {
    keywords: ['precaution', 'prepare', 'preparedness', 'preparation', 'how can i prepare', 'what should i do', 'what to do'],
    build: (ctx) => `${riskSummary(ctx)}\n\n${PRECAUTIONS}`,
  },
  {
    keywords: ['safety tip', 'flood safety', 'safety', 'stay safe', 'tips'],
    build: () => SAFETY_TIPS,
  },
  {
    keywords: ['first aid', 'injury', 'injured', 'wound', 'medical', 'bleeding', 'cut', 'cpr'],
    build: () => FIRST_AID,
  },
  {
    keywords: ['water safety', 'drink', 'drinking water', 'water', 'contaminat', 'boil', 'safe water'],
    build: () => WATER_SAFETY,
  },
  {
    keywords: ['power outage', 'no power', 'electricity', 'electric', 'power cut', 'power supply', 'power'],
    build: () => POWER_OUTAGE,
  },
  {
    keywords: ['after', 'recovery', 'return home', 'cleanup', 'clean', 'post flood'],
    build: () => AFTER_FLOOD,
  },
  {
    keywords: ['emergency kit', 'keep', 'checklist', 'pack', 'supplies', 'what to pack'],
    build: () => EMERGENCY_KIT,
  },
  {
    keywords: ['enters', 'enters my house', 'inside', 'home', 'house', 'water entered', 'flood in house'],
    build: () => WATER_IN_HOUSE,
  },
  {
    keywords: ['travel', 'safe to travel', 'drive', 'driving', 'road', 'during rain', 'heavy rain', 'journey'],
    build: (ctx) => `${TRAVEL}\n\nCurrent weather in ${ctx.locationName}: ${ctx.weather ? ctx.weather.weatherDescription + ', ' + ctx.weather.rainfall + 'mm rainfall' : 'data loading'}.`,
  },
  {
    keywords: ['report', 'community', 'submit', 'water level report', 'how to report'],
    build: (ctx) => `You can submit a community report on the Community Reporting page. Your location (${ctx.locationName}) will be filled in automatically. You can report flooding, waterlogging, damaged roads, fallen trees, power failures, or request rescue — and attach photos or videos. Your report helps authorities and neighbours coordinate relief.`,
  },
];

const fallback = (ctx: AssistantContext) =>
  `I'm here to help with flood safety in ${ctx.locationName}. I can answer questions about:\n\n• Whether floods are expected in your area\n• Current weather and flood risk\n• Nearest shelters and evacuation\n• Emergency contacts and helplines\n• Precautions and preparedness\n• What to do during and after a flood\n• First aid, water safety, and power outages\n\nTry asking about any of these, or tap a suggestion below.`;

export function generateResponse(question: string, ctx: AssistantContext): string {
  const q = question.toLowerCase().trim();
  if (!q) return fallback(ctx);

  let bestMatch: Rule | null = null;
  let bestScore = 0;

  for (const rule of rules) {
    let score = 0;
    for (const keyword of rule.keywords) {
      if (q.includes(keyword)) {
        score += keyword.length > 5 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = rule;
    }
  }

  if (!bestMatch) {
    // Greeting detection
    if (/^(hi|hello|hey|help|start|namaste)/.test(q)) {
      return `Hello! I'm the FloodSafe AI Assistant for ${ctx.locationName}. ${riskSummary(ctx)}\n\nAsk me about flood risk, shelters, emergency contacts, precautions, or safety tips.`;
    }
    return fallback(ctx);
  }

  return bestMatch.build(ctx);
}
