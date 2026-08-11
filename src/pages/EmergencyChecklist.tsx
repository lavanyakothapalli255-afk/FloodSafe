import { useEffect, useState } from 'react';
import { ClipboardCheck, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { checklistItems } from '@/data/checklist';

const STORAGE_KEY = 'floodsafe-checklist';

export default function EmergencyChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const reset = () => {
    setChecked({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const completedCount = Object.values(checked).filter(Boolean).length;
  const total = checklistItems.length;
  const progress = Math.round((completedCount / total) * 100);

  return (
    <div>
      <PageHeader
        title="Emergency Checklist"
        subtitle="Prepare your flood emergency kit. Tick off each item as you pack it. Your progress is saved on this device."
        icon={ClipboardCheck}
        accent="from-indigo-600 to-indigo-800"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm mb-6">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-bold text-slate-800">Your Preparedness</h2>
              <p className="text-sm text-slate-500">{completedCount} of {total} items packed</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-indigo-600">{progress}%</span>
            </div>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          {completedCount === total && (
            <p className="mt-3 text-sm font-medium text-emerald-600 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Your emergency kit is fully packed. Stay safe!
            </p>
          )}
          {completedCount > 0 && (
            <button
              onClick={reset}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset checklist
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {checklistItems.map((item, i) => {
            const isChecked = !!checked[item.id];
            return (
              <button
                key={item.id}
                onClick={() => toggle(item.id)}
                className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all animate-fade-in-up ${
                  isChecked
                    ? 'bg-emerald-50 border-emerald-200'
                    : 'bg-white border-slate-200/80 hover:border-indigo-200 hover:bg-indigo-50/50'
                }`}
                style={{ animationDelay: `${i * 40}ms` }}
              >
                {isChecked ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                ) : (
                  <Circle className="w-6 h-6 text-slate-300 flex-shrink-0" />
                )}
                <item.icon className={`w-5 h-5 flex-shrink-0 ${isChecked ? 'text-emerald-500' : 'text-slate-400'}`} />
                <span className={`text-sm font-medium ${isChecked ? 'text-emerald-700 line-through' : 'text-slate-700'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
