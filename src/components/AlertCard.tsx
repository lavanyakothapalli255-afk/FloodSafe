import { AlertTriangle, Info, ShieldAlert, type LucideIcon } from 'lucide-react';

export interface AlertItem {
  id: string;
  level: 'warning' | 'caution' | 'info';
  title: string;
  message: string;
  icon?: LucideIcon;
}

const levelMeta = {
  warning: { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', label: 'Warning', labelBg: 'bg-red-100' },
  caution: { icon: ShieldAlert, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', label: 'Caution', labelBg: 'bg-amber-100' },
  info: { icon: Info, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', label: 'Notice', labelBg: 'bg-blue-100' },
};

export default function AlertCard({ alert, index = 0 }: { alert: AlertItem; index?: number }) {
  const meta = levelMeta[alert.level];
  const Icon = alert.icon ?? meta.icon;
  return (
    <div
      className={`rounded-2xl border ${meta.border} ${meta.bg} p-5 animate-fade-in-up`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl ${meta.labelBg} flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-5 h-5 ${meta.color}`} />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[10px] font-bold uppercase tracking-wide ${meta.color}`}>{meta.label}</span>
          </div>
          <h3 className="font-semibold text-slate-800 text-sm">{alert.title}</h3>
          <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{alert.message}</p>
        </div>
      </div>
    </div>
  );
}
