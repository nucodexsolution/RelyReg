import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { apiFetch } from '../../lib/api';
import { useToast } from '../../contexts/ToastContext';
import { useCms } from '../../contexts/CmsContext';
import { AdminBreadcrumb, LoadingSkeleton } from '../../components/admin/AdminUI';

export function SeoManager() {
  const [pages, setPages] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  const [selectedType, setSelectedType] = useState<'pages' | 'services'>('pages');
  const [selectedId, setSelectedId] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDesc, setSeoDesc] = useState('');
  const [slug, setSlug] = useState('');
  const [canonicalUrl, setCanonicalUrl] = useState('');
  const [ogImage, setOgImage] = useState('');
  const [loading, setLoading] = useState(true);
  const { notify } = useToast();

  useEffect(() => {
    Promise.all([
      apiFetch<{ items: any[] }>('/api/admin/pages'),
      apiFetch<{ items: any[] }>('/api/admin/services'),
    ]).then(([pRes, sRes]) => {
      const p = pRes.data?.items || [];
      const s = sRes.data?.items || [];
      setPages(p);
      setServices(s);
      if (p[0]) loadRecord(p[0]);
      setLoading(false);
    });
  }, []);

  const loadRecord = (rec: any) => {
    setSelectedId(rec.id);
    setSeoTitle(rec.seo_title || rec.title || rec.name || '');
    setSeoDesc(rec.seo_description || '');
    setSlug(rec.slug || '');
    setCanonicalUrl(rec.canonical_url || '');
    setOgImage(rec.og_image || '');
  };

  const handleSave = async () => {
    if (!selectedId) return;
    const { error } = await apiFetch(`/api/admin/${selectedType}/${selectedId}`, {
      method: 'PUT',
      body: JSON.stringify({
        seo_title: seoTitle.trim(),
        seo_description: seoDesc.trim(),
        slug: slug.trim(),
        canonical_url: canonicalUrl.trim() || null,
        og_image: ogImage.trim() || null,
      }),
    });

    if (error) notify('error', error);
    else notify('success', 'SEO metadata saved.');
  };

  if (loading) return <LoadingSkeleton />;

  const list = selectedType === 'pages' ? pages : services;

  return (
    <div className="space-y-6">
      <div>
        <AdminBreadcrumb items={[{ label: 'SEO Management' }]} />
        <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">SEO Management</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white border border-[#E5EAF0] rounded-sm p-5 space-y-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setSelectedType('pages');
                if (pages[0]) loadRecord(pages[0]);
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-sm border ${
                selectedType === 'pages' ? 'bg-[#142D45] text-white border-[#142D45]' : 'border-[#E5EAF0]'
              }`}
            >
              Pages
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedType('services');
                if (services[0]) loadRecord(services[0]);
              }}
              className={`flex-1 py-2 text-xs font-semibold rounded-sm border ${
                selectedType === 'services' ? 'bg-[#142D45] text-white border-[#142D45]' : 'border-[#E5EAF0]'
              }`}
            >
              Services
            </button>
          </div>

          <div className="divide-y divide-[#E5EAF0]">
            {list.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => loadRecord(item)}
                className={`w-full text-left py-2.5 px-3 text-xs font-medium rounded-sm ${
                  selectedId === item.id ? 'bg-[#F5F7FA] text-[#176B9B] font-bold' : 'text-[#1C2D3D]'
                }`}
              >
                {item.title || item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#687787] mb-3">Search Engine Preview</p>
            <div className="text-lg font-medium text-[#1a0dab] truncate">{seoTitle || 'RelyReg'}</div>
            <div className="text-xs text-[#006621] mt-0.5">
              https://new.relyreg.com/{selectedType === 'services' ? `services/${slug}` : slug === 'home' ? '' : slug}
            </div>
            <p className="text-xs text-[#545454] mt-1 line-clamp-2">{seoDesc || 'Configure a meta description.'}</p>
          </div>

          <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">SEO Title</label>
              <input type="text" value={seoTitle} onChange={(e) => setSeoTitle(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Meta Description</label>
              <textarea rows={3} value={seoDesc} onChange={(e) => setSeoDesc(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">URL Slug</label>
                <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Canonical URL</label>
                <input type="text" value={canonicalUrl} onChange={(e) => setCanonicalUrl(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm" />
              </div>
            </div>
            <button type="button" onClick={handleSave} className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm">
              <Save className="w-4 h-4" /> Save SEO Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WebsiteSettingsPage() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { notify } = useToast();
  const { refreshCms } = useCms();

  useEffect(() => {
    apiFetch<{ settings: Record<string, string> }>('/api/admin/settings').then(({ data }) => {
      if (data?.settings) setForm(data.settings);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const { error } = await apiFetch('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (error) notify('error', error);
    else {
      await refreshCms();
      notify('success', 'Website settings updated across public site.');
    }
  };

  if (loading) return <LoadingSkeleton />;

  const fields: { key: string; label: string; full?: boolean }[] = [
    { key: 'company_name', label: 'Company Name' },
    { key: 'website_name', label: 'Website Title' },
    { key: 'logo_url', label: 'Logo URL' },
    { key: 'official_email', label: 'Official Email' },
    { key: 'phone_number', label: 'Telephone' },
    { key: 'address', label: 'Business Address' },
    { key: 'business_hours', label: 'Business Hours' },
    { key: 'social_linkedin', label: 'LinkedIn URL' },
    { key: 'header_cta_text', label: 'Header CTA Text' },
    { key: 'header_cta_url', label: 'Header CTA URL' },
    { key: 'ga_measurement_id', label: 'Google Analytics 4 Measurement ID (e.g. G-VW5QQ2WNB0)' },
    { key: 'ga_embed_url', label: 'Looker Studio / GA4 Live Report Embed URL (Optional)' },
    { key: 'copyright_text', label: 'Copyright Text', full: true },
    { key: 'footer_description', label: 'Footer Company Description', full: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <AdminBreadcrumb items={[{ label: 'Website Settings' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">Website Settings</h1>
        </div>
        <button type="button" disabled={saving} onClick={handleSave} className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm">
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <div className="bg-white border border-[#E5EAF0] rounded-sm p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {fields.map((f) => (
          <div key={f.key} className={f.full ? 'sm:col-span-2' : ''}>
            <label className="block text-xs font-semibold uppercase text-[#142D45] mb-1">{f.label}</label>
            <input
              type="text"
              value={form[f.key] || ''}
              onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-[#E5EAF0] rounded-sm"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
