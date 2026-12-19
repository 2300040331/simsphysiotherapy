import React, { useCallback, useEffect, useState } from 'react';
import {
  Copy,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  GripVertical,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth.tsx';
import { broadcastCmsUpdate } from '../../lib/cmsContext.tsx';
import { slugifyTitle, type PageDTO } from '../../lib/cmsTypes.ts';
import { ConfirmModal, useToast } from './AdminUiPrimitives.tsx';

export const PagesManager: React.FC<{
  onEditPage: (pageId: number) => void;
  openCreateInitially?: boolean;
}> = ({ onEditPage, openCreateInitially = false }) => {
  const { authFetch, user } = useAdminAuth();
  const { showToast } = useToast();

  const [pages, setPages] = useState<PageDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [createOpen, setCreateOpen] = useState(openCreateInitially);
  const [deleteTarget, setDeleteTarget] = useState<PageDTO | null>(null);
  const [draggedId, setDraggedId] = useState<number | null>(null);

  // Create modal state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');
  const [showInNavbar, setShowInNavbar] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [template, setTemplate] = useState<'blank' | 'landing' | 'program' | 'events'>('landing');
  const [creating, setCreating] = useState(false);

  const loadPages = useCallback(async () => {
    setLoading(true);
    try {
      const q = search.trim() ? `?q=${encodeURIComponent(search.trim())}` : '';
      const res = await authFetch(`/api/pages${q}`);
      const data = await res.json();
      if (res.ok) setPages(Array.isArray(data.pages) ? data.pages : []);
    } catch {
      showToast('Failed to load pages.', 'error');
    } finally {
      setLoading(false);
    }
  }, [authFetch, search, showToast]);

  useEffect(() => {
    void loadPages();
  }, [loadPages]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await authFetch('/api/pages', {
        method: 'POST',
        body: JSON.stringify({
          title,
          slug: slug || slugifyTitle(title),
          metaTitle,
          metaDescription,
          showInNavbar,
          isPublished,
          template,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not create page.', 'error');
        return;
      }
      broadcastCmsUpdate();
      setCreateOpen(false);
      setTitle('');
      setSlug('');
      setMetaTitle('');
      setMetaDescription('');
      showToast(`Created page "${data.page.title}"`);
      onEditPage(data.page.id);
    } catch {
      showToast('Create failed.', 'error');
    } finally {
      setCreating(false);
    }
  };

  const togglePublish = async (p: PageDTO) => {
    try {
      const res = await authFetch(`/api/pages/${p.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isPublished: !p.isPublished }),
      });
      if (!res.ok) return;
      broadcastCmsUpdate();
      showToast(p.isPublished ? 'Page moved to Draft' : 'Published live!');
      await loadPages();
    } catch {
      showToast('Update failed.', 'error');
    }
  };

  const handleDuplicate = async (p: PageDTO) => {
    try {
      const res = await authFetch(`/api/pages/${p.id}/duplicate`, { method: 'POST' });
      if (!res.ok) return;
      showToast('Page duplicated as Draft');
      await loadPages();
    } catch {
      showToast('Duplicate failed.', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await authFetch(`/api/pages/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not delete page.', 'error');
        return;
      }
      setDeleteTarget(null);
      broadcastCmsUpdate();
      showToast('Page deleted');
      await loadPages();
    } catch {
      showToast('Delete failed.', 'error');
    }
  };

  const handleDropReorder = async (targetId: number) => {
    if (draggedId === null || draggedId === targetId) return;
    const fromIdx = pages.findIndex((p) => p.id === draggedId);
    const toIdx = pages.findIndex((p) => p.id === targetId);
    if (fromIdx < 0 || toIdx < 0) return;
    const next = [...pages];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved!);
    setPages(next);
    setDraggedId(null);
    try {
      await authFetch('/api/pages/reorder', {
        method: 'POST',
        body: JSON.stringify({
          order: next.map((item, i) => ({ id: item.id, navOrder: i })),
        }),
      });
      broadcastCmsUpdate();
      showToast('Navbar order updated live');
    } catch {
      showToast('Reorder failed.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D24]">Pages & Navigation</h1>
          <p className="text-sm text-[#52645A] mt-0.5">
            Drag rows to reorder navigation priority, edit any page visually, or create new pages.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold gold-foil-btn cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4" /> Add New Page
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-[#6A7970] absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search pages by title or URL slug…"
          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white focus:outline-none focus:border-[#0F3D24]"
        />
      </div>

      <div className="rounded-xl border border-[#DFD4BC] bg-white overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-[#E5DAC3] bg-[#FCF9F2] text-xs font-semibold text-[#52645A]">
              <th className="py-3 px-4 w-10" aria-label="Order" />
              <th className="py-3 px-4">Page Title</th>
              <th className="py-3 px-4">URL Slug</th>
              <th className="py-3 px-4">Sections</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F0E8D7] text-sm">
            {loading ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-[#6A7970]">Loading pages…</td>
              </tr>
            ) : pages.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-[#6A7970]">No matching pages found.</td>
              </tr>
            ) : (
              pages.map((p) => (
                <tr
                  key={p.id}
                  draggable
                  onDragStart={() => setDraggedId(p.id)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => void handleDropReorder(p.id)}
                  className="hover:bg-[#FAF8F3] transition"
                >
                  <td className="py-3 px-4 text-[#8B9A92] cursor-grab">
                    <GripVertical className="w-4 h-4" />
                  </td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => onEditPage(p.id)}
                      className="font-semibold text-[#0F3D24] hover:text-[#8C6A22] cursor-pointer text-left"
                    >
                      {p.title}
                    </button>
                    {p.navGroup && (
                      <span className="ml-2 text-xs text-[#6A7970]">· {p.navGroup}</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-[#42554B]">{p.slug}</td>
                  <td className="py-3 px-4 text-xs tabular-nums text-[#42554B]">
                    {p.sectionCount ?? 0}
                    {(p.dirtyCount ?? 0) > 0 && (
                      <span className="ml-1.5 text-[#9A6300]">· {p.dirtyCount} draft</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold">
                    <span className={p.isPublished ? 'text-[#0F3D24]' : 'text-[#8C6A22]'}>
                      {p.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEditPage(p.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#0F3D24] text-[#FCF9F2] text-xs font-semibold hover:bg-[#134A2C] cursor-pointer"
                      >
                        <Edit3 className="w-3 h-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void togglePublish(p)}
                        className="p-1.5 rounded-md border border-[#E5DAC3] hover:bg-[#EFE8D8] cursor-pointer"
                        title={p.isPublished ? 'Unpublish to Draft' : 'Publish Live'}
                      >
                        {p.isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDuplicate(p)}
                        className="p-1.5 rounded-md border border-[#E5DAC3] hover:bg-[#EFE8D8] cursor-pointer"
                        title="Duplicate page"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <a
                        href={p.slug === '/' ? '/#/' : `/#${p.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-md border border-[#E5DAC3] hover:bg-[#EFE8D8]"
                        title="Open live page"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      {user?.role === 'super_admin' && p.slug !== '/' && (
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
                          className="p-1.5 rounded-md border border-[#E5DAC3] text-[#8F2D24] hover:bg-[#FDF1EE] cursor-pointer"
                          title="Delete page"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create Page Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-[115] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <form
            onSubmit={(e) => void handleCreate(e)}
            className="w-full max-w-lg rounded-2xl border border-[#D2AC58]/45 bg-[#FCF9F2] p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">Create New Page</h3>
              <button type="button" onClick={() => setCreateOpen(false)} className="p-1.5 rounded border border-[#DFD4BC] cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Page Title</label>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!slug) setSlug(slugifyTitle(e.target.value));
                }}
                placeholder="e.g. Sports Rehabilitation Clinic"
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="/sports-clinic"
                className="w-full px-3 py-2 text-sm font-mono rounded-lg border border-[#DFD4BC] bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Starter Template</label>
              <select
                value={template}
                onChange={(e) => setTemplate(e.target.value as typeof template)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white"
              >
                <option value="landing">Institutional Landing Page (Hero + Split + CTA)</option>
                <option value="program">Academic Program Page (Overview + FAQs)</option>
                <option value="events">Events & Gallery Page (Grid + Photo Gallery)</option>
                <option value="blank">Blank Page (Start Empty)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">SEO Meta Title</label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Optional custom browser title"
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">SEO Meta Description</label>
              <textarea
                rows={2}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Brief description shown in search results"
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white"
              />
            </div>
            <div className="flex flex-wrap gap-6 pt-1">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#31443A] cursor-pointer">
                <input type="checkbox" checked={showInNavbar} onChange={(e) => setShowInNavbar(e.target.checked)} className="accent-[#0F3D24]" />
                Add to Main Navbar
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#31443A] cursor-pointer">
                <input type="checkbox" checked={isPublished} onChange={(e) => setIsPublished(e.target.checked)} className="accent-[#0F3D24]" />
                Publish Immediately
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-3 border-t border-[#E5DAC3]">
              <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 text-sm rounded-lg border border-[#DFD4BC] cursor-pointer">
                Cancel
              </button>
              <button type="submit" disabled={creating} className="px-5 py-2 text-sm font-bold rounded-lg gold-foil-btn cursor-pointer">
                {creating ? 'Creating…' : 'Create & Edit'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Page?"
        description={`Permanently delete "${deleteTarget?.title ?? ''}" (${deleteTarget?.slug ?? ''}) and all its sections?`}
        confirmLabel="Delete Page"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
};
