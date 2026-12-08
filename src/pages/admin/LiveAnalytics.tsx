import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Eye, Monitor, Smartphone, ExternalLink, RefreshCw } from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { apiFetch } from '../../lib/api';
import { AdminBreadcrumb, LoadingSkeleton } from '../../components/admin/AdminUI';

interface AnalyticsEvent {
  id: string;
  path: string;
  referrer: string;
  device: 'Desktop' | 'Mobile';
  created_at: string;
}

export function LiveAnalyticsPage() {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [gaId, setGaId] = useState('');
  const [gaEmbedUrl, setGaEmbedUrl] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const { data } = await apiFetch<{
      events: AnalyticsEvent[];
      ga_measurement_id: string;
      ga_embed_url: string;
    }>('/api/admin/analytics');
    if (data) {
      setEvents(data.events || []);
      setGaId(data.ga_measurement_id || '');
      setGaEmbedUrl(data.ga_embed_url || '');
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingSkeleton rows={6} />;

  const todayStr = new Date().toISOString().slice(0, 10);
  const viewsToday = events.filter((e) => e.created_at.startsWith(todayStr)).length;
  const mobileCount = events.filter((e) => e.device === 'Mobile').length;
  const desktopCount = events.length - mobileCount;

  const dayMap = new Map<string, number>();
  const pageMap = new Map<string, number>();
  const refMap = new Map<string, number>();

  events.forEach((e) => {
    const day = new Date(e.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    dayMap.set(day, (dayMap.get(day) || 0) + 1);
    pageMap.set(e.path || '/', (pageMap.get(e.path || '/') || 0) + 1);
    refMap.set(e.referrer || 'Direct', (refMap.get(e.referrer || 'Direct') || 0) + 1);
  });

  const dailyTrend = Array.from(dayMap.entries()).map(([date, views]) => ({ date, views })).reverse().slice(-14);
  const topPages = Array.from(pageMap.entries())
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 7);
  const topReferrers = Array.from(refMap.entries())
    .map(([referrer, views]) => ({ referrer, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Live Analytics' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            Live Website &amp; Google Analytics
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-[#E5EAF0] hover:border-[#176B9B] rounded-sm"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </button>
          <a
            href="https://analytics.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#142D45] hover:bg-[#176B9B] text-white rounded-sm"
          >
            Open Google Analytics <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E5EAF0] rounded-sm p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#687787]">
            <span>Total Tracked Views</span>
            <Eye className="w-4 h-4 text-[#176B9B]" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-[#142D45] mt-2">{events.length}</div>
        </div>

        <div className="bg-white border border-[#E5EAF0] rounded-sm p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#687787]">
            <span>Pageviews Today</span>
            <Activity className="w-4 h-4 text-[#16A6A0]" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-[#142D45] mt-2">{viewsToday}</div>
        </div>

        <div className="bg-white border border-[#E5EAF0] rounded-sm p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#687787]">
            <span>Desktop / Mobile</span>
            <div className="flex gap-1 text-[#142D45]">
              <Monitor className="w-4 h-4" />
              <Smartphone className="w-4 h-4 text-[#16A6A0]" />
            </div>
          </div>
          <div className="font-heading text-xl font-extrabold text-[#142D45] mt-2">
            {desktopCount} / {mobileCount}
          </div>
        </div>

        <div className="bg-white border border-[#E5EAF0] rounded-sm p-5">
          <div className="text-xs font-semibold text-[#687787]">GA4 Measurement ID</div>
          <div className="font-heading text-lg font-extrabold text-[#176B9B] mt-2 truncate">
            {gaId || 'Not Configured'}
          </div>
          <Link to="/admin/settings" className="text-[11px] text-[#16A6A0] hover:underline">
            Configure in Settings
          </Link>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E5EAF0] rounded-sm p-6">
          <h2 className="font-heading text-sm font-bold text-[#142D45] mb-4">Daily Pageviews</h2>
          {dailyTrend.length === 0 ? (
            <p className="text-xs text-[#687787] py-16 text-center">Visit public pages to see live traffic here.</p>
          ) : (
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="views" stroke="#176B9B" fill="#176B9B" fillOpacity={0.15} name="Pageviews" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="bg-white border border-[#E5EAF0] rounded-sm p-6">
          <h2 className="font-heading text-sm font-bold text-[#142D45] mb-4">Top Visited Pages</h2>
          {topPages.length === 0 ? (
            <p className="text-xs text-[#687787] py-16 text-center">No pageview data yet.</p>
          ) : (
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topPages} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 11 }} />
                  <YAxis type="category" dataKey="path" width={130} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="views" fill="#16A6A0" radius={[0, 2, 2, 0]} name="Views" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Referrers & GA4 Looker Studio Live Embed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white border border-[#E5EAF0] rounded-sm p-6">
          <h2 className="font-heading text-sm font-bold text-[#142D45] mb-4">Traffic Sources</h2>
          {topReferrers.length === 0 ? (
            <p className="text-xs text-[#687787]">No referrer data yet.</p>
          ) : (
            <ul className="space-y-3 text-xs">
              {topReferrers.map((r) => (
                <li key={r.referrer} className="flex items-center justify-between border-b border-[#E5EAF0] pb-2 last:border-0">
                  <span className="truncate text-[#1C2D3D] max-w-[200px]">{r.referrer}</span>
                  <span className="font-bold text-[#176B9B]">{r.views}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-8 bg-white border border-[#E5EAF0] rounded-sm p-6">
          <h2 className="font-heading text-sm font-bold text-[#142D45] mb-2">
            Google Analytics 4 Live Report (Looker Studio Embed)
          </h2>
          {gaEmbedUrl ? (
            <iframe
              src={gaEmbedUrl}
              title="Google Analytics Live Report"
              className="w-full h-[460px] border border-[#E5EAF0] rounded-sm mt-3"
              allowFullScreen
            />
          ) : (
            <div className="bg-[#F5F7FA] border border-[#E5EAF0] rounded-sm p-6 mt-3 text-xs text-[#687787] space-y-2">
              <p className="font-semibold text-[#142D45]">
                GA4 Tracking Tag is active ({gaId || 'configure ID in Settings'}).
              </p>
              <p>
                To embed your full Google Analytics 4 charts directly inside this panel, create a free report in{' '}
                <a href="https://lookerstudio.google.com/" target="_blank" rel="noopener noreferrer" className="text-[#176B9B] underline">
                  Google Looker Studio
                </a>{' '}
                connected to your GA4 property, enable embedding, and paste the Embed URL into{' '}
                <Link to="/admin/settings" className="text-[#176B9B] underline">Website Settings</Link>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
