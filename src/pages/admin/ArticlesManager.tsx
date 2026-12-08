import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Plus, Edit, Trash2, Save, Eye } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { logAdminActivity } from '../../lib/cms';
import { useToast } from '../../contexts/ToastContext';
import { useCms } from '../../contexts/CmsContext';
import { RichTextEditor } from '../../components/admin/RichTextEditor';
import {
  AdminBreadcrumb,
  ConfirmationDialog,
  EmptyState,
  LoadingSkeleton,
  SearchBar,
  StatusBadge,
} from '../../components/admin/AdminUI';

export function ArticlesList() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<any>(null);
  const { notify } = useToast();
  const { refreshCms } = useCms();

  const load = async () => {
    if (!supabase) return setLoading(false);
    setLoading(true);
    const { data, error } = await supabase
      .from('articles')
      .select('*, article_categories(name)')
      .is('deleted_at', null)
      .order('updated_at', { ascending: false });
    if (error) notify('error', error.message);
    setArticles(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async () => {
    if (!supabase || !deleteTarget) return;
    await supabase.from('articles').update({ deleted_at: new Date().toISOString() }).eq('id', deleteTarget.id);
    await logAdminActivity('Deleted Article', 'article', deleteTarget.id, { title: deleteTarget.title });
    notify('success', 'Article deleted.');
    setDeleteTarget(null);
    await refreshCms();
    load();
  };

  const filtered = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.slug.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Articles / Blog' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            Blog &amp; Knowledge Centre
          </h1>
        </div>
        <Link
          to="/admin/articles/create"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm"
        >
          <Plus className="w-4 h-4" /> Create Article
        </Link>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search blog posts..." />

      {loading ? (
        <LoadingSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No Blog Articles Yet"
          description="Create your first regulatory or quality management blog post."
        />
      ) : (
        <div className="bg-white border border-[#E5EAF0] rounded-sm overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#F5F7FA] border-b border-[#E5EAF0] text-xs uppercase text-[#687787]">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Title</th>
                <th className="px-5 py-3.5 font-semibold">Category</th>
                <th className="px-5 py-3.5 font-semibold">Status</th>
                <th className="px-5 py-3.5 font-semibold">Updated</th>
                <th className="px-5 py-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF0]">
              {filtered.map((a) => {
                const cat = Array.isArray(a.article_categories) ? a.article_categories[0] : a.article_categories;
                return (
                  <tr key={a.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-[#142D45]">{a.title}</div>
                      <div className="text-xs text-[#687787]">/blogs/{a.slug}</div>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#687787]">{cat?.name || 'Uncategorized'}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={a.status} /></td>
                    <td className="px-5 py-3.5 text-xs text-[#687787]">
                      {new Date(a.updated_at).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-2">
                      {a.status === 'published' && (
                        <Link
                          to={`/blogs/${a.slug}`}
                          target="_blank"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                      )}
                      <Link
                        to={`/admin/articles/${a.id}/edit`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-[#E5EAF0] rounded-sm hover:border-[#176B9B]"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(a)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs border border-[#E5EAF0] rounded-sm text-red-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Delete Article"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function ArticleEditor() {
  const { id } = useParams<{ id: string }>();
  const isNew = !id;
  const navigate = useNavigate();
  const { notify } = useToast();
  const { refreshCms } = useCms();

  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [contentHtml, setContentHtml] = useState('<p>Write technical regulatory guidance here...</p>');
  const [categoryId, setCategoryId] = useState('');
  const [featuredImage, setFeaturedImage] = useState('');
  const [authorName, setAuthorName] = useState('RelyReg Editorial Team');
  const [authorRole, setAuthorRole] = useState('Regulatory Affairs Specialist');
  const [readingTime, setReadingTime] = useState('5 min read');
  const [scheduledAt, setScheduledAt] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  useEffect(() => {
    if (!supabase) return setLoading(false);
    supabase.from('article_categories').select('*').order('name').then(({ data }) => {
      setCategories(data || []);
    });

    if (!isNew) {
      supabase
        .from('articles')
        .select('*')
        .eq('id', id)
        .single()
        .then(({ data }) => {
          if (data) {
            setTitle(data.title);
            setSlug(data.slug);
            setExcerpt(data.excerpt || '');
            setContentHtml(data.content_html || '');
            setCategoryId(data.category_id || '');
            setFeaturedImage(data.featured_image || '');
            setAuthorName(data.author_name || '');
            setAuthorRole(data.author_role || '');
            setReadingTime(data.reading_time || '5 min read');
            setScheduledAt(data.scheduled_at ? data.scheduled_at.slice(0, 16) : '');
            setSeoTitle(data.seo_title || '');
            setSeoDescription(data.seo_description || '');
          }
          setLoading(false);
        });
    }
  }, [id, isNew]);

  const handleSave = async (status: 'draft' | 'scheduled' | 'published') => {
    if (!supabase) return notify('error', 'Supabase is not configured.');
    if (!title.trim() || !slug.trim()) return notify('error', 'Title and URL slug are required.');

    setSaving(true);
    const payload: Record<string, unknown> = {
      title: title.trim(),
      slug: slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      excerpt: excerpt.trim() || null,
      content_html: contentHtml,
      category_id: categoryId || null,
      featured_image: featuredImage.trim() || null,
      author_name: authorName.trim() || null,
      author_role: authorRole.trim() || null,
      reading_time: readingTime.trim() || '5 min read',
      status,
      published_at: status === 'published' ? new Date().toISOString() : null,
      scheduled_at: status === 'scheduled' && scheduledAt ? new Date(scheduledAt).toISOString() : null,
      seo_title: seoTitle.trim() || null,
      seo_description: seoDescription.trim() || null,
    };

    const res = isNew
      ? await supabase.from('articles').insert(payload).select('id').single()
      : await supabase.from('articles').update(payload).eq('id', id);

    setSaving(false);
    if (res.error) return notify('error', res.error.message);

    const recordId = isNew ? (res.data as { id: string }).id : id;
    await logAdminActivity(isNew ? 'Created Article' : 'Updated Article', 'article', recordId, { title, status });
    await refreshCms();
    notify('success', `Article ${status === 'published' ? 'published' : 'saved'}.`);
    navigate('/admin/articles');
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Articles', to: '/admin/articles' }, { label: isNew ? 'Create' : 'Edit' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">
            {isNew ? 'Create Blog Article' : `Edit Article`}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('draft')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white border border-[#E5EAF0] rounded-sm"
          >
            <Save className="w-3.5 h-3.5" /> Save Draft
          </button>
          {scheduledAt && (
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave('scheduled')}
              className="px-4 py-2 text-xs font-semibold bg-[#176B9B] text-white rounded-sm"
            >
              Schedule
            </button>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave('published')}
            className="px-4 py-2 text-xs font-semibold bg-[#142D45] hover:bg-[#176B9B] text-white rounded-sm"
          >
            Publish Article
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Article Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (isNew) {
                    setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
                  }
                }}
                className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">URL Slug *</label>
              <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">Short Excerpt</label>
              <textarea rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-[#142D45] mb-2">Article Content (TipTap Rich Text)</label>
              <RichTextEditor value={contentHtml} onChange={setContentHtml} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">Publishing &amp; Taxonomy</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm bg-white">
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Featured Image URL</label>
              <input type="text" value={featuredImage} onChange={(e) => setFeaturedImage(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Schedule Publication</label>
              <input type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Author Name</label>
                <input type="text" value={authorName} onChange={(e) => setAuthorName(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Reading Time</label>
                <input type="text" value={readingTime} onChange={(e) => setReadingTime(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <h2 className="font-heading text-sm font-bold text-[#142D45]">SEO Metadata</h2>
            <div>
              <label className="block text-xs font-semibold mb-1">SEO Title</label>
              <input type="text" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Meta Description</label>
              <textarea rows={3} value={seoDescription} onChange={(e) => setSeoDescription(e.target.value)} className="w-full px-3 py-2 text-xs border border-[#E5EAF0] rounded-sm" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
