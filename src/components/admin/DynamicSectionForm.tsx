import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Code2,
  Plus,
  Trash2,
} from 'lucide-react';
import type { SectionStyle } from '../../lib/cmsTypes.ts';
import { ImageInputField } from './AdminUiPrimitives.tsx';
import { MediaPickerModal } from './MediaManager.tsx';

function humanizeKey(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function isImageFieldKey(key: string): boolean {
  const lower = key.toLowerCase();
  return (
    lower === 'image' ||
    lower === 'src' ||
    lower === 'portrait' ||
    lower === 'thumbnail' ||
    lower === 'campusphoto' ||
    lower === 'logo' ||
    lower.endsWith('image') ||
    lower.endsWith('url') && (lower.includes('img') || lower.includes('logo') || lower.includes('banner') || lower.includes('icon'))
  );
}

function isLongTextKey(key: string, val: string): boolean {
  const lower = key.toLowerCase();
  return (
    lower === 'body' ||
    lower === 'summary' ||
    lower === 'description' ||
    lower === 'answer' ||
    lower === 'quote' ||
    lower === 'subtitle' ||
    lower === 'about' ||
    val.length > 90 ||
    val.includes('\n')
  );
}

interface DynamicSectionFormProps {
  title: string;
  contentJson: Record<string, unknown>;
  styleJson: SectionStyle;
  onTitleChange: (title: string) => void;
  onContentChange: (next: Record<string, unknown>) => void;
  onStyleChange: (next: SectionStyle) => void;
}

export const DynamicSectionForm: React.FC<DynamicSectionFormProps> = ({
  title,
  contentJson,
  styleJson,
  onTitleChange,
  onContentChange,
  onStyleChange,
}) => {
  const [jsonMode, setJsonMode] = useState(false);
  const [jsonDraft, setJsonDraft] = useState('');
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [pickerTarget, setPickerTarget] = useState<{ path: Array<string | number> } | null>(null);
  const [collapsedArrays, setCollapsedArrays] = useState<Record<string, boolean>>({});

  const setValueAtPath = (
    root: Record<string, unknown>,
    path: Array<string | number>,
    nextVal: unknown
  ): Record<string, unknown> => {
    const clone = structuredClone(root) as Record<string, unknown>;
    let cursor: unknown = clone;
    for (let i = 0; i < path.length - 1; i++) {
      const seg = path[i]!;
      cursor = (cursor as Record<string | number, unknown>)[seg];
    }
    const last = path[path.length - 1]!;
    (cursor as Record<string | number, unknown>)[last] = nextVal;
    return clone;
  };

  const getBlankItemLike = (arr: unknown[]): unknown => {
    if (arr.length === 0) return '';
    const sample = arr[0];
    if (typeof sample === 'string') return '';
    if (typeof sample === 'number') return 0;
    if (sample && typeof sample === 'object' && !Array.isArray(sample)) {
      const blank: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(sample)) {
        if (typeof v === 'string') blank[k] = k === 'id' ? `item-${Date.now()}` : '';
        else if (typeof v === 'number') blank[k] = 0;
        else if (typeof v === 'boolean') blank[k] = false;
        else if (Array.isArray(v)) blank[k] = [];
        else blank[k] = '';
      }
      return blank;
    }
    return '';
  };

  const renderField = (key: string, value: unknown, path: Array<string | number>): React.ReactNode => {
    const pathId = path.join('.');

    if (typeof value === 'boolean') {
      return (
        <label key={pathId} className="flex items-center justify-between gap-3 py-2 px-3 rounded-lg border border-[#E5DAC3] bg-white cursor-pointer">
          <span className="text-xs font-semibold text-[#31443A]">{humanizeKey(key)}</span>
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => onContentChange(setValueAtPath(contentJson, path, e.target.checked))}
            className="w-4 h-4 accent-[#0F3D24]"
          />
        </label>
      );
    }

    if (typeof value === 'number') {
      return (
        <div key={pathId} className="space-y-1">
          <label className="block text-xs font-semibold text-[#31443A]">{humanizeKey(key)}</label>
          <input
            type="number"
            value={Number.isFinite(value) ? value : 0}
            onChange={(e) =>
              onContentChange(setValueAtPath(contentJson, path, Number(e.target.value)))
            }
            className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white text-[#14251C] tabular-nums focus:outline-none focus:border-[#0F3D24]"
          />
        </div>
      );
    }

    if (typeof value === 'string') {
      if (isImageFieldKey(key)) {
        return (
          <ImageInputField
            key={pathId}
            label={humanizeKey(key)}
            value={value}
            onChange={(nextUrl) => onContentChange(setValueAtPath(contentJson, path, nextUrl))}
            onOpenPicker={() => setPickerTarget({ path })}
          />
        );
      }

      if (key === 'imagePosition') {
        return (
          <div key={pathId} className="space-y-1">
            <label className="block text-xs font-semibold text-[#31443A]">{humanizeKey(key)}</label>
            <select
              value={value}
              onChange={(e) => onContentChange(setValueAtPath(contentJson, path, e.target.value))}
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white"
            >
              <option value="right">Right</option>
              <option value="left">Left</option>
            </select>
          </div>
        );
      }

      if (isLongTextKey(key, value)) {
        return (
          <div key={pathId} className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-xs font-semibold text-[#31443A]">{humanizeKey(key)}</label>
              {key.toLowerCase() === 'body' && (
                <div className="flex items-center gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() =>
                      onContentChange(setValueAtPath(contentJson, path, `${value}\n\n## New Heading`))
                    }
                    className="px-1.5 py-0.5 rounded border border-[#DFD4BC] bg-[#FAF8F3] hover:bg-[#EFE8D8] cursor-pointer"
                  >
                    + Heading
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onContentChange(setValueAtPath(contentJson, path, `${value}\n- Bullet item`))
                    }
                    className="px-1.5 py-0.5 rounded border border-[#DFD4BC] bg-[#FAF8F3] hover:bg-[#EFE8D8] cursor-pointer"
                  >
                    + Bullet
                  </button>
                </div>
              )}
            </div>
            <textarea
              rows={Math.min(8, Math.max(3, value.split('\n').length + 1))}
              value={value}
              onChange={(e) => onContentChange(setValueAtPath(contentJson, path, e.target.value))}
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white text-[#14251C] leading-relaxed focus:outline-none focus:border-[#0F3D24]"
            />
          </div>
        );
      }

      return (
        <div key={pathId} className="space-y-1">
          <label className="block text-xs font-semibold text-[#31443A]">{humanizeKey(key)}</label>
          <input
            type="text"
            value={value}
            onChange={(e) => onContentChange(setValueAtPath(contentJson, path, e.target.value))}
            className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white text-[#14251C] focus:outline-none focus:border-[#0F3D24]"
          />
        </div>
      );
    }

    if (Array.isArray(value)) {
      const isCollapsed = collapsedArrays[pathId] ?? value.length > 5;
      const moveItem = (idx: number, dir: -1 | 1) => {
        const nextIdx = idx + dir;
        if (nextIdx < 0 || nextIdx >= value.length) return;
        const nextArr = [...value];
        const [item] = nextArr.splice(idx, 1);
        nextArr.splice(nextIdx, 0, item);
        onContentChange(setValueAtPath(contentJson, path, nextArr));
      };
      const removeItem = (idx: number) => {
        const nextArr = value.filter((_, i) => i !== idx);
        onContentChange(setValueAtPath(contentJson, path, nextArr));
      };
      const addItem = () => {
        const nextArr = [...value, getBlankItemLike(value)];
        onContentChange(setValueAtPath(contentJson, path, nextArr));
        setCollapsedArrays((prev) => ({ ...prev, [pathId]: false }));
      };

      return (
        <div key={pathId} className="rounded-xl border border-[#DFD4BC] bg-[#FAF8F3] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#EFE8D8]/70 border-b border-[#DFD4BC] flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setCollapsedArrays((prev) => ({ ...prev, [pathId]: !prev[pathId] }))}
              className="flex items-center gap-2 text-xs font-semibold text-[#0F3D24] cursor-pointer"
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isCollapsed ? '-rotate-90' : ''}`} />
              <span>{humanizeKey(key)}</span>
              <span className="text-[#6A7970] font-normal tabular-nums">({value.length})</span>
            </button>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0F3D24] text-[#FCF9F2] text-[11px] font-semibold hover:bg-[#134A2C] cursor-pointer"
            >
              <Plus className="w-3 h-3" /> Add Item
            </button>
          </div>
          {!isCollapsed && (
            <div className="p-3 space-y-3">
              {value.length === 0 ? (
                <p className="text-xs text-[#6A7970] text-center py-3">
                  No items yet. Click “Add Item” to create one.
                </p>
              ) : (
                value.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#E5DAC3] bg-white p-3 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F0E8D7]">
                      <span className="text-[11px] font-semibold text-[#6A7970]">
                        #{idx + 1}
                        {item && typeof item === 'object' && !Array.isArray(item)
                          ? (() => {
                              const rec = item as Record<string, unknown>;
                              const preview = rec['title'] || rec['label'] || rec['name'] || rec['partner'] || rec['question'] || rec['caption'];
                              return preview ? ` · ${String(preview).slice(0, 42)}` : '';
                            })()
                          : ''}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveItem(idx, -1)}
                          disabled={idx === 0}
                          className="p-1 rounded hover:bg-[#EFE8D8] disabled:opacity-30 cursor-pointer"
                          aria-label="Move item up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveItem(idx, 1)}
                          disabled={idx === value.length - 1}
                          className="p-1 rounded hover:bg-[#EFE8D8] disabled:opacity-30 cursor-pointer"
                          aria-label="Move item down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          className="p-1 rounded text-[#8F2D24] hover:bg-[#FDF1EE] cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    {item && typeof item === 'object' && !Array.isArray(item) ? (
                      <div className="space-y-2.5">
                        {Object.entries(item as Record<string, unknown>).map(([childK, childV]) =>
                          renderField(childK, childV, [...path, idx, childK])
                        )}
                      </div>
                    ) : (
                      renderField(`item ${idx + 1}`, item, [...path, idx])
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      );
    }

    if (value && typeof value === 'object') {
      return (
        <div key={pathId} className="rounded-xl border border-[#DFD4BC] bg-[#FAF8F3] p-4 space-y-3">
          <h4 className="text-xs font-semibold text-[#0F3D24]">{humanizeKey(key)}</h4>
          {Object.entries(value as Record<string, unknown>).map(([ck, cv]) =>
            renderField(ck, cv, [...path, ck])
          )}
        </div>
      );
    }

    return null;
  };

  const toggleJsonMode = () => {
    if (!jsonMode) {
      setJsonDraft(JSON.stringify(contentJson, null, 2));
      setJsonError(null);
      setJsonMode(true);
    } else {
      try {
        const parsed = JSON.parse(jsonDraft);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          onContentChange(parsed as Record<string, unknown>);
          setJsonError(null);
          setJsonMode(false);
        } else {
          setJsonError('JSON root must be an object.');
        }
      } catch (err) {
        setJsonError(err instanceof Error ? err.message : 'Invalid JSON');
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Section Header & Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5DAC3]">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-[11px] font-semibold text-[#6A7970] mb-1">
            Section Label (Internal Tree Name)
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => onTitleChange(e.target.value)}
            className="w-full px-3 py-2 text-sm font-semibold rounded-lg border border-[#DFD4BC] bg-white text-[#0F3D24]"
          />
        </div>
        <button
          type="button"
          onClick={toggleJsonMode}
          className="mt-4 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DFD4BC] bg-white hover:bg-[#EFE8D8] text-xs font-semibold text-[#31443A] cursor-pointer whitespace-nowrap"
        >
          <Code2 className="w-3.5 h-3.5" />
          {jsonMode ? 'Apply & Return to Visual Form' : 'Edit Raw JSON'}
        </button>
      </div>

      {/* Style options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl border border-[#E5DAC3] bg-[#FCF9F2]">
        <div>
          <label className="block text-[11px] font-semibold text-[#52645A] mb-1">Background</label>
          <select
            value={styleJson.background || 'ivory'}
            onChange={(e) =>
              onStyleChange({
                ...styleJson,
                background: e.target.value as SectionStyle['background'],
              })
            }
            className="w-full px-2.5 py-1.5 text-xs rounded border border-[#DFD4BC] bg-white"
          >
            <option value="ivory">Warm Ivory</option>
            <option value="white">Crisp White</option>
            <option value="parchment">Parchment</option>
            <option value="forest">Deep Forest Green</option>
            <option value="espresso">Heritage Espresso</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#52645A] mb-1">Vertical Spacing</label>
          <select
            value={styleJson.spacing || 'normal'}
            onChange={(e) =>
              onStyleChange({
                ...styleJson,
                spacing: e.target.value as SectionStyle['spacing'],
              })
            }
            className="w-full px-2.5 py-1.5 text-xs rounded border border-[#DFD4BC] bg-white"
          >
            <option value="compact">Compact</option>
            <option value="normal">Standard</option>
            <option value="spacious">Spacious</option>
          </select>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#52645A] mb-1">Text Alignment</label>
          <select
            value={styleJson.alignment || 'left'}
            onChange={(e) =>
              onStyleChange({
                ...styleJson,
                alignment: e.target.value as SectionStyle['alignment'],
              })
            }
            className="w-full px-2.5 py-1.5 text-xs rounded border border-[#DFD4BC] bg-white"
          >
            <option value="left">Left Aligned</option>
            <option value="center">Centered</option>
          </select>
        </div>
      </div>

      {/* Form vs JSON */}
      {jsonMode ? (
        <div className="space-y-2">
          {jsonError && (
            <p className="text-xs text-[#8F2D24] bg-[#FDF1EE] border border-[#C95C4C]/30 rounded-lg px-3 py-2">
              {jsonError}
            </p>
          )}
          <textarea
            rows={20}
            value={jsonDraft}
            onChange={(e) => setJsonDraft(e.target.value)}
            className="w-full font-mono text-xs p-4 rounded-xl border border-[#DFD4BC] bg-[#0B1C13] text-[#F4E1AC] leading-relaxed focus:outline-none"
          />
        </div>
      ) : (
        <div className="space-y-4">
          {Object.entries(contentJson).map(([k, v]) => renderField(k, v, [k]))}
        </div>
      )}

      <MediaPickerModal
        open={Boolean(pickerTarget)}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (!pickerTarget) return;
          onContentChange(setValueAtPath(contentJson, pickerTarget.path, url));
          setPickerTarget(null);
        }}
      />
    </div>
  );
};
