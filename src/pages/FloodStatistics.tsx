import {
  BarChart3,
  Users,
  Home,
  TrendingUp,
  ShieldCheck,
  Droplet,
  AlertCircle,
  CheckCircle2,
  Activity,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';

const historicalFloods = [
  { year: '2019', event: 'Godavari River Flood', affected: '2.5 lakh people', villages: '420 villages', severity: 'Severe' },
  { year: '2020', event: 'Cyclone Nivar Floods', affected: '1.8 lakh people', villages: '310 villages', severity: 'Moderate' },
  { year: '2021', event: 'Monsoon Heavy Rainfall', affected: '3.2 lakh people', villages: '560 villages', severity: 'Severe' },
  { year: '2022', event: 'Cyclone Asani Floods', affected: '1.1 lakh people', villages: '180 villages', severity: 'Moderate' },
  { year: '2023', event: 'Seasonal River Overflow', affected: '0.9 lakh people', villages: '145 villages', severity: 'Low' },
];

const preparednessTips = [
  'Keep an emergency kit ready with water, food, medicines, and documents at all times.',
  'Know your evacuation route and the nearest shelter before a flood occurs.',
  'Store important documents in waterproof containers and keep digital backups.',
  'Maintain a battery-powered radio to receive updates during power outages.',
  'Keep emergency contacts saved on your phone and written on paper.',
  'Identify vulnerable neighbours who may need help during evacuation.',
];

const readinessMetrics = [
  { label: 'Emergency Kit', value: 75, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Evacuation Plan', value: 60, icon: ShieldCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Document Safety', value: 80, icon: ShieldCheck, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { label: 'Community Awareness', value: 55, icon: Users, color: 'text-amber-600', bg: 'bg-amber-50' },
];

export default function FloodStatistics() {
  const avgReadiness = Math.round(
    readinessMetrics.reduce((sum, m) => sum + m.value, 0) / readinessMetrics.length
  );

  return (
    <div>
      <PageHeader
        title="Flood Statistics & Preparedness"
        subtitle="Historical flood data, community impact, and preparedness metrics to help you understand and prepare for flood risks."
        icon={BarChart3}
        accent="from-slate-700 to-slate-900"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Key Stats */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-brand-600" /> Key Impact Statistics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'People Affected (5yr)', value: '9.5L+', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Villages Affected', value: '1,615', icon: Home, color: 'text-amber-600', bg: 'bg-amber-50' },
              { label: 'Major Flood Events', value: '5', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
              { label: 'Avg. Readiness Score', value: `${avgReadiness}%`, icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            ].map((stat, i) => (
              <div key={stat.label} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-all animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5.5 h-5.5 ${stat.color}`} />
                </div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-slate-800">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Historical Floods Table */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
            <Droplet className="w-5 h-5 text-brand-600" /> Historical Flood Records
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
                  <tr>
                    <th className="text-left px-5 py-3 font-medium">Year</th>
                    <th className="text-left px-5 py-3 font-medium">Event</th>
                    <th className="text-left px-5 py-3 font-medium">People Affected</th>
                    <th className="text-left px-5 py-3 font-medium hidden sm:table-cell">Villages</th>
                    <th className="text-left px-5 py-3 font-medium">Severity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {historicalFloods.map((flood, i) => (
                    <tr key={flood.year} className="hover:bg-slate-50/50 transition-colors animate-fade-in" style={{ animationDelay: `${i * 50}ms` }}>
                      <td className="px-5 py-3.5 font-semibold text-slate-700">{flood.year}</td>
                      <td className="px-5 py-3.5 text-slate-600">{flood.event}</td>
                      <td className="px-5 py-3.5 text-slate-600">{flood.affected}</td>
                      <td className="px-5 py-3.5 text-slate-600 hidden sm:table-cell">{flood.villages}</td>
                      <td className="px-5 py-3.5">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          flood.severity === 'Severe' ? 'bg-red-100 text-red-700' :
                          flood.severity === 'Moderate' ? 'bg-amber-100 text-amber-700' :
                          'bg-emerald-100 text-emerald-700'
                        }`}>
                          {flood.severity}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Emergency Readiness Score */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
            <Activity className="w-5 h-5 text-brand-600" /> Emergency Readiness Score
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-sm text-slate-500">Overall Community Readiness</p>
                <p className="text-3xl font-bold text-slate-800">{avgReadiness}%</p>
              </div>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${avgReadiness >= 70 ? 'bg-emerald-50' : avgReadiness >= 50 ? 'bg-amber-50' : 'bg-red-50'}`}>
                <ShieldCheck className={`w-8 h-8 ${avgReadiness >= 70 ? 'text-emerald-600' : avgReadiness >= 50 ? 'text-amber-600' : 'text-red-600'}`} />
              </div>
            </div>
            <div className="space-y-4">
              {readinessMetrics.map((metric, i) => (
                <div key={metric.label} className="animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
                      <metric.icon className={`w-4 h-4 ${metric.color}`} /> {metric.label}
                    </span>
                    <span className="text-sm font-bold text-slate-700">{metric.value}%</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-brand-400 to-brand-600 rounded-full transition-all duration-700" style={{ width: `${metric.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Preparedness Tips */}
        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-brand-600" /> Preparedness Tips
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {preparednessTips.map((tip, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-all animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{tip}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
