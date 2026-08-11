import { supabase } from './supabase';

export type ReportCategory =
  | 'Flood'
  | 'Waterlogging'
  | 'Damaged Roads'
  | 'Fallen Trees'
  | 'Power Failure'
  | 'Rescue Needed';

export const REPORT_CATEGORIES: ReportCategory[] = [
  'Flood',
  'Waterlogging',
  'Damaged Roads',
  'Fallen Trees',
  'Power Failure',
  'Rescue Needed',
];

export interface CommunityReport {
  id: string;
  village: string;
  water_level: string;
  road_condition: string;
  power_status: string;
  needs_rescue: boolean;
  comments: string | null;
  photo_url: string | null;
  category: ReportCategory | null;
  media_url: string | null;
  reporter_name: string | null;
  created_at: string;
}

const STORAGE_KEY = 'floodsafe_reports';

function readLocal(): CommunityReport[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CommunityReport[]) : [];
  } catch {
    return [];
  }
}

function writeLocal(reports: CommunityReport[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  } catch {
    // ignore
  }
}

export async function fetchReports(): Promise<CommunityReport[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('community_reports')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error && data) return data as CommunityReport[];
  }
  return readLocal().sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function fetchReportsByLocation(village: string): Promise<CommunityReport[]> {
  const all = await fetchReports();
  if (!village) return all;
  const v = village.toLowerCase();
  return all.filter((r) => r.village.toLowerCase().includes(v) || v.includes(r.village.toLowerCase()));
}

export async function submitReport(
  report: Omit<CommunityReport, 'id' | 'created_at'>
): Promise<CommunityReport | null> {
  if (supabase) {
    const { data, error } = await supabase
      .from('community_reports')
      .insert(report)
      .select()
      .maybeSingle();
    if (!error && data) return data as CommunityReport;
  }
  const local: CommunityReport = {
    ...report,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  const all = readLocal();
  all.unshift(local);
  writeLocal(all);
  return local;
}
