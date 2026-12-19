import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Crop,
  Image as ImageIcon,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth.tsx';
import type { MediaAssetDTO } from '../../lib/cmsTypes.ts';
import { SafeImage } from '../MotionPrimitives.tsx';
import { ConfirmModal, useToast } from './AdminUiPrimitives.tsx';

const CATEGORIES = ['All', 'Hero', 'Campus', 'Labs', 'Events', 'Faculty', 'Logos', 'Uploads'];

const ASPECT_PRESETS: Array<{ label: string; ratio: number | null }> = [
  { label: 'Original', ratio: null },
  { label: '16:9', ratio: 16 / 9 },
  { label: '4:3', ratio: 4 / 3 },
  { label: '1:1', ratio: 1 },
  { label: '3:4', ratio: 3 / 4 },
];

async function compressAndCropImage(
  file: File,
  ratio: number | null,
  quality = 0.86
): Promise<{ blob: Blob; fileName: string; mimeType: string; width: number; height: number }> {
  if (file.type === 'image/svg+xml' || file.type === 'video/mp4') {
    return {
      blob: file,
      fileName: file.name,
      mimeType: file.type,
      width: 0,
      height: 0,
    };
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode image'));
      el.src = objectUrl;
    });

    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;
    if (ratio && sw > 0 && sh > 0) {
      const currentRatio = sw / sh;
      if (currentRatio > ratio) {
        sw = Math.round(sh * ratio);
        sx = Math.round((img.naturalWidth - sw) / 2);
      } else {
        sh = Math.round(sw / ratio);
        sy = Math.round((img.naturalHeight - sh) / 2);
      }
    }

    const maxEdge = 1600;
    const scale = Math.min(1, maxEdge / Math.max(sw, sh, 1));
    const dw = Math.max(1, Math.round(sw * scale));
    const dh = Math.max(1, Math.round(sh * scale));

    const canvas = document.createElement('canvas');
    canvas.width = dw;
    canvas.height = dh;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas unavailable');
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Compression failed'))),
        'image/webp',
        quality
      );
    });

    const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';
    return {
      blob,
      fileName: `${baseName}.webp`,
      mimeType: 'image/webp',
      width: dw,
      height: dh,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

interface MediaLibraryViewProps {
  pickerMode?: boolean;
  onSelect?: (url: string, altText?: string) => void;
  onClose?: () => void;
}

export const MediaManager: React.FC<MediaLibraryViewProps> = ({
  pickerMode = false,
  onSelect,
  onClose,
}) => {
  const { authFetch } = useAdminAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [media, setMedia] = useState<MediaAssetDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [uploadCategory, setUploadCategory] = useState('Uploads');
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [editingAlt, setEditingAlt] = useState<MediaAssetDTO | null>(null);
  const [altDraft, setAltDraft] = useState('');
  const [catDraft, setCatDraft] = useState('Uploads');
  const [deleteTarget, setDeleteTarget] = useState<MediaAssetDTO | null>(null);
  const [pendingCropFile, setPendingCropFile] = useState<File | null>(null);
  const [pendingCropUrl, setPendingCropUrl] = useState<string>('');
  const [cropRatio, setCropRatio] = useState<number | null>(null);

  const loadMedia = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('q', search.trim());
      if (category !== 'All') params.set('category', category);
      const res = await authFetch(`/api/media?${params.toString()}`);
      const data = await res.json();
      if (res.ok) {
        setMedia(Array.isArray(data.media) ? data.media : []);
      } else {
        showToast(data.error || 'Could not load media library.', 'error');
      }
    } catch {
      showToast('Failed to fetch media files.', 'error');
    } finally {
      setLoading(false);
    }
  }, [authFetch, category, search, showToast]);

  useEffect(() => {
    void loadMedia();
  }, [loadMedia]);

  const uploadProcessedFile = async (file: File, ratio: number | null) => {
    setUploading(true);
    try {
      const processed = await compressAndCropImage(file, ratio);
      const fd = new FormData();
      fd.append('file', new File([processed.blob], processed.fileName, { type: processed.mimeType }));
      fd.append('category', uploadCategory);
      fd.append('altText', file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '));
      if (processed.width) fd.append('width', String(processed.width));
      if (processed.height) fd.append('height', String(processed.height));

      const res = await authFetch('/api/media/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Upload failed.', 'error');
        return;
      }
      showToast(`Uploaded ${processed.fileName}`);
      await loadMedia();
      if (pickerMode && onSelect && data.asset?.url) {
        onSelect(data.asset.url, data.asset.altText);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Upload failed.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    if (files.length === 1 && files[0]!.type.startsWith('image/') && files[0]!.type !== 'image/svg+xml') {
      const file = files[0]!;
      const url = URL.createObjectURL(file);
      setPendingCropFile(file);
      setPendingCropUrl(url);
      setCropRatio(null);
      return;
    }
    void (async () => {
      for (const file of Array.from(files)) {
        await uploadProcessedFile(file, null);
      }
    })();
  };

  const confirmCropAndUpload = async () => {
    if (!pendingCropFile) return;
    const file = pendingCropFile;
    const url = pendingCropUrl;
    setPendingCropFile(null);
    setPendingCropUrl('');
    await uploadProcessedFile(file, cropRatio);
    if (url) URL.revokeObjectURL(url);
  };

  const handleSaveAlt = async () => {
    if (!editingAlt) return;
    try {
      const res = await authFetch(`/api/media/${editingAlt.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ altText: altDraft, category: catDraft }),
      });
      if (!res.ok) {
        showToast('Could not update media details.', 'error');
        return;
      }
      showToast('Updated media details');
      setEditingAlt(null);
      await loadMedia();
    } catch {
      showToast('Update failed.', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await authFetch(`/api/media/${deleteTarget.id}`, { method: 'DELETE' });
      if (!res.ok) {
        showToast('Could not delete media asset.', 'error');
        return;
      }
      showToast('Media deleted');
      setDeleteTarget(null);
      await loadMedia();
    } catch {
      showToast('Delete failed.', 'error');
    }
  };

  const copyUrl = (item: MediaAssetDTO) => {
    void navigator.clipboard?.writeText(item.url);
    setCopiedId(item.id);
    showToast('Copied image URL', 'info');
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D24]">
            {pickerMode ? 'Select or Upload Media' : 'Media Library'}
          </h1>
          <p className="text-sm text-[#52645A] mt-0.5">
            Upload JPG, PNG, WebP, SVG, or MP4 · Automatic WebP optimization & aspect-ratio cropper.
          </p>
        </div>
        {pickerMode && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border border-[#DFD4BC] text-[#31443A] hover:bg-[#EFE8D8] cursor-pointer"
            aria-label="Close media picker"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Drop zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`rounded-xl border-2 border-dashed p-6 flex flex-col sm:flex-row items-center justify-between gap-4 transition ${
          dragActive
            ? 'border-[#0F3D24] bg-[#0F3D24]/8'
            : 'border-[#D2AC58]/55 bg-[#FCF9F2]'
        }`}
      >
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg bg-[#0F3D24] text-[#F0DC9E] flex items-center justify-center shrink-0">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#0F3D24]">
              {uploading ? 'Optimizing & uploading…' : 'Drop images or videos here to upload'}
            </p>
            <p className="text-xs text-[#52645A]">
              Single image uploads open the aspect-ratio cropper automatically. Max 8 MB per file.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <select
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value)}
            aria-label="Upload folder"
            className="text-xs px-3 py-2 rounded-lg border border-[#DFD4BC] bg-white text-[#14251C]"
          >
            {CATEGORIES.filter((c) => c !== 'All').map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/svg+xml,video/mp4"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#0F3D24] text-[#FCF9F2] hover:bg-[#134A2C] cursor-pointer whitespace-nowrap"
          >
            {uploading ? 'Uploading…' : 'Choose Files'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFE8D8]">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer whitespace-nowrap ${
                category === c
                  ? 'bg-[#0F3D24] text-[#FCF9F2]'
                  : 'text-[#31443A] hover:text-[#0F3D24]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#6A7970] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search file or alt text…"
            className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-[#DFD4BC] bg-white text-[#14251C] focus:outline-none focus:border-[#0F3D24]"
          />
        </div>
      </div>

      {/* Media grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="aspect-[4/3] rounded-lg bg-[#EFE8D8] animate-pulse" />
          ))}
        </div>
      ) : media.length === 0 ? (
        <div className="rounded-xl border border-[#E9DEC7] bg-[#FCF9F2] p-12 text-center">
          <ImageIcon className="w-8 h-8 text-[#7B8B82] mx-auto mb-2" />
          <p className="text-sm font-semibold text-[#0F3D24]">No media files found</p>
          <p className="text-xs text-[#52645A] mt-1">Upload an image above or clear your search filter.</p>
        </div>
      ) : (
        <div className={`grid gap-4 ${pickerMode ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'}`}>
          {media.map((item) => (
            <article
              key={item.id}
              className="group rounded-lg border border-[#E5DAC3] bg-white overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={() => {
                  if (pickerMode && onSelect) {
                    onSelect(item.url, item.altText);
                  } else {
                    setEditingAlt(item);
                    setAltDraft(item.altText);
                    setCatDraft(item.category);
                  }
                }}
                className="relative aspect-[4/3] bg-[#082415] overflow-hidden cursor-pointer text-left"
              >
                {item.mimeType === 'video/mp4' ? (
                  <video src={item.url} className="w-full h-full object-cover" muted />
                ) : (
                  <SafeImage
                    src={item.url}
                    alt={item.altText || item.fileName}
                    className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                )}
                {pickerMode && (
                  <div className="absolute inset-0 bg-[#082415]/0 group-hover:bg-[#082415]/45 transition flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 px-3 py-1.5 rounded-md bg-[#F0DC9E] text-[#082415] text-xs font-bold">
                      Use Image
                    </span>
                  </div>
                )}
              </button>
              <div className="p-2.5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#14251C] truncate" title={item.fileName}>
                    {item.fileName}
                  </p>
                  <p className="text-[11px] text-[#6A7970] truncate">
                    {item.category}
                    {item.width && item.height ? ` · ${item.width}×${item.height}` : ''}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-[#F0E8D7]">
                  <button
                    type="button"
                    onClick={() => copyUrl(item)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0F3D24] hover:text-[#8C6A22] cursor-pointer"
                  >
                    {copiedId === item.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    {copiedId === item.id ? 'Copied' : 'Copy URL'}
                  </button>
                  {!pickerMode && (
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="text-[#8F2D24] hover:text-[#5F1C16] cursor-pointer p-0.5"
                      aria-label={`Delete ${item.fileName}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Crop & Optimize Modal before single image upload */}
      {pendingCropFile && pendingCropUrl && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center bg-black/65 p-4">
          <div className="w-full max-w-xl rounded-xl border border-[#D2AC58]/40 bg-[#FCF9F2] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Crop className="w-4 h-4 text-[#0F3D24]" />
                <h3 className="font-serif text-lg font-semibold text-[#0F3D24]">
                  Adjust Crop & Optimize (WebP)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(pendingCropUrl);
                  setPendingCropFile(null);
                  setPendingCropUrl('');
                }}
                className="text-[#52645A] hover:text-[#0F3D24] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#082415] flex items-center justify-center border border-[#E5DAC3]">
              <img
                src={pendingCropUrl}
                alt="Crop preview"
                style={cropRatio ? { aspectRatio: String(cropRatio), objectFit: 'cover', maxHeight: '100%' } : { maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                className="border border-[#F0DC9E]/40"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {ASPECT_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setCropRatio(p.ratio)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
                    cropRatio === p.ratio
                      ? 'bg-[#0F3D24] text-[#FCF9F2] border-[#0F3D24]'
                      : 'bg-white text-[#31443A] border-[#DFD4BC]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(pendingCropUrl);
                  setPendingCropFile(null);
                  setPendingCropUrl('');
                }}
                className="px-4 py-2 text-sm rounded-lg border border-[#D8CBB0] text-[#31443A] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void confirmCropAndUpload()}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0F3D24] text-[#FCF9F2] hover:bg-[#134A2C] cursor-pointer"
              >
                Compress & Upload
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alt text edit modal */}
      {editingAlt && (
        <div className="fixed inset-0 z-[125] flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#DFD4BC] bg-[#FCF9F2] p-6 shadow-2xl space-y-4">
            <h3 className="font-serif text-lg font-semibold text-[#0F3D24]">Edit Media Metadata</h3>
            <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#082415]">
              <SafeImage src={editingAlt.url} alt={editingAlt.altText} className="w-full h-full object-contain" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Alt Text (Accessibility & SEO)</label>
              <input
                type="text"
                value={altDraft}
                onChange={(e) => setAltDraft(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Folder / Category</label>
              <select
                value={catDraft}
                onChange={(e) => setCatDraft(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditingAlt(null)} className="px-4 py-2 text-sm rounded-lg border border-[#DFD4BC] cursor-pointer">
                Cancel
              </button>
              <button type="button" onClick={() => void handleSaveAlt()} className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0F3D24] text-[#FCF9F2] cursor-pointer">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Media File?"
        description={`Remove "${deleteTarget?.fileName ?? ''}" from the media library? Any pages currently using this URL will show a fallback frame.`}
        confirmLabel="Delete Asset"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
};

export const MediaPickerModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSelect: (url: string, altText?: string) => void;
}> = ({ open, onClose, onSelect }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[115] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-5xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#D2AC58]/45 bg-[#FAF8F3] p-6 shadow-2xl">
        <MediaManager
          pickerMode
          onClose={onClose}
          onSelect={(url, alt) => {
            onSelect(url, alt);
            onClose();
          }}
        />
      </div>
    </div>
  );
};
