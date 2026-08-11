import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Droplet,
  Phone,
  Home,
  Activity,
  MapPin,
  AlertTriangle,
  Bot,
  Users,
  ClipboardCheck,
  Info,
  type LucideIcon,
} from 'lucide-react';

interface NavLink {
  to: string;
  label: string;
  icon: LucideIcon;
}

const navLinks: NavLink[] = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/flood-monitoring', label: 'Monitoring', icon: Activity },
  { to: '/safe-shelters', label: 'Shelters', icon: MapPin },
  { to: '/alerts', label: 'Alerts', icon: AlertTriangle },
  { to: '/emergency-contacts', label: 'Emergency', icon: Phone },
  { to: '/ai-assistant', label: 'AI Assistant', icon: Bot },
  { to: '/community-reporting', label: 'Reports', icon: Users },
  { to: '/emergency-checklist', label: 'Checklist', icon: ClipboardCheck },
  { to: '/about', label: 'About', icon: Info },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-sm' : 'bg-white/80 backdrop-blur-md'
      } border-b border-slate-200/60`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:scale-105 transition-transform">
              <Droplet className="w-5 h-5 text-white" fill="white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-slate-800 text-lg tracking-tight">FloodSafe</span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                Disaster Management
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  title={link.label}
                  className={`group relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'text-brand-700 bg-brand-50'
                      : 'text-slate-600 hover:text-brand-700 hover:bg-slate-50'
                  }`}
                >
                  <link.icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${active ? 'text-brand-600' : ''}`} />
                  {link.label}
                  {active && (
                    <span className="absolute -bottom-px left-2 right-2 h-0.5 rounded-full bg-brand-600" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center flex-shrink-0">
            <a
              href="tel:1070"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 text-red-700 font-semibold text-sm border border-red-200 hover:bg-red-100 transition-all hover:shadow-md"
            >
              <Phone className="w-4 h-4" />
              Emergency: 1070
            </a>
          </div>

          {/* Mobile/tablet hamburger */}
          <button
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-4 border-t border-slate-200/60 pt-3 animate-slide-down">
            <div className="flex flex-col gap-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {navLinks.map((link) => {
                const active = isActive(link.to);
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'text-brand-700 bg-brand-50'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <link.icon className={`w-4.5 h-4.5 ${active ? 'text-brand-600' : ''}`} />
                    {link.label}
                  </Link>
                );
              })}
              <a
                href="tel:1070"
                className="flex items-center gap-2.5 px-3 py-2.5 mt-2 rounded-lg bg-red-50 text-red-700 font-semibold text-sm border border-red-200"
              >
                <Phone className="w-4.5 h-4.5" />
                Emergency: 1070
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
