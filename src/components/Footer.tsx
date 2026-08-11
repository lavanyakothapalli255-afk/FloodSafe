import { Link } from 'react-router-dom';
import { Droplet, Mail, Phone, Globe, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/30">
                <Droplet className="w-5 h-5 text-white" fill="white" />
              </div>
              <div>
                <span className="font-bold text-white text-lg">FloodSafe</span>
                <p className="text-xs text-slate-400">Community Flood Disaster Management System</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              A Community Service Project by Artificial Intelligence and Data Science students,
              built to help communities stay informed, prepared, and safe during flood emergencies.
            </p>
            <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Powered by live weather data & community reporting
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/flood-monitoring" className="hover:text-brand-400 transition-colors">Flood Monitoring</Link></li>
              <li><Link to="/safe-shelters" className="hover:text-brand-400 transition-colors">Safe Shelters</Link></li>
              <li><Link to="/alerts" className="hover:text-brand-400 transition-colors">Emergency Alerts</Link></li>
              <li><Link to="/emergency-contacts" className="hover:text-brand-400 transition-colors">Emergency Contacts</Link></li>
              <li><Link to="/community-reporting" className="hover:text-brand-400 transition-colors">Community Reports</Link></li>
              <li><Link to="/ai-assistant" className="hover:text-brand-400 transition-colors">AI Assistant</Link></li>
              <li><Link to="/flood-statistics" className="hover:text-brand-400 transition-colors">Flood Statistics</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wide">
              Emergency
            </h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-400" /> Police: 100</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-400" /> Ambulance: 102</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-400" /> Fire: 101</li>
              <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-brand-400" /> Disaster: 1070</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} FloodSafe. A Community Service Project (CSP) — AI & Data Science.
          </p>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" /> Open Data Source</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> floodsafe@csp.edu</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
