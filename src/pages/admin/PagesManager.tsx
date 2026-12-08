import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Plus, Edit, Trash2, ArrowUp, ArrowDown, Save, Eye } from 'lucide-react';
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

const sectionTypes = [
  { value: 'hero', label: 'Hero Section' },
  { value: 'text_image', label: 'Text & Image Section' },
  { value: 'rich_text', label: 'Rich Text Section' },
  { value: 'service_cards', label: 'Service Cards' },
  { value: 'industry_cards', label: 'Industry Cards' },
  { value: 'regulatory_frameworks', label: 'Regulatory Framework Section' },
  { value: 'process_timeline', label: 'Process Timeline' },
  { value: 'cta', label: 'CTA Section' },
  { value: 'faq', label: 'FAQ Section' },
  { value: 'article_listing', label: 'Article Listing' },
];

export function PagesList() {
  const [pages, setPages] = useState<any[]>([]);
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
      .from('pages')
      .select('*')
      .is('deleted_at', null)
      .order('updated_at', { ascending: false });
    if (error) notify('error', error.message);
    setPages(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async () => {
    if (!supabase || !deleteTarget) return;
    const { error } = await supabase
      .from('pages')
      .update({ deleted_at: new Date().toISOString() })
      .eq('id', deleteTarget.id);
    if (error) notify('error', error.message);
    else {
      await logAdminActivity('Deleted Page', 'page', deleteTarget.id, { title: deleteTarget.title });
      notify('success', `Page "${deleteTarget.title}" deleted.`);
      await refreshCms();
      load();
    }
    setDeleteTarget(null);
  };

  const toggleStatus = async (page: any) => {
    if (!supabase) return;
    const next = page.status === 'published' ? 'draft' : 'published';
    const { error } = await supabase.from('pages').update({ status: next }).eq('id', page.id);
    if (error) notify('error', error.message);
    else {
      await logAdminActivity(`Page ${next}`, 'page', page.id, { title: page.title });
      notify('success', `Page marked as ${next}.`);
      await refreshCms();
      load();
    }
  };

  const filtered = pages.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.slug.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Pages' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            Website Pages
          </h1>
        </div>
        <Link
          to="/admin/pages/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm"
        >
          <Plus className="w-4 h-4" /> Create Page
        </Link>
      </div>

      <div className="flex items-center justify-between gap-4">
        <SearchBar value={search} onChange={setSearch} placeholder="Search pages by title or slug..." />
      </div>

      {loading ? (
        <LoadingSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No Pages Found"
          description="Create your first CMS-managed page or adjust your search filter."
        />
      ) : (
        <div className="bg-white border border-[#E5EAF0] rounded-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FA] border-b border-[#E5EAF0] text-xs uppercase text-[#687787]">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Title</th>
                <th className="px-5 py-3.5 font-semibold">Slug</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Updated</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF0]">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-semibold text-[#142D45]">{p.title}</td>
                  <td className="px-5 py-3.5 text-xs text-[#687787]">/{p.slug}</td>
                  <td className="px-5 py-3.5">
                    <button type="button" onClick={() => toggleStatus(p)} title="Toggle publish status">
                      <StatusBadge status={p.status} />
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#687787]">
                    {new Date(p.updated_at).toLocaleDateString()}
                  </td>
                  <td className="px-5 py-3.5 text-right space-x-2">
                    <Link
                      to={`/admin/pages/${p.id}/edit`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]"
                    >
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(p)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#E5EAF0] rounded-sm text-red-600 hover:border-red-300"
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
        title="Delete Page"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function PageEditor() {
  const { id } = useParams<{ id: string }>();
  const isNew = !id;
  const navigate = useNavigate();
  const { notify } = useToast();
  const { refreshCms } = useCms();

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [status, setStatus] = useState<'draft' | 'published'>('draft');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [sections, setSections] = useState<
    { id?: string; section_type: string; title: string; contentText: string; is_enabled: boolean }[]
  >([]);

  useEffect(() => {
    if (isNew || !supabase) return;
    async function load() {
      const [pRes, sRes] = await Promise.all([
        supabase!.from('pages').select('*').eq('id', id).single(),
        supabase!.from('page_sections').select('*').eq('page_id', id).order('display_order', { ascending: true }),
      ]);
      if (pRes.data) {
        setTitle(pRes.data.title);
        setSlug(pRes.data.slug);
        setStatus(pRes.data.status);
        setSeoTitle(pRes.data.seo_title || '');
        setSeoDescription(pRes.data.seo_description || '');
        setFeaturedImage(pRes.data.featured_image || '');
      }
      if (sRes.data) {
        setSections(
          sRes.data.map((sec) => ({
            id: sec.id,
            section_type: sec.section_type,
            title: sec.title || '',
            contentText: JSON.stringify(sec.content || {}, null, 2),
            is_enabled: sec.is_enabled,
          }))
        );
      }
      setLoading(false);
    }
    load();
  }, [id, isNew]);

  const addSection = () => {
    setSections((prev) => [
      ...prev,
      {
        section_type: 'rich_text',
        title: 'New Section',
        contentText: JSON.stringify({ heading: 'Section Heading', body: 'Section content...' }, null, 2),
        is_enabled: true,
      },
    ]);
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    setSections(copy);
  };

  const handleSave = async (nextStatus?: 'draft' | 'published') => {
    if (!supabase) {
      notify('error', 'Supabase is not configured.');
      return;
    }
    if (!title.trim() || !slug.trim()) {
      notify('error', 'Page title and slug are required.');
      return;
    }

    setSaving(true);
    const finalStatus = nextStatus ?? status;
    const payload = {
      title: title.trim(),
      slug: slug.trim().toLowerCase().replace(/[^a-z0-9-/]/g, '-'),
      status: finalStatus,
      seo_title: seoTitle.trim() || null,
      seo_description: seoDescription.trim() || null,
      featured_image: featuredImage.trim() || null,
    };

    let pageId = id;
    if (isNew) {
      const { data, error } = await supabase.from('pages').insert(payload).select('id').single();
      if (error) {
        notify('error', error.message);
        setSaving(false);
        return;
      }
      pageId = data.id;
    } else {
      const { error } = await supabase.from('pages').update(payload).eq('id', id);
      if (error) {
        notify('error', error.message);
        setSaving(false);
        return;
      }
      await supabase.from('page_sections').delete().eq('page_id', pageId);
    }

    if (sections.length > 0 && pageId) {
      const sectionRows = sections.map((sec, idx) => {
        let parsed: Record<string, unknown> = {};
        try {
          parsed = JSON.parse(sec.contentText || '{}');
        } catch {
          parsed = { raw: sec.contentText };
        }
        return {
          page_id: pageId,
          section_type: sec.section_type,
          title: sec.title,
          content: parsed,
          display_order: idx + 1,
          is_enabled: sec.is_enabled,
        };
      });
      await supabase.from('page_sections').insert(sectionRows);
    }

    await logAdminActivity(isNew ? 'Created Page' : 'Updated Page', 'page', pageId, { title, status: finalStatus });
    await refreshCms();
    setSaving(false);
    notify('success', `Page ${finalStatus === 'published' ? 'published' : 'saved'}.`);
    navigate('/admin/pages');
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Pages', to: '/admin/pages' }, { label: isNew ? 'Create' : 'Edit' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            {isNew ? 'Create Website Page' : `Edit Page: ${title}`}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {slug && (
            <Link
              to={`/${slug === 'home' ? '' : slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]"
            >
              <Eye className="w-3.5 h-3.5" /> Preview
            </Link>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('draft')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]"
          >
            <Save className="w-3.5 h-3.5" /> Save Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('published')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#142D45] hover:bg-[#176B9B] text-white rounded-sm"
          >
            Publish Page
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Page Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">URL Slug *</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="about"
                  className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
                />
              </div>
            </div>
          </div>

          {/* Structured JSONB Sections */}
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-bold text-[#142D45]">Page Sections (JSONB)</h2>
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]"
              >
                <Plus className="w-3.5 h-3.5" /> Add Section
              </button>
            </div>

            {sections.length === 0 ? (
              <p className="text-xs text-[#687787] py-6 text-center">
                No custom sections added yet. Click &ldquo;Add Section&rdquo; to structure page content.
              </p>
            ) : (
              <div className="space-y-4">
                {sections.map((sec, idx) => (
                  <div key={idx} className="border border-[#E5EAF0] rounded-sm p-4 space-y-3 bg-[#F5F7FA]/50">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <select
                          value={sec.section_type}
                          onChange={(e) => {
                            const copy = [...sections];
                            copy[idx].section_type = e.target.value;
                            setSections(copy);
                          }}
                          className="px-2.5 py-1.5 text-xs bg-white border border-[#E5EAF0] rounded-sm font-semibold"
                        >
                          {sectionTypes.map((st) => (
                            <option key={st.value} value={st.value}>
                              {st.label}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={sec.title}
                          onChange={(e) => {
                            const copy = [...sections];
                            copy[idx].title = e.target.value;
                            setSections(copy);
                          }}
                          placeholder="Section label"
                          className="px-2.5 py-1.5 text-xs bg-white border border-[#E5EAF0] rounded-sm"
                        />
                      </div>

                      <div className="flex items-center gap-1.5">
                        <label className="inline-flex items-center gap-1 text-xs mr-2">
                          <input
                            type="checkbox"
                            checked={sec.is_enabled}
                            onChange={(e) => {
                              const copy = [...sections];
                              copy[idx].is_enabled = e.target.checked;
                              setSections(copy);
                            }}
                          />
                          Enabled
                        </label>
                        <button type="button" onClick={() => moveSection(idx, -1)} className="p-1 border border-[#E5EAF0] bg-white rounded-sm">
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => moveSection(idx, 1)} className="p-1 border border-[#E5EAF0] bg-white rounded-sm">
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSections(sections.filter((_, i) => i !== idx))}
                          className="p-1 border border-[#E5EAF0] bg-white rounded-sm text-red-600"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <textarea
                      rows={4}
                      value={sec.contentText}
                      onChange={(e) => {
                        const copy = [...sections];
                        copy[idx].contentText = e.target.value;
                        setSections(copy);
                      }}
                      className="w-full p-2.5 text-xs font-mono bg-white border border-[#E5EAF0] rounded-sm"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar SEO & Featured Image */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">SEO &amp; Media</h2>
            <div>
              <label className="block text-xs font-semibold text-[#142D45] mb-1">Featured Image URL</label>
              <input
                type="text"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="/images/hero-medtech.jpg"
                className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142D45] mb-1">SEO Title</label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142D45] mb-1">Meta Description</label>
              <textarea
                rows={3}
                value={seoDescription}
                onChange={(e) => setSeoDescription(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
