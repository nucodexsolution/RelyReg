import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Plus, Edit, Trash2, ArrowUp, ArrowDown, Save, Eye } from 'lucide-react';
import { apiFetch } from '../../lib/api';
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
    setLoading(true);
    const { data, error } = await apiFetch<{ items: any[] }>('/api/admin/pages');
    if (error) notify('error', error);
    setPages(data?.items || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const { error } = await apiFetch(`/api/admin/pages/${deleteTarget.id}`, { method: 'DELETE' });
    if (error) notify('error', error);
    else {
      notify('success', `Page "${deleteTarget.title}" deleted.`);
      await refreshCms();
      load();
    }
    setDeleteTarget(null);
  };

  const toggleStatus = async (page: any) => {
    const next = page.status === 'published' ? 'draft' : 'published';
    const { error } = await apiFetch(`/api/admin/pages/${page.id}`, {
      method: 'PUT',
      body: JSON.stringify({ status: next }),
    });
    if (error) notify('error', error);
    else {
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
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">Website Pages</h1>
        </div>
        <Link to="/admin/pages/create" className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm">
          <Plus className="w-4 h-4" /> Create Page
        </Link>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search pages by title or slug..." />

      {loading ? (
        <LoadingSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState title="No Pages Found" description="Create your first CMS-managed page or adjust your search filter." />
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
                    <button type="button" onClick={() => toggleStatus(p)}>
                      <StatusBadge status={p.status} />
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#687787]">{new Date(p.updated_at).toLocaleDateString()}</td>
                  <td className="px-5 py-3.5 text-right space-x-2">
                    <Link to={`/admin/pages/${p.id}/edit`} className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]">
                      <Edit className="w-3.5 h-3.5" /> Edit
                    </Link>
                    <button type="button" onClick={() => setDeleteTarget(p)} className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#E5EAF0] rounded-sm text-red-600 hover:border-red-300">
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
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [sections, setSections] = useState<
    { section_type: string; title: string; content: Record<string, any>; contentText: string; is_enabled: boolean; showRaw?: boolean }[]
  >([]);

  useEffect(() => {
    if (isNew) return;
    apiFetch<{ item: any }>(`/api/admin/pages/${id}`).then(({ data }) => {
      if (data?.item) {
        const p = data.item;
        setTitle(p.title);
        setSlug(p.slug);
        setSeoTitle(p.seo_title || '');
        setSeoDescription(p.seo_description || '');
        setFeaturedImage(p.featured_image || '');
        setSections(
          Array.isArray(p.sections)
            ? p.sections.map((sec: any) => ({
                section_type: sec.section_type,
                title: sec.title || '',
                content: sec.content || {},
                contentText: JSON.stringify(sec.content || {}, null, 2),
                is_enabled: sec.is_enabled ?? true,
                showRaw: false,
              }))
            : []
        );
      }
      setLoading(false);
    });
  }, [id, isNew]);

  const addSection = () => {
    const initialContent = { heading: 'Section Heading', description: 'Section description...', body: '' };
    setSections((prev) => [
      ...prev,
      {
        section_type: 'rich_text',
        title: 'New Section',
        content: initialContent,
        contentText: JSON.stringify(initialContent, null, 2),
        is_enabled: true,
        showRaw: false,
      },
    ]);
  };

  const updateSectionField = (idx: number, field: string, value: string) => {
    const copy = [...sections];
    const nextContent = { ...(copy[idx].content || {}), [field]: value };
    copy[idx].content = nextContent;
    copy[idx].contentText = JSON.stringify(nextContent, null, 2);
    setSections(copy);
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    setSections(copy);
  };

  const handleSave = async (status: 'draft' | 'published') => {
    if (!title.trim() || !slug.trim()) return notify('error', 'Page title and slug are required.');

    setSaving(true);
    const parsedSections = sections.map((sec, idx) => {
      let content: Record<string, unknown> = sec.content || {};
      if (sec.showRaw) {
        try {
          content = JSON.parse(sec.contentText || '{}');
        } catch {
          content = { raw: sec.contentText };
        }
      }
      return { section_type: sec.section_type, title: sec.title, content, display_order: idx + 1, is_enabled: sec.is_enabled };
    });

    const payload = {
      title: title.trim(),
      slug: slug.trim().toLowerCase().replace(/[^a-z0-9-/]/g, '-'),
      status,
      seo_title: seoTitle.trim() || null,
      seo_description: seoDescription.trim() || null,
      featured_image: featuredImage.trim() || null,
      sections: parsedSections,
    };

    const { error } = isNew
      ? await apiFetch('/api/admin/pages', { method: 'POST', body: JSON.stringify(payload) })
      : await apiFetch(`/api/admin/pages/${id}`, { method: 'PUT', body: JSON.stringify(payload) });

    setSaving(false);
    if (error) return notify('error', error);

    await refreshCms();
    notify('success', `Page ${status === 'published' ? 'published' : 'saved'}.`);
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
            <Link to={`/${slug === 'home' ? '' : slug}`} target="_blank" className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]">
              <Eye className="w-3.5 h-3.5" /> Preview
            </Link>
          )}
          <button type="button" disabled={saving} onClick={() => handleSave('draft')} className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-[#E5EAF0] rounded-sm">
            <Save className="w-3.5 h-3.5" /> Save Draft
          </button>
          <button type="button" disabled={saving} onClick={() => handleSave('published')} className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#142D45] hover:bg-[#176B9B] text-white rounded-sm">
            Publish Page
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Page Title *</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">URL Slug *</label>
              <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="about" className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
          </div>

          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base font-bold text-[#142D45]">Page Sections</h2>
              <button type="button" onClick={addSection} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#F5F7FA] border border-[#E5EAF0] rounded-sm">
                <Plus className="w-3.5 h-3.5" /> Add Section
              </button>
            </div>

            {sections.length === 0 ? (
              <p className="text-xs text-[#687787] py-6 text-center">No custom sections added yet.</p>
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
                          {sectionTypes.map((st) => <option key={st.value} value={st.value}>{st.label}</option>)}
                        </select>
                        <input
                          type="text"
                          value={sec.title}
                          onChange={(e) => {
                            const copy = [...sections];
                            copy[idx].title = e.target.value;
                            setSections(copy);
                          }}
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
                        <button type="button" onClick={() => moveSection(idx, -1)} className="p-1 border border-[#E5EAF0] bg-white rounded-sm"><ArrowUp className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => moveSection(idx, 1)} className="p-1 border border-[#E5EAF0] bg-white rounded-sm"><ArrowDown className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => setSections(sections.filter((_, i) => i !== idx))} className="p-1 border border-[#E5EAF0] bg-white rounded-sm text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                    {sec.showRaw ? (
                      <textarea
                        rows={5}
                        value={sec.contentText}
                        onChange={(e) => {
                          const copy = [...sections];
                          copy[idx].contentText = e.target.value;
                          try {
                            copy[idx].content = JSON.parse(e.target.value);
                          } catch {
                            // keep raw text until valid JSON
                          }
                          setSections(copy);
                        }}
                        className="w-full p-2.5 text-xs font-mono bg-white border border-[#E5EAF0] rounded-sm"
                      />
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-white p-3.5 border border-[#E5EAF0] rounded-sm">
                        <div>
                          <label className="block text-[11px] font-semibold text-[#687787] mb-1">Eyebrow / Label</label>
                          <input
                            type="text"
                            value={sec.content?.eyebrow || ''}
                            onChange={(e) => updateSectionField(idx, 'eyebrow', e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-[#687787] mb-1">Section Heading</label>
                          <input
                            type="text"
                            value={sec.content?.heading || ''}
                            onChange={(e) => updateSectionField(idx, 'heading', e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-semibold text-[#687787] mb-1">Description / Primary Paragraph</label>
                          <textarea
                            rows={2}
                            value={sec.content?.description ?? sec.content?.body ?? ''}
                            onChange={(e) =>
                              updateSectionField(
                                idx,
                                sec.content?.body !== undefined && sec.content?.description === undefined ? 'body' : 'description',
                                e.target.value
                              )
                            }
                            className="w-full px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm"
                          />
                        </div>
                        {sec.content?.body2 !== undefined && (
                          <div className="sm:col-span-2">
                            <label className="block text-[11px] font-semibold text-[#687787] mb-1">Secondary Paragraph</label>
                            <textarea
                              rows={2}
                              value={sec.content?.body2 || ''}
                              onChange={(e) => updateSectionField(idx, 'body2', e.target.value)}
                              className="w-full px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm"
                            />
                          </div>
                        )}
                        <div>
                          <label className="block text-[11px] font-semibold text-[#687787] mb-1">Primary CTA Text</label>
                          <input
                            type="text"
                            value={sec.content?.primaryCtaText ?? sec.content?.ctaText ?? ''}
                            onChange={(e) =>
                              updateSectionField(
                                idx,
                                sec.content?.ctaText !== undefined && sec.content?.primaryCtaText === undefined ? 'ctaText' : 'primaryCtaText',
                                e.target.value
                              )
                            }
                            className="w-full px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-[#687787] mb-1">Image URL</label>
                          <input
                            type="text"
                            value={sec.content?.imageUrl || ''}
                            onChange={(e) => updateSectionField(idx, 'imageUrl', e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm"
                          />
                        </div>
                        <div className="sm:col-span-2 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              const copy = [...sections];
                              copy[idx].showRaw = true;
                              setSections(copy);
                            }}
                            className="text-[11px] text-[#176B9B] hover:underline"
                          >
                            Switch to Raw JSON
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">SEO &amp; Media</h2>
            <div>
              <label className="block text-xs font-semibold text-[#142D45] mb-1">Featured Image URL</label>
              <input type="text" value={featuredImage} onChange={(e) => setFeaturedImage(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142D45] mb-1">SEO Title</label>
              <input type="text" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#142D45] mb-1">Meta Description</label>
              <textarea rows={3} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
