import { ShieldAlert, ShieldCheck, Shield } from 'lucide-react';
import type { FloodRisk } from '@/lib/weather';

export default function FloodRiskGauge({ risk }: { risk: FloodRisk }) {
  const levelMap = {
    low: { pct: 25, icon: ShieldCheck, bar: 'from-emerald-400 to-emerald-500', text: 'text-emerald-600' },
    moderate: { pct: 60, icon: Shield, bar: 'from-amber-400 to-amber-500', text: 'text-amber-600' },
    high: { pct: 95, icon: ShieldAlert, bar: 'from-red-400 to-red-500', text: 'text-red-600' },
  };
  const meta = levelMap[risk.level];
  const Icon = meta.icon;

  return (
    <div className={`rounded-2xl border-2 ${risk.border} ${risk.bg} p-6`}>
      <div className="flex items-center gap-3">
        <div className={`w-12 h-12 rounded-xl bg-white/60 flex items-center justify-center ${risk.level === 'high' ? 'pulse-ring' : ''}`}>
          <Icon className={`w-6 h-6 ${risk.color}`} />
        </div>
        <div>
          <h3 className={`text-2xl font-bold ${risk.color}`}>{risk.title}</h3>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">Flood Risk Assessment</p>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="mt-5">
        <div className="flex justify-between text-xs text-slate-500 mb-1.5">
          <span>Risk Level</span>
          <span className={meta.text}>{meta.pct}%</span>
        </div>
        <div className="h-3 bg-white/60 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${meta.bar} rounded-full transition-all duration-700`}
            style={{ width: `${meta.pct}%` }}
          />
        </div>
      </div>

      <p className="mt-5 text-sm text-slate-700 leading-relaxed">{risk.explanation}</p>

      <div className="mt-5 pt-4 border-t border-slate-200/60">
        <p className="text-xs text-slate-500 uppercase tracking-wide font-medium mb-2.5">Risk Scale</p>
        <div className="flex flex-col gap-1.5 text-xs">
          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Low — Conditions stable</span>
          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Moderate — Rainfall expected</span>
          <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> High — Evacuate if needed</span>
        </div>
      </div>
    </div>
  );
}
