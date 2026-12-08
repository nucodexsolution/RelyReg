import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Download, Eye, ArrowLeft, Send } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { logAdminActivity } from '../../lib/cms';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import {
  AdminBreadcrumb,
  EmptyState,
  LoadingSkeleton,
  SearchBar,
  StatusBadge,
} from '../../components/admin/AdminUI';

const leadStatuses = [
  'New',
  'Under Review',
  'Contacted',
  'In Discussion',
  'Qualified',
  'Converted',
  'Closed / Lost',
];

const priorities = ['Low', 'Medium', 'High', 'Urgent'];

export function EnquiriesList() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const { notify } = useToast();

  useEffect(() => {
    if (!supabase) return setLoading(false);
    supabase
      .from('enquiries')
      .select('*, profiles(full_name)')
      .order('submitted_at', { ascending: false })
      .then(({ data, error }) => {
        if (error) notify('error', error.message);
        setItems(data || []);
        setLoading(false);
      });
  }, []);

  const filtered = items.filter((e) => {
    const matchesStatus = statusFilter === 'All' || e.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || e.priority === priorityFilter;
    const q = search.toLowerCase();
    const matchesQuery =
      !q ||
      e.full_name.toLowerCase().includes(q) ||
      e.company_name.toLowerCase().includes(q) ||
      e.business_email.toLowerCase().includes(q) ||
      (e.country || '').toLowerCase().includes(q);
    return matchesStatus && matchesPriority && matchesQuery;
  });

  const exportCsv = () => {
    const headers = ['Reference', 'Name', 'Company', 'Email', 'Phone', 'Country', 'Service', 'Status', 'Priority', 'Submitted'];
    const rows = filtered.map((e) => [
      e.reference_code,
      e.full_name,
      e.company_name,
      e.business_email,
      e.phone_number,
      e.country,
      e.service_required,
      e.status,
      e.priority,
      e.submitted_at,
    ]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `relyreg-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Enquiries & Leads' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            Enquiry &amp; Lead Management
          </h1>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={filtered.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#E5EAF0] hover:border-[#176B9B] text-xs font-semibold text-[#142D45] rounded-sm disabled:opacity-50"
        >
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Search name, company, email..." />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-white border border-[#E5EAF0] rounded-sm"
        >
          <option value="All">All Statuses</option>
          {leadStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="px-3 py-2 text-xs bg-white border border-[#E5EAF0] rounded-sm"
        >
          <option value="All">All Priorities</option>
          {priorities.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
      </div>

      {loading ? (
        <LoadingSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No Enquiries Found"
          description="Submitted consultation and contact form enquiries will appear here."
        />
      ) : (
        <div className="bg-white border border-[#E5EAF0] rounded-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FA] border-b border-[#E5EAF0] text-xs uppercase text-[#687787]">
              <tr>
                <th className="px-4 py-3.5 font-semibold">Ref</th>
                <th className="px-4 py-3.5 font-semibold">Contact &amp; Company</th>
                <th className="px-4 py-3.5 font-semibold">Country</th>
                <th className="px-4 py-3.5 font-semibold">Service</th>
                <th className="px-4 py-3.5 font-semibold">Status</th>
                <th className="px-4 py-3.5 font-semibold">Priority</th>
                <th className="px-4 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF0]">
              {filtered.map((enq) => (
                <tr key={enq.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3.5 text-xs font-mono text-[#687787]">{enq.reference_code}</td>
                  <td className="px-4 py-3.5">
                    <div className="font-semibold text-[#142D45]">{enq.full_name}</div>
                    <div className="text-xs text-[#687787]">{enq.company_name}</div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#1C2D3D]">{enq.country}</td>
                  <td className="px-4 py-3.5 text-xs font-medium text-[#176B9B]">{enq.service_required}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={enq.status} /></td>
                  <td className="px-4 py-3.5"><StatusBadge status={enq.priority} /></td>
                  <td className="px-4 py-3.5 text-right">
                    <Link
                      to={`/admin/enquiries/${enq.id}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]"
                    >
                      <Eye className="w-3.5 h-3.5" /> Manage
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export function EnquiryDetail() {
  const { id } = useParams<{ id: string }>();
  const { profile } = useAuth();
  const { notify } = useToast();

  const [enquiry, setEnquiry] = useState<any>(null);
  const [notes, setNotes] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [noteText, setNoteText] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    if (!supabase || !id) return setLoading(false);
    const [eRes, nRes, aRes, sRes] = await Promise.all([
      supabase.from('enquiries').select('*').eq('id', id).single(),
      supabase.from('enquiry_notes').select('*, profiles(full_name)').eq('enquiry_id', id).order('created_at', { ascending: false }),
      supabase.from('enquiry_activities').select('*').eq('enquiry_id', id).order('created_at', { ascending: false }),
      supabase.from('profiles').select('id, full_name').eq('is_active', true),
    ]);
    setEnquiry(eRes.data);
    setNotes(nRes.data || []);
    setActivities(aRes.data || []);
    setStaff(sRes.data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [id]);

  const updateEnquiryField = async (patch: Record<string, unknown>, actionLabel: string) => {
    if (!supabase || !id) return;
    const { error } = await supabase.from('enquiries').update(patch).eq('id', id);
    if (error) return notify('error', error.message);

    await supabase.from('enquiry_activities').insert({
      enquiry_id: id,
      actor_id: profile?.id ?? null,
      action: actionLabel,
      details: patch,
    });
    await logAdminActivity(actionLabel, 'enquiry', id, patch);
    notify('success', 'Enquiry updated.');
    load();
  };

  const addNote = async () => {
    if (!supabase || !id || !noteText.trim()) return;
    const { error } = await supabase.from('enquiry_notes').insert({
      enquiry_id: id,
      author_id: profile?.id ?? null,
      note: noteText.trim(),
    });
    if (error) return notify('error', error.message);
    await supabase.from('enquiry_activities').insert({
      enquiry_id: id,
      actor_id: profile?.id ?? null,
      action: 'Internal Note Added',
    });
    setNoteText('');
    notify('success', 'Internal note saved.');
    load();
  };

  if (loading) return <LoadingSkeleton />;
  if (!enquiry) return <EmptyState title="Enquiry Not Found" description="This record could not be loaded." />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: 'Enquiries', to: '/admin/enquiries' }, { label: enquiry.reference_code }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            {enquiry.company_name} &mdash; {enquiry.full_name}
          </h1>
        </div>
        <Link to="/admin/enquiries" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B9B]">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Enquiries
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">Submission Details</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div><span className="text-[#687787] block">Email</span><span className="font-semibold">{enquiry.business_email}</span></div>
              <div><span className="text-[#687787] block">Phone</span><span className="font-semibold">{enquiry.phone_number}</span></div>
              <div><span className="text-[#687787] block">Country</span><span className="font-semibold">{enquiry.country}</span></div>
              <div><span className="text-[#687787] block">Service</span><span className="font-semibold text-[#176B9B]">{enquiry.service_required}</span></div>
              <div><span className="text-[#687787] block">Product Type</span><span className="font-semibold">{enquiry.product_type || '—'}</span></div>
              <div><span className="text-[#687787] block">Source</span><span className="font-semibold">{enquiry.source}</span></div>
            </div>
            <div className="pt-4 border-t border-[#E5EAF0]">
              <span className="text-xs text-[#687787] block mb-1">Enquiry Message</span>
              <p className="text-sm text-[#1C2D3D] leading-relaxed whitespace-pre-wrap">{enquiry.message}</p>
            </div>
          </div>

          {/* Internal Notes */}
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">Internal Team Notes (Private)</h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Add internal review note..."
                className="flex-1 px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
              />
              <button
                type="button"
                onClick={addNote}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#142D45] text-white text-xs font-semibold rounded-sm"
              >
                <Send className="w-3.5 h-3.5" /> Add Note
              </button>
            </div>
            <div className="space-y-3">
              {notes.map((n) => {
                const author = Array.isArray(n.profiles) ? n.profiles[0] : n.profiles;
                return (
                  <div key={n.id} className="p-3 bg-[#F5F7FA] border border-[#E5EAF0] rounded-sm text-xs">
                    <div className="font-semibold text-[#142D45]">{author?.full_name || 'Admin'}</div>
                    <p className="text-[#1C2D3D] mt-1">{n.note}</p>
                    <div className="text-[11px] text-[#687787] mt-1">{new Date(n.created_at).toLocaleString()}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Lead Pipeline Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">Pipeline Controls</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">Lead Status</label>
              <select
                value={enquiry.status}
                onChange={(e) => updateEnquiryField({ status: e.target.value }, `Status changed to ${e.target.value}`)}
                className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm bg-white"
              >
                {leadStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Priority</label>
              <select
                value={enquiry.priority}
                onChange={(e) => updateEnquiryField({ priority: e.target.value }, `Priority changed to ${e.target.value}`)}
                className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm bg-white"
              >
                {priorities.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Assigned Team Member</label>
              <select
                value={enquiry.assigned_to || ''}
                onChange={(e) => updateEnquiryField({ assigned_to: e.target.value || null }, 'Lead Assigned')}
                className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm bg-white"
              >
                <option value="">Unassigned</option>
                {staff.map((s) => <option key={s.id} value={s.id}>{s.full_name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Follow-Up Date</label>
              <input
                type="date"
                value={enquiry.follow_up_date || ''}
                onChange={(e) => updateEnquiryField({ follow_up_date: e.target.value || null }, 'Follow-up Date Updated')}
                className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm"
              />
            </div>
          </div>

          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-3">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">Activity History</h2>
            <ul className="space-y-2.5 text-xs">
              {activities.map((a) => (
                <li key={a.id} className="border-b border-[#E5EAF0] pb-2 last:border-0">
                  <div className="font-semibold text-[#142D45]">{a.action}</div>
                  <div className="text-[#687787]">{new Date(a.created_at).toLocaleString()}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
