import { useEffect, useState, useRef } from 'react';
import {
  Users,
  MapPin,
  Droplet,
  Route,
  Zap,
  LifeBuoy,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
  Plus,
  User,
  Camera,
  Video,
  X,
  Image as ImageIcon,
  Filter,
} from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { fetchReports, submitReport, REPORT_CATEGORIES, type CommunityReport, type ReportCategory } from '@/lib/reports';
import { useLocation } from '@/context/LocationContext';

const roadConditions = ['Clear', 'Waterlogged', 'Closed', 'Damaged'];
const powerStatuses = ['Available', 'Partial', 'Cut Off'];

const categoryIcons: Record<ReportCategory, typeof Droplet> = {
  Flood: Droplet,
  Waterlogging: Droplet,
  'Damaged Roads': Route,
  'Fallen Trees': MapPin,
  'Power Failure': Zap,
  'Rescue Needed': LifeBuoy,
};

const categoryColors: Record<ReportCategory, string> = {
  Flood: 'bg-blue-50 text-blue-700 border-blue-200',
  Waterlogging: 'bg-cyan-50 text-cyan-700 border-cyan-200',
  'Damaged Roads': 'bg-amber-50 text-amber-700 border-amber-200',
  'Fallen Trees': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Power Failure': 'bg-orange-50 text-orange-700 border-orange-200',
  'Rescue Needed': 'bg-red-50 text-red-700 border-red-200',
};

export default function CommunityReporting() {
  const { location } = useLocation();
  const locationName = location.village ?? location.name;
  const [reports, setReports] = useState<CommunityReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [filterCat, setFilterCat] = useState<ReportCategory | 'All'>('All');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mediaPreview, setMediaPreview] = useState<string | null>(null);
  const [mediaName, setMediaName] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'photo' | 'video' | null>(null);

  const [form, setForm] = useState({
    village: '',
    water_level: '',
    road_condition: 'Clear',
    power_status: 'Available',
    needs_rescue: false,
    comments: '',
    reporter_name: '',
    category: 'Flood' as ReportCategory,
  });

  const loadReports = async () => {
    setLoading(true);
    const data = await fetchReports();
    setReports(data);
    setLoading(false);
  };

  useEffect(() => {
    loadReports();
  }, []);

  useEffect(() => {
    if (locationName) {
      setForm((prev) => ({ ...prev, village: locationName }));
    }
  }, [locationName]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMediaName(file.name);
    const isVideo = file.type.startsWith('video');
    setMediaType(isVideo ? 'video' : 'photo');
    const reader = new FileReader();
    reader.onload = () => setMediaPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const clearMedia = () => {
    setMediaPreview(null);
    setMediaName(null);
    setMediaType(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.village || !form.water_level) return;
    setSubmitting(true);
    setSuccess(false);
    const result = await submitReport({
      village: form.village,
      water_level: form.water_level,
      road_condition: form.road_condition,
      power_status: form.power_status,
      needs_rescue: form.needs_rescue,
      comments: form.comments || null,
      photo_url: mediaType === 'photo' ? mediaPreview : null,
      category: form.category,
      media_url: mediaType === 'video' ? mediaPreview : null,
      reporter_name: form.reporter_name || null,
    });
    if (result) {
      setReports((prev) => [result, ...prev]);
      setForm({
        village: locationName,
        water_level: '',
        road_condition: 'Clear',
        power_status: 'Available',
        needs_rescue: false,
        comments: '',
        reporter_name: '',
        category: 'Flood',
      });
      clearMedia();
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    }
    setSubmitting(false);
  };

  const filtered = filterCat === 'All' ? reports : reports.filter((r) => r.category === filterCat);

  return (
    <div>
      <PageHeader
        title="Community Reporting"
        subtitle="Report flood conditions in your area. Your reports help authorities and neighbours coordinate relief efforts."
        icon={Users}
        accent="from-amber-600 to-amber-800"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div>
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
              <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
                <Plus className="w-5 h-5 text-amber-600" /> Submit a Report
              </h2>

              {success && (
                <div className="mb-4 bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2 animate-fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <p className="text-sm text-emerald-700 font-medium">Report submitted successfully. Thank you!</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Category */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Category *</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {REPORT_CATEGORIES.map((cat) => {
                      const Icon = categoryIcons[cat];
                      const active = form.category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setForm({ ...form, category: cat, needs_rescue: cat === 'Rescue Needed' ? true : form.needs_rescue })}
                          className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border transition-all ${
                            active ? categoryColors[cat] + ' ring-2 ring-offset-1 ring-current/20' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Village */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-slate-400" /> Village / Area *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.village}
                    onChange={(e) => setForm({ ...form, village: e.target.value })}
                    placeholder="e.g. Amalapuram"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-400"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">Auto-filled from your selected location.</p>
                </div>

                {/* Water Level */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Droplet className="w-4 h-4 text-slate-400" /> Current Water Level *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.water_level}
                    onChange={(e) => setForm({ ...form, water_level: e.target.value })}
                    placeholder="e.g. Knee-deep, Above 3ft, Receding"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-400"
                  />
                </div>

                {/* Road Condition */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Route className="w-4 h-4 text-slate-400" /> Road Condition
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {roadConditions.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setForm({ ...form, road_condition: c })}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          form.road_condition === c
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Power Status */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-slate-400" /> Power Supply Status
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {powerStatuses.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setForm({ ...form, power_status: p })}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                          form.power_status === p
                            ? 'bg-amber-600 text-white'
                            : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Photo / Video upload */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 block">Photo / Video (optional)</label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,video/*"
                    onChange={handleFile}
                    className="hidden"
                  />
                  {mediaPreview ? (
                    <div className="relative rounded-xl border border-slate-200 overflow-hidden">
                      {mediaType === 'video' ? (
                        <video src={mediaPreview} controls className="w-full max-h-48 object-cover" />
                      ) : (
                        <img src={mediaPreview} alt="Preview" className="w-full max-h-48 object-cover" />
                      )}
                      <button
                        type="button"
                        onClick={clearMedia}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <p className="absolute bottom-2 left-2 text-xs text-white bg-black/60 px-2 py-0.5 rounded-full flex items-center gap-1">
                        {mediaType === 'video' ? <Video className="w-3 h-3" /> : <Camera className="w-3 h-3" />}
                        {mediaName}
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-slate-200 rounded-xl py-6 flex flex-col items-center gap-2 text-slate-400 hover:border-amber-300 hover:bg-amber-50/30 transition-colors"
                    >
                      <div className="flex gap-2">
                        <Camera className="w-6 h-6" />
                        <Video className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-medium">Tap to upload a photo or video</span>
                    </button>
                  )}
                </div>

                {/* Need Rescue */}
                <div>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, needs_rescue: !form.needs_rescue })}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all ${
                      form.needs_rescue
                        ? 'border-red-400 bg-red-50'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <LifeBuoy className={`w-5 h-5 ${form.needs_rescue ? 'text-red-600' : 'text-slate-400'}`} />
                      Need Rescue?
                    </span>
                    <span className={`relative w-11 h-6 rounded-full transition-colors ${form.needs_rescue ? 'bg-red-500' : 'bg-slate-300'}`}>
                      <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform ${form.needs_rescue ? 'translate-x-5' : ''}`} />
                    </span>
                  </button>
                </div>

                {/* Reporter Name */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-slate-400" /> Your Name (optional)
                  </label>
                  <input
                    type="text"
                    value={form.reporter_name}
                    onChange={(e) => setForm({ ...form, reporter_name: e.target.value })}
                    placeholder="e.g. Ramesh K."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-400"
                  />
                </div>

                {/* Comments */}
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-slate-400" /> Additional Comments
                  </label>
                  <textarea
                    value={form.comments}
                    onChange={(e) => setForm({ ...form, comments: e.target.value })}
                    rows={3}
                    placeholder="Describe the situation in your area..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-amber-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-700 disabled:opacity-50 transition-colors"
                >
                  {submitting ? <Loader2 className="w-4.5 h-4.5 animate-spin" /> : <Send className="w-4.5 h-4.5" />}
                  {submitting ? 'Submitting...' : 'Submit Report'}
                </button>
              </form>
            </div>
          </div>

          {/* Reports list */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-600" /> Recent Reports
                {reports.length > 0 && <span className="text-sm font-normal text-slate-400">({reports.length})</span>}
              </h2>
            </div>

            {/* Filter */}
            <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1">
              <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
              {(['All', ...REPORT_CATEGORIES] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCat(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    filterCat === cat
                      ? 'bg-amber-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="skeleton rounded-2xl h-32" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center shadow-sm">
                <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-sm text-slate-500">No community reports yet{filterCat !== 'All' ? ` in ${filterCat}` : ''}.</p>
                <p className="text-xs text-slate-400 mt-1">Be the first to report flood conditions in your area.</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[700px] overflow-y-auto pr-1">
                {filtered.map((report, i) => (
                  <div key={report.id} className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm animate-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                        <MapPin className="w-4 h-4 text-amber-500" /> {report.village}
                      </span>
                      {report.category && (
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border ${categoryColors[report.category]}`}>
                          {report.category}
                        </span>
                      )}
                    </div>

                    {/* Media preview */}
                    {report.media_url && (
                      <video src={report.media_url} controls className="w-full max-h-40 object-cover rounded-xl mb-3" />
                    )}
                    {report.photo_url && !report.media_url && (
                      <img src={report.photo_url} alt="Report" className="w-full max-h-40 object-cover rounded-xl mb-3" />
                    )}

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Droplet className="w-3.5 h-3.5 text-blue-400" />
                        <span className="font-medium text-slate-600">Water:</span> {report.water_level}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Route className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-medium text-slate-600">Road:</span> {report.road_condition}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Zap className="w-3.5 h-3.5 text-amber-400" />
                        <span className="font-medium text-slate-600">Power:</span> {report.power_status}
                      </div>
                      {report.reporter_name && (
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          {report.reporter_name}
                        </div>
                      )}
                    </div>
                    {report.needs_rescue && (
                      <div className="mt-2 flex items-center gap-1.5 text-xs text-red-600 font-bold">
                        <LifeBuoy className="w-3.5 h-3.5" /> RESCUE NEEDED — Call 1070 immediately
                      </div>
                    )}
                    {report.comments && (
                      <p className="text-xs text-slate-400 mt-3 italic bg-slate-50 rounded-lg p-2.5">"{report.comments}"</p>
                    )}
                    <p className="text-[10px] text-slate-400 mt-3">{new Date(report.created_at).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
