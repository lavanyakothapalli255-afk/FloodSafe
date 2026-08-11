import { Link } from 'react-router-dom';
import { Droplet, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-6">
          <Droplet className="w-8 h-8 text-blue-500" />
        </div>
        <h1 className="text-4xl font-bold text-slate-800">Page Not Found</h1>
        <p className="mt-3 text-slate-500">
          The page you are looking for may have been moved or no longer exists.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition-colors"
        >
          <Home className="w-4.5 h-4.5" /> Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
