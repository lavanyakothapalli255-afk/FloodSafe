import {
  Info,
  Target,
  Layers,
  Cpu,
  Network,
  Workflow,
  Rocket,
  Users,
  Heart,
  ShieldCheck,
  CloudRain,
  MapPin,
  Bot,
  AlertTriangle,
  Phone,
  ClipboardCheck,
  Activity,
  Droplet,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';

const objectives = [
  'Provide real-time flood risk assessment and weather monitoring for rural and urban communities.',
  'Enable dynamic, location-aware emergency alerts that reflect actual weather conditions.',
  'Facilitate community-driven flood reporting with photo and video evidence.',
  'Connect citizens with nearby shelters, hospitals, and emergency contacts instantly.',
  'Reduce disaster response time through AI-assisted guidance and preparedness tracking.',
  'Serve as a deployable tool for District Disaster Management Authorities.',
];

const features = [
  { icon: MapPin, title: 'Global Location System', desc: 'Search any village, town, or PIN code. The selected location persists across all pages and browser refreshes.' },
  { icon: CloudRain, title: 'Live Weather & Forecast', desc: 'Real-time weather data and 5-day forecasts powered by Open-Meteo, with automatic flood risk analysis.' },
  { icon: Activity, title: 'Flood Risk Meter', desc: 'Dynamic flood risk assessment based on rainfall, humidity, wind, and forecast data.' },
  { icon: AlertTriangle, title: 'Dynamic Emergency Alerts', desc: 'Alerts generated based on live weather — no false warnings during calm conditions.' },
  { icon: MapPin, title: 'Nearby Safe Shelters', desc: 'Live shelter data from OpenStreetMap Overpass API with interactive Leaflet maps.' },
  { icon: Bot, title: 'AI Assistant', desc: 'Context-aware chatbot that knows your location, weather, risk, shelters, and emergency contacts.' },
  { icon: Users, title: 'Community Reporting', desc: 'Submit flood reports with photos, videos, and categories. Reports appear on the dashboard.' },
  { icon: ClipboardCheck, title: 'Emergency Checklist', desc: 'Track your flood preparedness with an interactive checklist and preparedness score.' },
  { icon: Phone, title: 'Emergency Contacts', desc: 'One-tap calling to ambulance, police, fire department, and disaster management helplines.' },
];

const techStack = [
  { layer: 'Frontend', items: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS'] },
  { layer: 'Maps & Geocoding', items: ['Leaflet', 'OpenStreetMap Nominatim', 'Open-Meteo Geocoding', 'Overpass API'] },
  { layer: 'Weather Data', items: ['Open-Meteo Forecast API', 'Open-Meteo Geocoding API'] },
  { layer: 'Backend & Database', items: ['Supabase (PostgreSQL)', 'Row Level Security', 'Supabase Storage'] },
  { layer: 'AI', items: ['Google Gemini API (optional)', 'Rule-based fallback engine'] },
  { layer: 'Icons & UI', items: ['Lucide React', 'Custom CSS animations'] },
];

const architectureLayers = [
  { label: 'Presentation Layer', desc: 'React SPA with Tailwind CSS, responsive across mobile and desktop', icon: Layers, color: 'text-blue-600 bg-blue-50' },
  { label: 'State Management', desc: 'React Context + localStorage for global location, weather, and report state', icon: Network, color: 'text-violet-600 bg-violet-50' },
  { label: 'Data Services', desc: 'Open-Meteo (weather), Nominatim (geocoding), Overpass (shelters), Supabase (reports)', icon: Cpu, color: 'text-emerald-600 bg-emerald-50' },
  { label: 'Database Layer', desc: 'Supabase PostgreSQL with RLS policies for community reports', icon: ShieldCheck, color: 'text-amber-600 bg-amber-50' },
];

const workflowSteps = [
  { step: 1, title: 'Select Location', desc: 'User searches for their village, town, or PIN code. Local database + Nominatim + fuzzy matching ensure results.', icon: MapPin },
  { step: 2, title: 'Fetch Live Data', desc: 'Weather, forecast, and flood risk are fetched from Open-Meteo for the selected coordinates.', icon: CloudRain },
  { step: 3, title: 'Generate Alerts', desc: 'Alerts are dynamically generated based on weather conditions and flood risk level.', icon: AlertTriangle },
  { step: 4, title: 'Find Shelters', desc: 'Nearby shelters are fetched from OpenStreetMap Overpass API, with fallback generation.', icon: MapPin },
  { step: 5, title: 'Community Reports', desc: 'Users submit reports with photos/videos. Data is stored in Supabase and shown on dashboard.', icon: Users },
  { step: 6, title: 'AI Guidance', desc: 'AI assistant provides context-aware flood safety guidance using live app data.', icon: Bot },
];

const futureScope = [
  'Integration with Central Water Commission API for real-time river water level monitoring.',
  'SMS and push notification alerts for registered users in flood-prone zones.',
  'Offline mode with cached weather and shelter data for areas with poor connectivity.',
  'Multi-language support (Telugu, Hindi, English) for wider accessibility.',
  'Drone and satellite imagery integration for flood extent mapping.',
  'Crowd-sourced real-time water level reporting with IoT sensor integration.',
  'Integration with government early warning systems and NDMA APIs.',
  'Analytics dashboard for authorities to visualise flood patterns and response metrics.',
];

const teamMembers = [
  { name: 'Project Lead', role: 'System Design & Full-Stack Development' },
  { name: 'Frontend Developer', role: 'UI/UX & React Implementation' },
  { name: 'Backend Developer', role: 'Supabase & API Integration' },
  { name: 'Data Analyst', role: 'Weather Data & Flood Risk Modelling' },
];

const acknowledgements = [
  'Open-Meteo for free weather forecast and geocoding APIs.',
  'OpenStreetMap and Nominatim for open geocoding and map data.',
  'Overpass API for real-time Points of Interest data.',
  'Supabase for the open-source backend platform.',
  'Leaflet for the open-source JavaScript mapping library.',
  'Lucide for the icon library.',
  'National Disaster Management Authority (NDMA) for guidelines and standards.',
  'Central Water Commission for river monitoring standards.',
];

export default function About() {
  return (
    <div>
      <PageHeader
        title="About FloodSafe"
        subtitle="A community-focused flood disaster management platform designed for real-world deployment by District Disaster Management Authorities."
        icon={Info}
        accent="from-slate-700 to-slate-900"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* Project Overview */}
        <section className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center">
              <Info className="w-5.5 h-5.5 text-brand-700" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Project Overview</h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
            <p className="text-sm text-slate-600 leading-relaxed">
              FloodSafe is a production-ready, location-aware flood disaster management platform built to
              serve communities in flood-prone regions of Andhra Pradesh, particularly the Konaseema
              delta region. The platform integrates live weather data, dynamic flood risk analysis,
              community-driven reporting, and AI-assisted guidance into a single, cohesive portal.
              Unlike static demo applications, FloodSafe dynamically generates all alerts, shelter
              recommendations, and risk assessments based on the user's currently selected location
              and real-time weather conditions. Every module — weather monitoring, alerts, shelters,
              reports, AI assistant, and the emergency dashboard — responds automatically when the
              user changes their location, ensuring that no module ever displays stale or irrelevant
              data from a previous area.
            </p>
          </div>
        </section>

        {/* Objectives */}
        <section className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <Target className="w-5.5 h-5.5 text-amber-700" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Objectives</h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
            <ul className="space-y-3">
              {objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-50 text-amber-700 text-xs font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed">{obj}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Features */}
        <section className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Layers className="w-5.5 h-5.5 text-emerald-700" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Features</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 hover:shadow-md transition-all animate-fade-in-up" style={{ animationDelay: `${i * 40}ms` }}>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 ring-1 ring-emerald-200 flex items-center justify-center mb-3">
                  <f.icon className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-semibold text-slate-800 text-sm mb-1">{f.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Stack */}
        <section className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Cpu className="w-5.5 h-5.5 text-blue-700" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Technology Stack</h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            {techStack.map((t, i) => (
              <div key={i} className={`flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-5 py-4 ${i !== techStack.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div className="w-40 flex-shrink-0">
                  <span className="text-sm font-semibold text-slate-700">{t.layer}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {t.items.map((item) => (
                    <span key={item} className="text-xs font-medium text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* System Architecture */}
        <section className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
              <Network className="w-5.5 h-5.5 text-violet-700" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">System Architecture</h2>
          </div>
          <div className="space-y-3">
            {architectureLayers.map((layer, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <div className={`w-10 h-10 rounded-xl ${layer.color} flex items-center justify-center flex-shrink-0`}>
                  <layer.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-800 text-sm">{layer.label}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{layer.desc}</p>
                </div>
                {i < architectureLayers.length - 1 && (
                  <div className="hidden sm:block text-slate-300 text-xl">↓</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Workflow Diagram */}
        <section className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Workflow className="w-5.5 h-5.5 text-indigo-700" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Workflow Diagram</h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {workflowSteps.map((s, i) => (
                <div key={s.step} className="relative">
                  <div className="bg-indigo-50/50 rounded-xl border border-indigo-100 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                        {s.step}
                      </span>
                      <s.icon className="w-4 h-4 text-indigo-600" />
                    </div>
                    <h3 className="font-semibold text-slate-800 text-sm">{s.title}</h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{s.desc}</p>
                  </div>
                  {i < workflowSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 text-indigo-300 text-lg z-10">→</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Future Scope */}
        <section className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center">
              <Rocket className="w-5.5 h-5.5 text-rose-700" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Future Scope</h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {futureScope.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Rocket className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600 leading-relaxed">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Team Members */}
        <section className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Users className="w-5.5 h-5.5 text-emerald-700" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Team Members</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {teamMembers.map((member, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 text-sm">{member.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Acknowledgements */}
        <section className="animate-fade-in-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <Heart className="w-5.5 h-5.5 text-red-700" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Acknowledgements</h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
            <ul className="space-y-2.5">
              {acknowledgements.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Heart className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600 leading-relaxed">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Footer note */}
        <div className="text-center py-6">
          <div className="inline-flex items-center gap-2 text-sm text-slate-400">
            <Droplet className="w-4 h-4 text-brand-500" />
            FloodSafe — Community Flood Disaster Management Platform
          </div>
        </div>
      </div>
    </div>
  );
}
