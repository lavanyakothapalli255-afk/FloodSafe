import { type LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  accent?: string;
}

export default function PageHeader({ title, subtitle, icon: Icon, accent = 'from-brand-600 to-brand-800' }: PageHeaderProps) {
  return (
    <div className={`bg-gradient-to-br ${accent} text-white relative overflow-hidden`}>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, white 1px, transparent 1px), radial-gradient(circle at 80% 70%, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex items-center gap-4 animate-fade-in-up">
          {Icon && (
            <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center ring-1 ring-white/20">
              <Icon className="w-7 h-7" />
            </div>
          )}
          <div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">{title}</h1>
            {subtitle && (
              <p className="mt-2 text-white/80 text-sm sm:text-base max-w-2xl leading-relaxed">{subtitle}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
