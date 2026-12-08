import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  Inbox,
  Clock,
  CheckCircle2,
  BookOpen,
  Briefcase,
  FileText,
  Users,
  Plus,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from 'recharts';
import { supabase } from '../../lib/supabase';
import { AdminBreadcrumb, LoadingSkeleton, StatusBadge } from '../../components/admin/AdminUI';

interface DashboardStats {
  totalEnquiries: number;
  newEnquiries: number;
  pendingEnquiries: number;
  convertedLeads: number;
  publishedArticles: number;
  totalServices: number;
  totalPages: number;
  adminUsers: number;
}

export function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<DashboardStats>({
    totalEnquiries: 0,
    newEnquiries: 0,
    pendingEnquiries: 0,
    convertedLeads: 0,
    publishedArticles: 0,
    totalServices: 0,
    totalPages: 0,
    adminUsers: 0,
  });
  const [byService, setByService] = useState<{ name: string; count: number }[]>([]);
  const [byCountry, setByCountry] = useState<{ name: string; count: number }[]>([]);
  const [monthlyTrend, setMonthlyTrend] = useState<{ month: string; enquiries: number; converted: number }[]>([]);
  const [recentEnquiries, setRecentEnquiries] = useState<any[]>([]);
  const [recentActivities, setRecentActivities] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      if (!supabase) {
        setLoading(false);
        return;
      }

      const [
        enqRes,
        artRes,
        srvRes,
        pageRes,
        usrRes,
        actRes,
      ] = await Promise.all([
        supabase.from('enquiries').select('*').order('submitted_at', { ascending: false }),
        supabase.from('articles').select('id', { count: 'exact', head: true }).eq('status', 'published').is('deleted_at', null),
        supabase.from('services').select('id', { count: 'exact', head: true }).is('deleted_at', null),
        supabase.from('pages').select('id', { count: 'exact', head: true }).is('deleted_at', null),
        supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('is_active', true),
        supabase.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(8),
      ]);

      const enquiries = enqRes.data || [];
      setStats({
        totalEnquiries: enquiries.length,
        newEnquiries: enquiries.filter((e) => e.status === 'New').length,
        pendingEnquiries: enquiries.filter((e) => ['Under Review', 'Contacted', 'In Discussion', 'Qualified'].includes(e.status)).length,
        convertedLeads: enquiries.filter((e) => e.status === 'Converted').length,
        publishedArticles: artRes.count ?? 0,
        totalServices: srvRes.count ?? 0,
        totalPages: pageRes.count ?? 0,
        adminUsers: usrRes.count ?? 0,
      });

      // Aggregate by service
      const srvMap = new Map<string, number>();
      const countryMap = new Map<string, number>();
      const monthMap = new Map<string, { enquiries: number; converted: number }>();

      enquiries.forEach((e) => {
        srvMap.set(e.service_required || 'Other', (srvMap.get(e.service_required || 'Other') || 0) + 1);
        countryMap.set(e.country || 'Unknown', (countryMap.get(e.country || 'Unknown') || 0) + 1);
        const m = new Date(e.submitted_at).toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
        const cur = monthMap.get(m) || { enquiries: 0, converted: 0 };
        cur.enquiries += 1;
        if (e.status === 'Converted') cur.converted += 1;
        monthMap.set(m, cur);
      });

      setByService(Array.from(srvMap.entries()).map(([name, count]) => ({ name, count })).slice(0, 6));
      setByCountry(Array.from(countryMap.entries()).map(([name, count]) => ({ name, count })).slice(0, 6));
      setMonthlyTrend(Array.from(monthMap.entries()).map(([month, v]) => ({ month, ...v })).reverse());
      setRecentEnquiries(enquiries.slice(0, 5));
      setRecentActivities(actRes.data || []);
      setLoading(false);
    }

    load();
  }, []);

  if (loading) return <LoadingSkeleton rows={6} />;

  const kpis = [
    { label: 'Total Enquiries', value: stats.totalEnquiries, icon: MessageSquare, color: 'text-[#176B9B]' },
    { label: 'New Enquiries', value: stats.newEnquiries, icon: Inbox, color: 'text-blue-600' },
    { label: 'Pending Pipeline', value: stats.pendingEnquiries, icon: Clock, color: 'text-amber-600' },
    { label: 'Converted Leads', value: stats.convertedLeads, icon: CheckCircle2, color: 'text-emerald-600' },
    { label: 'Published Articles', value: stats.publishedArticles, icon: BookOpen, color: 'text-[#16A6A0]' },
    { label: 'Total Services', value: stats.totalServices, icon: Briefcase, color: 'text-[#142D45]' },
    { label: 'Website Pages', value: stats.totalPages, icon: FileText, color: 'text-[#176B9B]' },
    { label: 'Admin Users', value: stats.adminUsers, icon: Users, color: 'text-[#142D45]' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Overview' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            Executive Dashboard
          </h1>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2">
          <Link
            to="/admin/pages/create"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white border border-[#E5EAF0] hover:border-[#176B9B] text-[#142D45] rounded-sm"
          >
            <Plus className="w-3.5 h-3.5" /> New Page
          </Link>
          <Link
            to="/admin/services/create"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white border border-[#E5EAF0] hover:border-[#176B9B] text-[#142D45] rounded-sm"
          >
            <Plus className="w-3.5 h-3.5" /> Add Service
          </Link>
          <Link
            to="/admin/articles/create"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#142D45] hover:bg-[#176B9B] text-white rounded-sm"
          >
            <Plus className="w-3.5 h-3.5" /> Publish Article
          </Link>
          <Link
            to="/admin/enquiries"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#16A6A0] hover:bg-[#13918c] text-[#0E2032] rounded-sm"
          >
            View Enquiries
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white border border-[#E5EAF0] rounded-sm p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#687787]">{kpi.label}</span>
                <Icon className={`w-4 h-4 ${kpi.color}`} />
              </div>
              <div className="font-heading text-2xl font-extrabold text-[#142D45] mt-2">
                {kpi.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E5EAF0] rounded-sm p-6">
          <h2 className="font-heading text-sm font-bold text-[#142D45] mb-4">
            Monthly Enquiries &amp; Conversions
          </h2>
          {monthlyTrend.length === 0 ? (
            <p className="text-xs text-[#687787] py-16 text-center">No enquiry data recorded yet.</p>
          ) : (
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="enquiries" stroke="#176B9B" strokeWidth={2} name="Enquiries" />
                  <Line type="monotone" dataKey="converted" stroke="#16A6A0" strokeWidth={2} name="Converted" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="bg-white border border-[#E5EAF0] rounded-sm p-6">
          <h2 className="font-heading text-sm font-bold text-[#142D45] mb-4">
            Enquiries by Service
          </h2>
          {byService.length === 0 ? (
            <p className="text-xs text-[#687787] py-16 text-center">No service enquiry breakdown yet.</p>
          ) : (
            <div className="h-60">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={byService}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5EAF0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#142D45" radius={[2, 2, 0, 0]} name="Enquiries" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Grid: Country Breakdown, Latest Enquiries & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-[#E5EAF0] rounded-sm p-6">
          <h2 className="font-heading text-sm font-bold text-[#142D45] mb-4">Top Countries</h2>
          {byCountry.length === 0 ? (
            <p className="text-xs text-[#687787]">No country data yet.</p>
          ) : (
            <ul className="space-y-3 text-sm">
              {byCountry.map((c) => (
                <li key={c.name} className="flex items-center justify-between">
                  <span className="text-[#1C2D3D]">{c.name}</span>
                  <span className="font-semibold text-[#176B9B]">{c.count}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white border border-[#E5EAF0] rounded-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">Latest Enquiries</h2>
            <Link to="/admin/enquiries" className="text-xs font-semibold text-[#176B9B]">
              View All
            </Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <p className="text-xs text-[#687787]">No enquiries submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {recentEnquiries.map((enq) => (
                <Link
                  key={enq.id}
                  to={`/admin/enquiries/${enq.id}`}
                  className="block p-3 border border-[#E5EAF0] rounded-sm hover:border-[#176B9B] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#142D45] truncate">{enq.company_name}</span>
                    <StatusBadge status={enq.status} />
                  </div>
                  <div className="text-[11px] text-[#687787] mt-1">
                    {enq.full_name} &middot; {enq.service_required}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white border border-[#E5EAF0] rounded-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">Recent Activity</h2>
            <Link to="/admin/activity-logs" className="text-xs font-semibold text-[#176B9B]">
              Logs
            </Link>
          </div>
          {recentActivities.length === 0 ? (
            <p className="text-xs text-[#687787]">No admin activity recorded yet.</p>
          ) : (
            <ul className="space-y-3 text-xs">
              {recentActivities.map((act) => (
                <li key={act.id} className="border-b border-[#E5EAF0] pb-2 last:border-0">
                  <div className="font-semibold text-[#142D45]">{act.action}</div>
                  <div className="text-[#687787] mt-0.5">
                    {act.actor_email || 'System'} &middot; {new Date(act.created_at).toLocaleString()}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
