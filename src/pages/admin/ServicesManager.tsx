import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Plus, Edit, Trash2, Save, Eye } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { logAdminActivity } from '../../lib/cms';
import { useToast } from '../../contexts/ToastContext';
import { useCms } from '../../contexts/CmsContext';
import {
  AdminBreadcrumb,
  ConfirmationDialog,
  EmptyState,
  LoadingSkeleton,
  SearchBar,
  StatusBadge,
} from '../../components/admin/AdminUI';

export function ServicesList() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<any>(null);
  const { notify } = useToast();
  const { refreshCms } = useCms();

  const load = async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('services')
      .select('*, service_categories(name)')
      .is('deleted_at', null)
      .order('display_order', { ascending: true });
    if (error) notify('error', error.message);
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const toggleStatus = async (srv: any) => {
    if (!supabase) return;
    const next = srv.status === 'published' ? 'draft' : 'published';
    const { error } = await supabase.from('services').update({ status: next }).eq('id', srv.id);
    if (error) notify('error', error.message);
    else {
      await logAdminActivity(`Service ${next}`, 'service', srv.id, { name: srv.name });
      notify('success', `Service "${srv.name}" is now ${next}.`);
      await refreshCms();
      load();
    }
  };

  const handleDelete = async () => {
    if (!supabase || !deleteTarget) return;
    const { error } = await supabase
      .from('services')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', deleteTarget.id);
    if (error) notify('error', error.message);
    else {
      await logAdminActivity('Deleted Service', 'service', deleteTarget.id, { name: deleteTarget.name });
      notify('success', `Service "${deleteTarget.name}" deleted.`);
      await refreshCms();
      load();
    }
    setDeleteTarget(null);
  };

  const filtered = items.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.slug.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Services' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            Services Management
          </h1>
        </div>
        <Link
          to="/admin/services/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm"
        >
          <Plus className="w-4 h-4" /> Add Service
        </Link>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search services..." />

      {loading ? (
        <LoadingSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState title="No Services Found" description="Add a consulting service to publish on the website." />
      ) : (
        <div className="bg-white border border-[#E5EAF0] rounded-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FA] border-b border-[#E5EAF0] text-xs uppercase text-[#687787]">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Order</th>
                <th className="px-5 py-3.5 font-semibold">Service Name</th>
                <th className="px-5 py-3.5 font-semibold">Slug</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF0]">
              {filtered.map((srv) => (
                <tr key={srv.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 text-xs font-bold text-[#687787]">{srv.display_order}</td>
                  <td className="px-5 py-3.5 font-semibold text-[#142D45]">{srv.name}</td>
                  <td className="px-5 py-3.5 text-xs text-[#687787]">/services/{srv.slug}</td>
                  <td className="px-5 py-3.5">
                    <button type="button" onClick={() => toggleStatus(srv)}>
                      <StatusBadge status={srv.status} />
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right space-x-2">
                    <Link
                      to={`/services/${srv.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/admin/services/${srv.id}/edit`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(srv)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm text-red-600 hover:border-red-300"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Delete Service"
        message={`Delete "${deleteTarget?.name}" from the services catalog?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function ServiceEditor() {
  const { id } = useParams<{ id: string }>();
  const isNew = !id;
  const navigate = useNavigate();
  const { notify } = useToast();
  const { refreshCms } = useCms();

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [tagline, setTagline] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [iconName, setIconName] = useState('FileCheck2');
  const [displayOrder, setDisplayOrder] = useState(1);
  const [highlightsText, setHighlightsText] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  useEffect(() => {
    if (isNew || !supabase) return;
    supabase
      .from('services')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        if (data) {
          setName(data.name);
          setSlug(data.slug);
          setTagline(data.tagline || '');
          setShortDescription(data.short_description || '');
          setFullDescription(data.full_description || '');
          setIconName(data.icon_name || 'FileCheck2');
          setDisplayOrder(data.display_order || 1);
          setHighlightsText(Array.isArray(data.highlights) ? data.highlights.join('\n') : '');
          setSeoTitle(data.seo_title || '');
          setSeoDescription(data.seo_description || '');
        }
        setLoading(false);
      });
  }, [id, isNew]);

  const handleSave = async (status: 'draft' | 'published') => {
    if (!supabase) {
      notify('error', 'Supabase is not configured.');
      return;
    }
    if (!name.trim() || !slug.trim() || !shortDescription.trim()) {
      notify('error', 'Name, slug, and short description are required.');
      return;
    }

    setSaving(true);
    const payload = {
      name: name.trim(),
      slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      tagline: tagline.trim() || null,
      short_description: shortDescription.trim(),
      full_description: fullDescription.trim() || null,
      icon_name: iconName,
      display_order: Number(displayOrder) || 1,
      highlights: highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      seo_title: seoTitle.trim() || null,
      seo_description: seoDescription.trim() || null,
      status,
    };

    const res = isNew
      ? await supabase.from('services').insert(payload).select('id').single()
      : await supabase.from('services').update(payload).eq('id', id);

    setSaving(false);
    if (res.error) {
      notify('error', res.error.message);
      return;
    }

    const recordId = isNew ? (res.data as { id: string }).id : id;
    await logAdminActivity(isNew ? 'Created Service' : 'Updated Service', 'service', recordId, { name, status });
    await refreshCms();
    notify('success', `Service ${status === 'published' ? 'published' : 'saved as draft'}.`);
    navigate('/admin/services');
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Services', to: '/admin/services' }, { label: isNew ? 'Create' : 'Edit' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            {isNew ? 'Add New Service' : `Edit Service: ${name}`}
          </h1>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('draft')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-[#E5EAF0] rounded-sm"
          >
            <Save className="w-3.5 h-3.5" /> Save Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('published')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#142D45] hover:bg-[#176B9B] text-white rounded-sm"
          >
            Publish Service
          </button>
        </div>
      </div>

      <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Service Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">URL Slug *</label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Icon</label>
              <select
                value={iconName}
                onChange={(e) => setIconName(e.target.value)}
                className="w-full px-2.5 py-2 text-sm border border-[#E5EAF0] rounded-sm bg-white"
              >
                <option value="FileCheck2">FileCheck2</option>
                <option value="ShieldCheck">ShieldCheck</option>
                <option value="FlaskConical">FlaskConical</option>
                <option value="ClipboardCheck">ClipboardCheck</option>
                <option value="RefreshCw">RefreshCw</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Order</label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Tagline</label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Short Description *</label>
          <textarea
            rows={2}
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Full Description</label>
          <textarea
            rows={4}
            value={fullDescription}
            onChange={(e) => setFullDescription(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">
            Key Highlights (one per line)
          </label>
          <textarea
            rows={4}
            value={highlightsText}
            onChange={(e) => setHighlightsText(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E5EAF0]">
          <div>
            <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">SEO Title</label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">SEO Meta Description</label>
            <input
              type="text"
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
