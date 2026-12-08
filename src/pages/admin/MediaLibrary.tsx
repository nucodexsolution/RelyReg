import { useEffect, useState, ChangeEvent } from 'react';
import { Upload, Copy, Trash2, FileText } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { logAdminActivity } from '../../lib/cms';
import { useToast } from '../../contexts/ToastContext';
import {
  AdminBreadcrumb,
  ConfirmationDialog,
  EmptyState,
  LoadingSkeleton,
  SearchBar,
} from '../../components/admin/AdminUI';

const folders = ['website', 'services', 'articles', 'industries', 'documents', 'branding'] as const;

export function MediaLibrary() {
  const [assets, setAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [folder, setFolder] = useState<(typeof folders)[number]>('website');
  const [filterFolder, setFilterFolder] = useState('all');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<any>(null);
  const { notify } = useToast();

  const load = async () => {
    if (!supabase) return setLoading(false);
    setLoading(true);
    const { data, error } = await supabase
      .from('media_assets')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) notify('error', error.message);
    setAssets(data || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !supabase) return;

    if (file.size > 10 * 1024 * 1024) {
      notify('error', 'File exceeds 10 MB limit.');
      return;
    }

    setUploading(true);
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const storagePath = `${folder}/${safeName}`;

    const { error: uploadErr } = await supabase.storage
      .from('relyreg-media')
      .upload(storagePath, file, { upsert: false });

    if (uploadErr) {
      notify('error', uploadErr.message);
      setUploading(false);
      return;
    }

    const { data: pub } = supabase.storage.from('relyreg-media').getPublicUrl(storagePath);

    const { error: dbErr } = await supabase.from('media_assets').insert({
      file_name: file.name,
      storage_path: storagePath,
      public_url: pub.publicUrl,
      folder,
      mime_type: file.type || 'application/octet-stream',
      size_bytes: file.size,
      alt_text: file.name.replace(/\.[^.]+$/, ''),
    });

    setUploading(false);
    if (dbErr) notify('error', dbErr.message);
    else {
      await logAdminActivity('Uploaded Media', 'media', storagePath, { fileName: file.name });
      notify('success', 'File uploaded to Media Library.');
      load();
    }
  };

  const handleDelete = async () => {
    if (!supabase || !deleteTarget) return;
    await supabase.storage.from('relyreg-media').remove([deleteTarget.storage_path]);
    await supabase.from('media_assets').delete().eq('id', deleteTarget.id);
    await logAdminActivity('Deleted Media', 'media', deleteTarget.id, { fileName: deleteTarget.file_name });
    notify('success', 'Media asset removed.');
    setDeleteTarget(null);
    load();
  };

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url);
    notify('info', 'Public URL copied to clipboard.');
  };

  const filtered = assets.filter((a) => {
    const matchesFolder = filterFolder === 'all' || a.folder === filterFolder;
    const matchesSearch =
      !search.trim() ||
      a.file_name.toLowerCase().includes(search.toLowerCase()) ||
      (a.alt_text || '').toLowerCase().includes(search.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <AdminBreadcrumb items={[{ label: 'Media Library' }]} />
          <h1 className="font-heading text-2xl font-extrabold text-[#142D45] mt-1">Media Library</h1>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={folder}
            onChange={(e) => setFolder(e.target.value as (typeof folders)[number])}
            className="px-3 py-2 text-xs bg-white border border-[#E5EAF0] rounded-sm"
          >
            {folders.map((f) => (
              <option key={f} value={f}>/{f}/</option>
            ))}
          </select>

          <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#142D45] hover:bg-[#176B9B] text-white text-xs font-semibold rounded-sm cursor-pointer">
            <Upload className="w-4 h-4" />
            {uploading ? 'Uploading...' : 'Upload File'}
            <input
              type="file"
              accept="image/*,.pdf,.doc,.docx"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SearchBar value={search} onChange={setSearch} placeholder="Search files or alt text..." />
        <select
          value={filterFolder}
          onChange={(e) => setFilterFolder(e.target.value)}
          className="px-3 py-2 text-xs bg-white border border-[#E5EAF0] rounded-sm"
        >
          <option value="all">All Folders</option>
          {folders.map((f) => (
            <option key={f} value={f}>/{f}/</option>
          ))}
        </select>
      </div>

      {loading ? (
        <LoadingSkeleton />
      ) : filtered.length === 0 ? (
        <EmptyState title="No Media Assets" description="Upload images or PDF documents to Supabase Storage." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((asset) => {
            const isImage = asset.mime_type?.startsWith('image/');
            return (
              <div key={asset.id} className="bg-white border border-[#E5EAF0] rounded-sm overflow-hidden flex flex-col">
                <div className="h-36 bg-[#F5F7FA] flex items-center justify-center overflow-hidden border-b border-[#E5EAF0]">
                  {isImage ? (
                    <img src={asset.public_url} alt={asset.alt_text || asset.file_name} className="w-full h-full object-cover" />
                  ) : (
                    <FileText className="w-10 h-10 text-[#176B9B]" />
                  )}
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-[#142D45] truncate">{asset.file_name}</div>
                    <div className="text-[11px] text-[#687787] mt-0.5">/{asset.folder}/</div>
                  </div>
                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#E5EAF0]">
                    <button
                      type="button"
                      onClick={() => copyUrl(asset.public_url)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#176B9B] hover:underline"
                    >
                      <Copy className="w-3.5 h-3.5" /> Copy URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(asset)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmationDialog
        open={Boolean(deleteTarget)}
        title="Delete Media File"
        message={`Remove "${deleteTarget?.file_name}"? Make sure it is no longer referenced by published content.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
