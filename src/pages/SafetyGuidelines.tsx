import { ShieldCheck } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { safetySections } from '@/data/safetyGuidelines';

export default function SafetyGuidelines() {
  return (
    <div>
      <PageHeader
        title="Safety Guidelines"
        subtitle="Essential flood safety information organised into three stages: before, during, and after a flood."
        icon={ShieldCheck}
        accent="from-amber-600 to-amber-800"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {safetySections.map((section, si) => (
          <section key={section.id}>
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-11 h-11 rounded-xl ${section.bg} border ${section.border} flex items-center justify-center`}>
                <section.icon className={`w-6 h-6 ${section.color}`} />
              </div>
              <div>
                <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">Stage {si + 1}</span>
                <h2 className={`text-xl font-bold ${section.color}`}>{section.title}</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.points.map((point, i) => (
                <div
                  key={point.title}
                  className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm hover:shadow-md transition-all animate-fade-in-up"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <span className={`flex-shrink-0 w-7 h-7 rounded-lg ${section.bg} ${section.color} flex items-center justify-center text-sm font-bold`}>
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-slate-800 text-sm">{point.title}</h3>
                      <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{point.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
