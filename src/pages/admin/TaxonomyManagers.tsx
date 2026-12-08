import { useEffect, useState } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { logAdminActivity } from '../../lib/cms';
import { useToast } from '../../contexts/ToastContext';
import { useCms } from '../../contexts/CmsContext';
import {
  AdminBreadcrumb,
  ConfirmationDialog,
  EmptyState,
  LoadingSkeleton,
  Modal,
  StatusBadge,
} from '../../components/admin/AdminUI';

export function IndustriesManager() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [deleteTarget, setDeleteTarget] = useState<any>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('/images/hero-medtech.jpg');
  const [status, setStatus] = useState<'draft' | 'published'>('published');

  const { notify } = useToast();
  const { refreshCms } = useCms();

  const load = async () => {
    if (!supabase) return setLoading(false);
    setLoading(true);
    const { data } = await supabase
      .from('industries')
      .select('*')
      .is('deleted_at', null)
      .order('display_order', { ascending: true });
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const openModal = (item?: any) => {
    if (item) {
      setEditing(item);
      setName(item.name);
      setSlug(item.slug);
      setDescription(item.description);
      setImageUrl(item.image_url || '/images/hero-medtech.jpg');
      setStatus(item.status);
    } else {
      setEditing(null);
      setName('');
      setSlug('');
      setDescription('');
      setImageUrl('/images/hero-medtech.jpg');
      setStatus('published');
    }
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!supabase || !name.trim() || !slug.trim()) return;
    const payload = {
      name: name.trim(),
      slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      description: description.trim(),
      image_url: imageUrl.trim(),
      status,
    };
    const res = editing
      ? await supabase.from('industries').update(payload).eq('id', editing.id)
      : await supabase.from('industries').insert(payload);

    if (res.error) notify('error', res.error.message);
    else {
      await logAdminActivity(editing ? 'Updated Industry' : 'Created Industry', 'industry', editing?.id, { name });
      notify('success', 'Industry saved.');
      setModalOpen(false);
      await refreshCms();
      load();
    }
  };

  const handleDelete = async () => {
    if (!supabase || !deleteTarget) return;
    await supabase.from('industries').update({ deleted_at: new Date().toISOString() }).eq('id', deleteTarget.id);
    notify('success', 'Industry removed.');
    setDeleteTarget(null);
    await refreshCms();
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: 'Industries' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">Industries Management</h1>
        </div>
        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm"
        >
          <Plus className="w-4 h-4" /> Add Industry
        </button>
      </div>

      {loading ? (
        <LoadingSkeleton />
      ) : items.length === 0 ? (
        <EmptyState title="No Industries" description="Add industry verticals supported by RelyReg." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white border border-[#E5EAF0] rounded-sm p-5 flex justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-heading font-bold text-[#142D45]">{item.name}</h3>
                  <StatusBadge status={item.status} />
                </div>
                <p className="text-xs text-[#687787] mt-1.5 line-clamp-2">{item.description}</p>
              </div>
              <div className="flex items-start gap-1.5 shrink-0">
                <button type="button" onClick={() => openModal(item)} className="p-1.5 border border-[#E5EAF0] rounded-sm">
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button type="button" onClick={() => setDeleteTarget(item)} className="p-1.5 border border-[#E5EAF0] rounded-sm text-red-600">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} title={editing ? 'Edit Industry' : 'Add Industry'} onClose={() => setModalOpen(false)}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Industry Name *</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Slug *</label>
              <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Description</label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Image URL</label>
              <input type="text" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as 'draft' | 'published')} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm bg-white">
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs border border-[#E5EAF0] rounded-sm">Cancel</button>
            <button type="button" onClick={handleSave} className="px-4 py-2 text-xs font-semibold bg-[#142D45] text-white rounded-sm">Save Industry</button>
          </div>
        </div>
      </Modal>

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Delete Industry"
        message={`Delete "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function RegulatoryFrameworksManager() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [region, setRegion] = useState('India');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'draft' | 'in_review' | 'published'>('draft');

  const { notify } = useToast();
  const { refreshCms } = useCms();

  const load = async () => {
    if (!supabase) return setLoading(false);
    setLoading(true);
    const { data } = await supabase
      .from('regulatory_frameworks')
      .select('*')
      .is('deleted_at', null)
      .order('display_order', { ascending: true });
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const openModal = (item?: any) => {
    if (item) {
      setEditing(item);
      setCode(item.code);
      setName(item.name);
      setRegion(item.region);
      setDescription(item.description);
      setStatus(item.status);
    } else {
      setEditing(null);
      setCode('');
      setName('');
      setRegion('India');
      setDescription('');
      setStatus('draft');
    }
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!supabase || !code.trim() || !name.trim()) return;
    const payload = { code: code.trim(), name: name.trim(), region, description: description.trim(), status };
    const res = editing
      ? await supabase.from('regulatory_frameworks').update(payload).eq('id', editing.id)
      : await supabase.from('regulatory_frameworks').insert(payload);

    if (res.error) notify('error', res.error.message);
    else {
      await logAdminActivity(editing ? 'Updated Framework' : 'Created Framework', 'framework', editing?.id, { code, status });
      notify('success', 'Regulatory framework saved.');
      setModalOpen(false);
      await refreshCms();
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: 'Regulatory Frameworks' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            Regulatory Frameworks
          </h1>
        </div>
        <button
          type="button"
          onClick={() => openModal()}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm"
        >
          <Plus className="w-4 h-4" /> Add Framework
        </button>
      </div>

      {loading ? (
        <LoadingSkeleton />
      ) : (
        <div className="bg-white border border-[#E5EAF0] rounded-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FA] border-b border-[#E5EAF0] text-xs uppercase text-[#687787]">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Code</th>
                <th className="px-5 py-3.5 font-semibold">Framework Name</th>
                <th className="px-5 py-3.5 font-semibold">Region</th>
                <th className="px-5 py-3.5 font-semibold">Workflow Status</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF0]">
              {items.map((fw) => (
                <tr key={fw.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-bold text-[#176B9B]">{fw.code}</td>
                  <td className="px-5 py-3.5 font-semibold text-[#142D45]">{fw.name}</td>
                  <td className="px-5 py-3.5 text-xs text-[#687787]">{fw.region}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={fw.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => openModal(fw)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={modalOpen} title={editing ? 'Edit Regulatory Framework' : 'Add Regulatory Framework'} onClose={() => setModalOpen(false)}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Code *</label>
              <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="CDSCO" className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Region</label>
              <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm bg-white">
                <option value="India">India</option>
                <option value="Europe">Europe</option>
                <option value="United States">United States</option>
                <option value="International">International</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Framework Name *</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Description</label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Review Status</label>
            <select value={status} onChange={(e) => setStatus(e.target.value as 'draft' | 'in_review' | 'published')} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm bg-white">
              <option value="draft">Draft</option>
              <option value="in_review">In Technical Review</option>
              <option value="published">Published</option>
            </select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 text-xs border border-[#E5EAF0] rounded-sm">Cancel</button>
            <button type="button" onClick={handleSave} className="px-4 py-2 text-xs font-semibold bg-[#142D45] text-white rounded-sm">Save Framework</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export function SimpleTaxonomyManager({
  table,
  title,
}: {
  table: 'article_categories' | 'article_tags';
  title: string;
}) {
  const [items, setItems] = useState<any[]>([]);
  const [name, setName] = useState('');
  const { notify } = useToast();

  const load = async () => {
    if (!supabase) return;
    const { data } = await supabase.from(table).select('*').order('name');
    setItems(data || []);
  };

  useEffect(() => {
    load();
  }, [table]);

  const handleAdd = async () => {
    if (!supabase || !name.trim()) return;
    const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const { error } = await supabase.from(table).insert({ name: name.trim(), slug });
    if (error) notify('error', error.message);
    else {
      setName('');
      notify('success', 'Added.');
      load();
    }
  };

  const handleDelete = async (id: string) => {
    if (!supabase) return;
    await supabase.from(table).delete().eq('id', id);
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <AdminBreadcrumb items={[{ label: title }]} />
        <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">{title}</h1>
      </div>

      <div className="bg-white border border-[#E5EAF0] rounded-sm p-5 flex gap-3 max-w-lg">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={`New ${title.slice(0, -1)} name...`}
          className="flex-1 px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="px-4 py-2 bg-[#142D45] text-white text-xs font-semibold rounded-sm"
        >
          Add
        </button>
      </div>

      <div className="bg-white border border-[#E5EAF0] rounded-sm divide-y divide-[#E5EAF0] max-w-lg">
        {items.map((item) => (
          <div key={item.id} className="px-5 py-3 flex items-center justify-between text-sm">
            <span className="font-medium text-[#142D45]">{item.name}</span>
            <button type="button" onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-800">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
