import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  GripVertical,
  History,
  Monitor,
  Plus,
  RotateCcw,
  Save,
  Send,
  Smartphone,
  Tablet,
  Trash2,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth.tsx';
import { broadcastCmsUpdate } from '../../lib/cmsContext.tsx';
import {
  SECTION_TEMPLATES,
  type PageDTO,
  type RevisionDTO,
  type SectionDTO,
  type SectionStyle,
  type SectionTemplateDef,
} from '../../lib/cmsTypes.ts';
import { ConfirmModal, useToast } from './AdminUiPrimitives.tsx';
import { DynamicSectionForm } from './DynamicSectionForm.tsx';
import { withNativeDefaults, withSectionDefaults } from '../../data/nativeContent.ts';

function prepareSection(section: SectionDTO): SectionDTO {
  const contentJson = section.sectionType === 'native_page_content'
    ? withNativeDefaults(section.contentJson ?? {})
    : withSectionDefaults(section.sectionType, section.contentJson ?? {});
  return { ...section, contentJson };
}

export const PageEditor: React.FC<{
  pageId: number;
  onBack: () => void;
}> = ({ pageId, onBack }) => {
  const { authFetch } = useAdminAuth();
  const { showToast } = useToast();

  const [page, setPage] = useState<PageDTO | null>(null);
  const [sections, setSections] = useState<SectionDTO[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Working draft state for selected section
  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState<Record<string, unknown>>({});
  const [draftStyle, setDraftStyle] = useState<SectionStyle>({});
  const [hasLocalChanges, setHasLocalChanges] = useState(false);

  // UI panels & modals
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [revisions, setRevisions] = useState<RevisionDTO[]>([]);
  const [deleteSectionTarget, setDeleteSectionTarget] = useState<SectionDTO | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [previewKey, setPreviewKey] = useState(1);
  const [draggedId, setDraggedId] = useState<number | null>(null);

  const loadPage = useCallback(async (keepSelectedId?: number | null) => {
    setLoading(true);
    try {
      const res = await authFetch(`/api/pages/${pageId}`);
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Page not found.', 'error');
        return;
      }
      setPage(data.page);
      const secs: SectionDTO[] = Array.isArray(data.sections) ? data.sections.map(prepareSection) : [];
      setSections(secs);
      const targetId = keepSelectedId ?? selectedId ?? secs[0]?.id ?? null;
      const found = secs.find((s) => s.id === targetId) ?? secs[0] ?? null;
      setSelectedId(found?.id ?? null);
      if (found) {
        setDraftTitle(found.title);
        setDraftContent(found.contentJson ?? {});
        setDraftStyle(found.styleJson ?? {});
        setHasLocalChanges(false);
      }
    } catch {
      showToast('Failed to load page editor.', 'error');
    } finally {
      setLoading(false);
    }
  }, [authFetch, pageId, selectedId, showToast]);

  useEffect(() => {
    void loadPage(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageId]);

  const selectSection = (sec: SectionDTO) => {
    setSelectedId(sec.id);
    setDraftTitle(sec.title);
    setDraftContent(structuredClone(sec.contentJson ?? {}));
    setDraftStyle({ ...(sec.styleJson ?? {}) });
    setHasLocalChanges(false);
  };

  const selectedSection = sections.find((s) => s.id === selectedId) ?? null;

  const persistSection = async (publishNow: boolean) => {
    if (!selectedSection) return;
    setSaving(true);
    try {
      const res = await authFetch(`/api/sections/${selectedSection.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          title: draftTitle,
          contentJson: draftContent,
          styleJson: draftStyle,
          publishNow,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Save failed.', 'error');
        return;
      }
      setSections((prev) =>
        prev.map((s) => (s.id === selectedSection.id ? (data.section as SectionDTO) : s))
      );
      setHasLocalChanges(false);
      broadcastCmsUpdate();
      setPreviewKey((k) => k + 1);
      showToast(publishNow ? 'Published live!' : 'Draft saved');
    } catch {
      showToast('Could not save section.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const publishEntirePage = async () => {
    if (!page) return;
    setSaving(true);
    try {
      if (selectedSection && hasLocalChanges) {
        await authFetch(`/api/sections/${selectedSection.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            title: draftTitle,
            contentJson: draftContent,
            styleJson: draftStyle,
            publishNow: true,
          }),
        });
      }
      const res = await authFetch(`/api/pages/${page.id}/publish`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Publish failed.', 'error');
        return;
      }
      broadcastCmsUpdate();
      setPreviewKey((k) => k + 1);
      showToast('Published live! Website updated immediately.');
      await loadPage(selectedId);
    } catch {
      showToast('Could not publish page.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const toggleVisibility = async (sec: SectionDTO) => {
    try {
      const res = await authFetch(`/api/sections/${sec.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isVisible: !sec.isVisible }),
      });
      const data = await res.json();
      if (!res.ok) return;
      setSections((prev) =>
        prev.map((s) => (s.id === sec.id ? (data.section as SectionDTO) : s))
      );
      broadcastCmsUpdate();
      setPreviewKey((k) => k + 1);
      showToast(sec.isVisible ? 'Section hidden on live site' : 'Section visible on live site');
    } catch {
      showToast('Could not toggle visibility.', 'error');
    }
  };

  const reorderSections = async (nextList: SectionDTO[]) => {
    setSections(nextList);
    try {
      await authFetch('/api/sections/reorder', {
        method: 'POST',
        body: JSON.stringify({ pageId, orderedIds: nextList.map((s) => s.id) }),
      });
      broadcastCmsUpdate();
      setPreviewKey((k) => k + 1);
      showToast('Section order updated live');
    } catch {
      showToast('Could not save order.', 'error');
    }
  };

  const moveSectionByButton = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= sections.length) return;
    const nextList = [...sections];
    const [moved] = nextList.splice(index, 1);
    nextList.splice(nextIdx, 0, moved!);
    void reorderSections(nextList);
  };

  const handleDropOnSection = (targetId: number) => {
    if (draggedId === null || draggedId === targetId) return;
    const fromIdx = sections.findIndex((s) => s.id === draggedId);
    const toIdx = sections.findIndex((s) => s.id === targetId);
    if (fromIdx < 0 || toIdx < 0) return;
    const nextList = [...sections];
    const [moved] = nextList.splice(fromIdx, 1);
    nextList.splice(toIdx, 0, moved!);
    setDraggedId(null);
    void reorderSections(nextList);
  };

  const handleAddSection = async (template: SectionTemplateDef) => {
    setAddModalOpen(false);
    try {
      const res = await authFetch('/api/sections', {
        method: 'POST',
        body: JSON.stringify({
          pageId,
          sectionType: template.type,
          title: template.defaultTitle,
          contentJson: template.defaultContent,
          styleJson: template.defaultStyle,
          isVisible: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not add section.', 'error');
        return;
      }
      const created = data.section as SectionDTO;
      setSections((prev) => [...prev, created]);
      selectSection(created);
      broadcastCmsUpdate();
      setPreviewKey((k) => k + 1);
      showToast(`Added "${template.label}" section`);
    } catch {
      showToast('Add section failed.', 'error');
    }
  };

  const handleDuplicate = async (sec: SectionDTO) => {
    try {
      const res = await authFetch(`/api/sections/${sec.id}/duplicate`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) return;
      await loadPage((data.section as SectionDTO).id);
      showToast('Duplicated section (hidden by default)');
    } catch {
      showToast('Could not duplicate section.', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteSectionTarget) return;
    try {
      const res = await authFetch(`/api/sections/${deleteSectionTarget.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        showToast('Could not delete section.', 'error');
        return;
      }
      const remaining = sections.filter((s) => s.id !== deleteSectionTarget.id);
      setSections(remaining);
      if (selectedId === deleteSectionTarget.id) {
        if (remaining[0]) selectSection(remaining[0]);
        else setSelectedId(null);
      }
      setDeleteSectionTarget(null);
      broadcastCmsUpdate();
      setPreviewKey((k) => k + 1);
      showToast('Section deleted');
    } catch {
      showToast('Delete failed.', 'error');
    }
  };

  const openHistory = async () => {
    if (!selectedSection) return;
    setHistoryOpen(true);
    try {
      const res = await authFetch(`/api/revisions/section/${selectedSection.id}`);
      const data = await res.json();
      setRevisions(Array.isArray(data.revisions) ? data.revisions : []);
    } catch {
      setRevisions([]);
    }
  };

  const restoreRevision = async (revId: number) => {
    try {
      const res = await authFetch(`/api/revisions/${revId}/restore`, { method: 'POST' });
      if (!res.ok) {
        showToast('Restore failed.', 'error');
        return;
      }
      setHistoryOpen(false);
      await loadPage(selectedId);
      setPreviewKey((k) => k + 1);
      showToast('Revision restored to draft');
    } catch {
      showToast('Could not restore revision.', 'error');
    }
  };

  const liveHref = page
    ? page.slug === '/'
      ? '/#/'
      : `/#${page.slug}`
    : '/#/';

  const previewUrl = page
    ? `${page.slug === '/' ? '/' : '/'}?preview=1${page.slug === '/' ? '#/' : `#${page.slug}`}`
    : '/?preview=1#/';

  const previewWidthClass =
    viewport === 'mobile'
      ? 'w-[375px]'
      : viewport === 'tablet'
        ? 'w-[768px]'
        : 'w-full';

  if (loading) {
    return (
      <div className="p-8 text-sm text-[#52645A]">Loading visual section editor…</div>
    );
  }

  if (!page) {
    return (
      <div className="p-8">
        <p className="text-sm text-[#8F2D24]">Page not found.</p>
        <button type="button" onClick={onBack} className="mt-3 text-sm font-semibold text-[#0F3D24] underline cursor-pointer">
          ← Back to Pages
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full -m-4 sm:-m-6 lg:-m-8">
      {/* Sticky Top Action Bar */}
      <div className="sticky top-0 z-20 px-4 sm:px-6 py-3 bg-[#FCF9F2] border-b border-[#DFD4BC] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-lg border border-[#DFD4BC] hover:bg-[#EFE8D8] text-[#0F3D24] cursor-pointer shrink-0"
            aria-label="Back to Pages"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="min-w-0">
            <h1 className="font-serif text-lg sm:text-xl font-semibold text-[#0F3D24] truncate">
              {page.title}
            </h1>
            <p className="text-xs text-[#6A7970] truncate">
              {page.slug} · {page.isPublished ? 'Published' : 'Draft'}
              {hasLocalChanges ? ' · Unsaved edits' : ''}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewOpen((v) => !v)}
            className={`px-3 py-2 text-xs font-semibold rounded-lg border transition cursor-pointer whitespace-nowrap ${
              previewOpen
                ? 'bg-[#0F3D24] text-[#FCF9F2] border-[#0F3D24]'
                : 'bg-white text-[#31443A] border-[#DFD4BC] hover:bg-[#EFE8D8]'
            }`}
          >
            {previewOpen ? 'Hide Preview' : 'Split Preview'}
          </button>
          <button
            type="button"
            onClick={() => void openHistory()}
            disabled={!selectedSection}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[#DFD4BC] bg-white text-[#31443A] hover:bg-[#EFE8D8] disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            <History className="w-3.5 h-3.5" /> History
          </button>
          <button
            type="button"
            disabled={saving || !selectedSection}
            onClick={() => void persistSection(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#0F3D24] bg-white text-[#0F3D24] hover:bg-[#EEF4F0] disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            <Save className="w-3.5 h-3.5" /> Save Draft
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void publishEntirePage()}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg gold-foil-btn disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" /> Publish Live
          </button>
          <a
            href={liveHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg bg-[#082415] text-[#F0DC9E] hover:bg-[#0F3D24] whitespace-nowrap"
          >
            Open Live <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-140px)]">
        {/* Left Panel: Section Tree */}
        <aside className="lg:col-span-3 border-r border-[#DFD4BC] bg-[#FAF8F3] p-4 space-y-3 overflow-y-auto">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-semibold text-[#52645A]">
              Sections ({sections.length})
            </h2>
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0F3D24] text-[#FCF9F2] text-xs font-semibold hover:bg-[#134A2C] cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" /> Add Section
            </button>
          </div>
          {sections.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#D2AC58]/50 p-6 text-center text-xs text-[#6A7970]">
              No sections yet. Click “Add Section” to insert a hero, grid, split feature, or FAQ block.
            </div>
          ) : (
            <div className="space-y-2">
              {sections.map((sec, idx) => {
                const active = sec.id === selectedId;
                return (
                  <div
                    key={sec.id}
                    draggable
                    onDragStart={() => setDraggedId(sec.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDropOnSection(sec.id)}
                    className={`rounded-lg border p-2.5 transition ${
                      active
                        ? 'border-[#0F3D24] bg-white shadow-sm'
                        : 'border-[#E5DAC3] bg-[#FCF9F2] hover:border-[#C9A452]'
                    } ${!sec.isVisible ? 'opacity-65' : ''}`}
                  >
                    <div className="flex items-start gap-2">
                      <GripVertical className="w-4 h-4 text-[#8B9A92] mt-0.5 shrink-0 cursor-grab" />
                      <button
                        type="button"
                        onClick={() => selectSection(sec)}
                        className="flex-1 text-left min-w-0 cursor-pointer"
                      >
                        <p className="text-xs font-semibold text-[#0F3D24] truncate">
                          {sec.title}
                        </p>
                        <p className="text-[11px] text-[#6A7970] truncate">
                          {sec.sectionType.replace(/_/g, ' ')}
                          {sec.isDirty ? ' · Draft' : ''}
                          {!sec.isVisible ? ' · Hidden' : ''}
                        </p>
                      </button>
                    </div>
                    <div className="mt-2 pt-2 border-t border-[#F0E8D7] flex items-center justify-between text-[#52645A]">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveSectionByButton(idx, -1)}
                          disabled={idx === 0}
                          className="p-1 rounded hover:bg-[#EFE8D8] disabled:opacity-25 cursor-pointer"
                          title="Move up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveSectionByButton(idx, 1)}
                          disabled={idx === sections.length - 1}
                          className="p-1 rounded hover:bg-[#EFE8D8] disabled:opacity-25 cursor-pointer"
                          title="Move down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void toggleVisibility(sec)}
                          className="p-1 rounded hover:bg-[#EFE8D8] cursor-pointer"
                          title={sec.isVisible ? 'Hide section' : 'Show section'}
                        >
                          {sec.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleDuplicate(sec)}
                          className="p-1 rounded hover:bg-[#EFE8D8] cursor-pointer"
                          title="Duplicate section"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteSectionTarget(sec)}
                          className="p-1 rounded text-[#8F2D24] hover:bg-[#FDF1EE] cursor-pointer"
                          title="Delete section"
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
        </aside>

        {/* Center/Right Panel: Dynamic Form */}
        <section
          className={`${previewOpen ? 'lg:col-span-5' : 'lg:col-span-9'} p-5 sm:p-6 bg-white overflow-y-auto`}
        >
          {selectedSection ? (
            <DynamicSectionForm
              title={draftTitle}
              contentJson={draftContent}
              styleJson={draftStyle}
              onTitleChange={(t) => {
                setDraftTitle(t);
                setHasLocalChanges(true);
              }}
              onContentChange={(next) => {
                setDraftContent(next);
                setHasLocalChanges(true);
              }}
              onStyleChange={(next) => {
                setDraftStyle(next);
                setHasLocalChanges(true);
              }}
            />
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center">
              <p className="font-serif text-xl text-[#0F3D24]">Select a section to edit</p>
              <p className="text-sm text-[#52645A] mt-1">
                Choose a section from the left tree or add a new block to start building.
              </p>
            </div>
          )}
        </section>

        {/* Optional Split-Screen Live Preview */}
        {previewOpen && (
          <aside className="lg:col-span-4 border-l border-[#DFD4BC] bg-[#E8E2D4] flex flex-col">
            <div className="px-3 py-2 bg-[#082415] text-[#FAF8F3] flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#F0DC9E]">Live Preview</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  className={`p-1.5 rounded cursor-pointer ${viewport === 'desktop' ? 'bg-[#F0DC9E] text-[#082415]' : 'hover:bg-white/10'}`}
                  aria-label="Desktop viewport"
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('tablet')}
                  className={`p-1.5 rounded cursor-pointer ${viewport === 'tablet' ? 'bg-[#F0DC9E] text-[#082415]' : 'hover:bg-white/10'}`}
                  aria-label="Tablet viewport"
                >
                  <Tablet className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  className={`p-1.5 rounded cursor-pointer ${viewport === 'mobile' ? 'bg-[#F0DC9E] text-[#082415]' : 'hover:bg-white/10'}`}
                  aria-label="Mobile viewport"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-3 flex justify-center">
              <iframe
                key={previewKey}
                title="Live Page Preview"
                src={previewUrl}
                className={`${previewWidthClass} min-h-[640px] h-full bg-white rounded-lg border border-[#D2AC58]/40 shadow-md`}
              />
            </div>
          </aside>
        )}
      </div>

      {/* Add Section Template Picker Modal */}
      {addModalOpen && (
        <div className="fixed inset-0 z-[115] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-2xl border border-[#D2AC58]/45 bg-[#FAF8F3] p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">Add Reusable Section</h3>
                <p className="text-xs text-[#52645A]">Pick a styled institutional block to insert onto “{page.title}”.</p>
              </div>
              <button type="button" onClick={() => setAddModalOpen(false)} className="p-2 rounded-lg border border-[#DFD4BC] cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SECTION_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.type}
                  type="button"
                  onClick={() => void handleAddSection(tpl)}
                  className="text-left p-4 rounded-xl border border-[#DFD4BC] bg-white hover:border-[#0F3D24] hover:shadow-md transition cursor-pointer flex flex-col gap-1.5"
                >
                  <span className="font-serif text-base font-semibold text-[#0F3D24]">{tpl.label}</span>
                  <span className="text-xs text-[#52645A] leading-relaxed">{tpl.description}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Revision History Drawer */}
      {historyOpen && (
        <div className="fixed inset-0 z-[115] flex justify-end bg-black/50">
          <div className="w-full max-w-md bg-[#FCF9F2] h-full border-l border-[#DFD4BC] p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-serif text-xl font-semibold text-[#0F3D24]">Revision History</h3>
              <button type="button" onClick={() => setHistoryOpen(false)} className="p-1.5 rounded border border-[#DFD4BC] cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            {revisions.length === 0 ? (
              <p className="text-sm text-[#6A7970]">No previous snapshots saved for this section yet.</p>
            ) : (
              <div className="space-y-3">
                {revisions.map((r) => (
                  <div key={r.id} className="p-4 rounded-lg border border-[#E5DAC3] bg-white space-y-2">
                    <p className="text-xs font-semibold text-[#0F3D24]">{r.label}</p>
                    <p className="text-[11px] text-[#6A7970]">
                      {r.authorEmail} · {new Date(r.createdAt).toLocaleString()}
                    </p>
                    <button
                      type="button"
                      onClick={() => void restoreRevision(r.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F3D24] text-[#FCF9F2] text-xs font-semibold hover:bg-[#134A2C] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Restore Snapshot
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteSectionTarget)}
        title="Delete Section?"
        description={`Permanently delete "${deleteSectionTarget?.title ?? ''}" from this page? You can hide a section instead if you want to keep its content.`}
        confirmLabel="Delete Section"
        onCancel={() => setDeleteSectionTarget(null)}
        onConfirm={() => void handleDelete()}
      />
    </div>
  );
};
