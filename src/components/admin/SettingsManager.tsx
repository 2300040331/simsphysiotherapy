import React, { useCallback, useEffect, useState } from 'react';
import { History, Plus, RotateCcw, Send, Trash2, UserPlus, X } from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth.tsx';
import { broadcastCmsUpdate } from '../../lib/cmsContext.tsx';
import type { AdminUserProfile, RevisionDTO, SiteSettingsDTO } from '../../lib/cmsTypes.ts';
import { ImageInputField, useToast } from './AdminUiPrimitives.tsx';
import { MediaPickerModal } from './MediaManager.tsx';

type SettingsTab = 'header' | 'footer' | 'brand' | 'seo' | 'ticker' | 'team';

const HEADING_FONTS = ['Plus Jakarta Sans'];
const BODY_FONTS = ['Plus Jakarta Sans'];

export const SettingsManager: React.FC = () => {
  const { authFetch, user } = useAdminAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState<SettingsTab>('header');
  const [settings, setSettings] = useState<SiteSettingsDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pickerTarget, setPickerTarget] = useState<'logoUrl' | 'faviconUrl' | 'ogImage' | null>(null);

  // Team management (Super Admin)
  const [team, setTeam] = useState<AdminUserProfile[]>([]);
  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<'editor' | 'super_admin'>('editor');
  const [newPassword, setNewPassword] = useState('');

  // History
  const [historyOpen, setHistoryOpen] = useState(false);
  const [revisions, setRevisions] = useState<RevisionDTO[]>([]);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await authFetch('/api/settings');
      const data = await res.json();
      if (res.ok && data.settings) {
        setSettings(data.settings as SiteSettingsDTO);
      }
    } catch {
      showToast('Could not load settings.', 'error');
    } finally {
      setLoading(false);
    }
  }, [authFetch, showToast]);

  const loadTeam = useCallback(async () => {
    if (user?.role !== 'super_admin') return;
    try {
      const res = await authFetch('/api/admin/team');
      const data = await res.json();
      if (res.ok) setTeam(Array.isArray(data.users) ? data.users : []);
    } catch {
      // ignore
    }
  }, [authFetch, user?.role]);

  useEffect(() => {
    void loadSettings();
    void loadTeam();
  }, [loadSettings, loadTeam]);

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    try {
      const res = await authFetch('/api/settings', {
        method: 'PUT',
        body: JSON.stringify({
          siteTitle: settings.siteTitle,
          logoUrl: settings.logoUrl,
          faviconUrl: settings.faviconUrl,
          colorsJson: settings.colorsJson,
          typographyJson: { headingFont: 'Plus Jakarta Sans', bodyFont: 'Plus Jakarta Sans' },
          headerNavJson: settings.headerNavJson,
          footerJson: settings.footerJson,
          seoJson: settings.seoJson,
          tickerItemsJson: settings.tickerItemsJson,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not save settings.', 'error');
        return;
      }
      setSettings(data.settings as SiteSettingsDTO);
      broadcastCmsUpdate();
      showToast('Settings published live!');
    } catch {
      showToast('Save failed.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await authFetch('/api/admin/team', {
        method: 'POST',
        body: JSON.stringify({
          email: newEmail,
          displayName: newName,
          role: newRole,
          password: newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Could not add team member.', 'error');
        return;
      }
      setNewEmail('');
      setNewName('');
      setNewPassword('');
      showToast(`Saved ${data.user.email} (${data.user.role})`);
      await loadTeam();
    } catch {
      showToast('Invite failed.', 'error');
    }
  };

  const handleRemoveUser = async (id: number) => {
    try {
      const res = await authFetch(`/api/admin/team/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        const d = await res.json();
        showToast(d.error || 'Could not remove user.', 'error');
        return;
      }
      showToast('Removed team member');
      await loadTeam();
    } catch {
      showToast('Remove failed.', 'error');
    }
  };

  const openHistory = async () => {
    if (!settings) return;
    setHistoryOpen(true);
    try {
      const res = await authFetch(`/api/revisions/settings/${settings.id}`);
      const data = await res.json();
      setRevisions(Array.isArray(data.revisions) ? data.revisions : []);
    } catch {
      setRevisions([]);
    }
  };

  const restoreRevision = async (revId: number) => {
    try {
      const res = await authFetch(`/api/revisions/${revId}/restore`, { method: 'POST' });
      if (!res.ok) return;
      setHistoryOpen(false);
      await loadSettings();
      broadcastCmsUpdate();
      showToast('Restored settings snapshot live!');
    } catch {
      showToast('Restore failed.', 'error');
    }
  };

  if (loading || !settings) {
    return <div className="p-8 text-sm text-[#52645A]">Loading global site settings…</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D24]">Global Site Settings</h1>
          <p className="text-sm text-[#52645A] mt-0.5">
            Changes sync immediately across every page on the live website.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void openHistory()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[#DFD4BC] bg-white hover:bg-[#EFE8D8] cursor-pointer"
          >
            <History className="w-3.5 h-3.5" /> History
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-lg gold-foil-btn cursor-pointer whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            {saving ? 'Publishing…' : 'Publish Settings Live'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#EFE8D8] w-fit">
        {(
          [
            ['header', 'Header & Nav'],
            ['footer', 'Footer & Contact'],
            ['brand', 'Brand Styling'],
            ['seo', 'Global SEO'],
            ['ticker', 'Highlights Ticker'],
            ...(user?.role === 'super_admin' ? ([['team', 'Team & Access']] as const) : []),
          ] as Array<[SettingsTab, string]>
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-md transition cursor-pointer whitespace-nowrap ${
              tab === id ? 'bg-[#0F3D24] text-[#FCF9F2]' : 'text-[#31443A] hover:text-[#0F3D24]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tab Body */}
      <div className="rounded-xl border border-[#DFD4BC] bg-white p-6 space-y-5">
        {tab === 'header' && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">Brand Title</label>
                <input
                  type="text"
                  value={settings.headerNavJson.brandName}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      siteTitle: e.target.value,
                      headerNavJson: { ...settings.headerNavJson, brandName: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">Primary CTA Button Label</label>
                <input
                  type="text"
                  value={settings.headerNavJson.ctaLabel}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      headerNavJson: { ...settings.headerNavJson, ctaLabel: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
                />
              </div>
            </div>
            <ImageInputField
              label="Site Crest / Logo"
              value={settings.logoUrl}
              onChange={(url) => setSettings({ ...settings, logoUrl: url })}
              onOpenPicker={() => setPickerTarget('logoUrl')}
            />
            <ImageInputField
              label="Favicon URL"
              value={settings.faviconUrl}
              onChange={(url) => setSettings({ ...settings, faviconUrl: url })}
              onOpenPicker={() => setPickerTarget('faviconUrl')}
            />
            <div className="pt-4 border-t border-[#E5DAC3] space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0F3D24]">Top Navigation Groups</h3>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      headerNavJson: {
                        ...settings.headerNavJson,
                        items: [
                          ...settings.headerNavJson.items,
                          { id: `nav-${Date.now()}`, label: 'New Link', url: '/' },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded bg-[#0F3D24] text-[#FCF9F2] cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add Nav Item
                </button>
              </div>
              {settings.headerNavJson.items.map((item, idx) => (
                <div key={item.id || idx} className="col-span-full p-3 rounded-lg border border-[#E5DAC3] bg-[#FAF8F3] space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                  <input
                    type="text"
                    value={item.label}
                    onChange={(e) => {
                      const next = [...settings.headerNavJson.items];
                      next[idx] = { ...item, label: e.target.value };
                      setSettings({ ...settings, headerNavJson: { ...settings.headerNavJson, items: next } });
                    }}
                    className="sm:col-span-5 px-2.5 py-1.5 text-sm rounded border border-[#DFD4BC] bg-white"
                    placeholder="Menu Label"
                  />
                  <input
                    type="text"
                    value={item.url}
                    onChange={(e) => {
                      const next = [...settings.headerNavJson.items];
                      next[idx] = { ...item, url: e.target.value };
                      setSettings({ ...settings, headerNavJson: { ...settings.headerNavJson, items: next } });
                    }}
                    className="sm:col-span-6 px-2.5 py-1.5 text-xs font-mono rounded border border-[#DFD4BC] bg-white"
                    placeholder="/about"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = settings.headerNavJson.items.filter((_, i) => i !== idx);
                      setSettings({ ...settings, headerNavJson: { ...settings.headerNavJson, items: next } });
                    }}
                    className="sm:col-span-1 justify-self-end p-1.5 rounded text-[#8F2D24] hover:bg-[#FDF1EE] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  </div>
                  {(item.children ?? []).map((child, childIdx) => <div key={child.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 pl-4 items-center">
                    <input aria-label="Submenu label" value={child.label} onChange={e => {
                      const items = [...settings.headerNavJson.items];
                      const children = [...(item.children ?? [])];
                      children[childIdx] = { ...child, label: e.target.value };
                      items[idx] = { ...item, children };
                      setSettings({ ...settings, headerNavJson: { ...settings.headerNavJson, items } });
                    }} className="sm:col-span-4 px-2.5 py-1.5 text-xs rounded border border-[#DFD4BC] bg-white" placeholder="Submenu label" />
                    <input aria-label="Submenu page path" value={child.url} onChange={e => {
                      const items = [...settings.headerNavJson.items];
                      const children = [...(item.children ?? [])];
                      children[childIdx] = { ...child, url: e.target.value };
                      items[idx] = { ...item, children };
                      setSettings({ ...settings, headerNavJson: { ...settings.headerNavJson, items } });
                    }} className="sm:col-span-4 px-2.5 py-1.5 text-xs font-mono rounded border border-[#DFD4BC] bg-white" placeholder="/page/path" />
                    <input aria-label="Submenu description" value={child.description ?? ''} onChange={e => {
                      const items = [...settings.headerNavJson.items];
                      const children = [...(item.children ?? [])];
                      children[childIdx] = { ...child, description: e.target.value };
                      items[idx] = { ...item, children };
                      setSettings({ ...settings, headerNavJson: { ...settings.headerNavJson, items } });
                    }} className="sm:col-span-3 px-2.5 py-1.5 text-xs rounded border border-[#DFD4BC] bg-white" placeholder="Description" />
                    <button type="button" aria-label="Remove submenu" onClick={() => {
                      const items = [...settings.headerNavJson.items];
                      items[idx] = { ...item, children: (item.children ?? []).filter((_, i) => i !== childIdx) };
                      setSettings({ ...settings, headerNavJson: { ...settings.headerNavJson, items } });
                    }} className="sm:col-span-1 justify-self-end p-1.5 rounded text-[#8F2D24] hover:bg-[#FDF1EE] cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>)}
                  <button type="button" onClick={() => {
                    const items = [...settings.headerNavJson.items];
                    items[idx] = { ...item, children: [...(item.children ?? []), { id: `child-${Date.now()}`, label: 'New submenu', url: '/', description: '' }] };
                    setSettings({ ...settings, headerNavJson: { ...settings.headerNavJson, items } });
                  }} className="ml-4 text-[11px] font-semibold text-[#0F3D24] hover:underline cursor-pointer">+ Add submenu link</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'footer' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">College Name</label>
                <input
                  type="text"
                  value={settings.footerJson.collegeName}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      footerJson: { ...settings.footerJson, collegeName: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">Copyright Text</label>
                <input
                  type="text"
                  value={settings.footerJson.copyrightText}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      footerJson: { ...settings.footerJson, copyrightText: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Campus Tagline</label>
              <input
                type="text"
                value={settings.footerJson.tagline}
                onChange={(e) =>
                  setSettings({ ...settings, footerJson: { ...settings.footerJson, tagline: e.target.value } })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Full Campus Address</label>
              <textarea
                rows={2}
                value={settings.footerJson.address}
                onChange={(e) =>
                  setSettings({ ...settings, footerJson: { ...settings.footerJson, address: e.target.value } })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Footer Link Columns (JSON)</label>
              <p className="text-[11px] text-[#68786E] mb-2">Edit the footer group names and destinations. Use site paths such as /about or /infrastructure/laboratories.</p>
              <textarea
                rows={12}
                key={JSON.stringify(settings.footerJson.columns)}
                defaultValue={JSON.stringify(settings.footerJson.columns, null, 2)}
                onBlur={(e) => {
                  try {
                    const columns = JSON.parse(e.target.value);
                    if (Array.isArray(columns) && columns.every((column) =>
                      typeof column?.id === 'string' && typeof column?.heading === 'string' &&
                      Array.isArray(column?.links) && column.links.every((link: { label?: unknown; url?: unknown }) => typeof link?.label === 'string' && typeof link?.url === 'string')
                    )) {
                      setSettings({ ...settings, footerJson: { ...settings.footerJson, columns } });
                    }
                  } catch {
                    showToast('Footer link columns must be valid JSON.', 'error');
                  }
                }}
                className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-[#DFD4BC] bg-white"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">Phone Numbers (one per line)</label>
                <textarea
                  rows={3}
                  value={settings.footerJson.phones.join('\n')}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      footerJson: {
                        ...settings.footerJson,
                        phones: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">Email Addresses (one per line)</label>
                <textarea
                  rows={3}
                  value={settings.footerJson.emails.join('\n')}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      footerJson: {
                        ...settings.footerJson,
                        emails: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean),
                      },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
                />
              </div>
            </div>
          </div>
        )}

        {tab === 'brand' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {Object.entries(settings.colorsJson).map(([token, hex]) => (
                <div key={token} className="p-3 rounded-lg border border-[#E5DAC3] bg-[#FAF8F3] space-y-2">
                  <label className="block text-xs font-semibold text-[#31443A] capitalize">
                    {token.replace(/([A-Z])/g, ' $1')}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={hex}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          colorsJson: { ...settings.colorsJson, [token]: e.target.value },
                        })
                      }
                      className="w-9 h-8 rounded border border-[#D8CBB0] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={hex}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          colorsJson: { ...settings.colorsJson, [token]: e.target.value },
                        })
                      }
                      className="w-full px-2 py-1 text-xs font-mono rounded border border-[#DFD4BC] bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#E5DAC3]">
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">Heading Font</label>
                <select
                  value="Plus Jakarta Sans"
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      typographyJson: { ...settings.typographyJson, headingFont: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white"
                >
                  {HEADING_FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">Body Font</label>
                <select
                  value="Plus Jakarta Sans"
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      typographyJson: { ...settings.typographyJson, bodyFont: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC] bg-white"
                >
                  {BODY_FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}

        {tab === 'seo' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Default Meta Title</label>
              <input
                type="text"
                value={settings.seoJson.defaultMetaTitle}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seoJson: { ...settings.seoJson, defaultMetaTitle: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Default Meta Description</label>
              <textarea
                rows={3}
                value={settings.seoJson.defaultMetaDescription}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seoJson: { ...settings.seoJson, defaultMetaDescription: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
              />
            </div>
            <ImageInputField
              label="OpenGraph Social Share Image"
              value={settings.seoJson.ogImage}
              onChange={(url) =>
                setSettings({ ...settings, seoJson: { ...settings.seoJson, ogImage: url } })
              }
              onOpenPicker={() => setPickerTarget('ogImage')}
            />
          </div>
        )}

        {tab === 'ticker' && (
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-[#31443A]">
              Gold Highlights Ticker Lines (one announcement per line)
            </label>
            <textarea
              rows={6}
              value={settings.tickerItemsJson.join('\n')}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  tickerItemsJson: e.target.value.split('\n').filter((s) => s.trim().length > 0),
                })
              }
              className="w-full px-3 py-2 text-sm rounded-lg border border-[#DFD4BC]"
            />
          </div>
        )}

        {tab === 'team' && user?.role === 'super_admin' && (
          <div className="space-y-6">
            <form onSubmit={(e) => void handleInvite(e)} className="grid grid-cols-1 md:grid-cols-5 gap-3 p-4 rounded-xl border border-[#E5DAC3] bg-[#FAF8F3] items-end">
              <div>
                <label className="block text-[11px] font-semibold text-[#31443A] mb-1">Email</label>
                <input required type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} className="w-full px-2.5 py-2 text-xs rounded border border-[#DFD4BC] bg-white" />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#31443A] mb-1">Display Name</label>
                <input required type="text" value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full px-2.5 py-2 text-xs rounded border border-[#DFD4BC] bg-white" />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#31443A] mb-1">Role</label>
                <select value={newRole} onChange={(e) => setNewRole(e.target.value as 'editor' | 'super_admin')} className="w-full px-2.5 py-2 text-xs rounded border border-[#DFD4BC] bg-white">
                  <option value="editor">Editor</option>
                  <option value="super_admin">Super Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#31443A] mb-1">Optional Password (8+)</label>
                <input type="password" minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Leave blank for Google" className="w-full px-2.5 py-2 text-xs rounded border border-[#DFD4BC] bg-white" />
              </div>
              <button type="submit" className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#0F3D24] text-[#FCF9F2] text-xs font-semibold cursor-pointer">
                <UserPlus className="w-3.5 h-3.5" /> Add / Update
              </button>
            </form>

            <div className="divide-y divide-[#F0E8D7] border border-[#E5DAC3] rounded-xl overflow-hidden">
              {team.map((member) => (
                <div key={member.id} className="px-4 py-3 flex items-center justify-between gap-4 bg-white">
                  <div>
                    <p className="text-sm font-semibold text-[#0F3D24]">{member.displayName}</p>
                    <p className="text-xs text-[#6A7970]">
                      {member.email} · {member.role === 'super_admin' ? 'Super Admin' : 'Editor'}
                    </p>
                  </div>
                  {member.id !== user.id && (
                    <button
                      type="button"
                      onClick={() => void handleRemoveUser(member.id)}
                      className="p-1.5 rounded text-[#8F2D24] hover:bg-[#FDF1EE] cursor-pointer"
                      aria-label={`Remove ${member.email}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* History drawer */}
      {historyOpen && (
        <div className="fixed inset-0 z-[115] flex justify-end bg-black/50">
          <div className="w-full max-w-md bg-[#FCF9F2] h-full border-l border-[#DFD4BC] p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-serif text-xl font-semibold text-[#0F3D24]">Settings History</h3>
              <button type="button" onClick={() => setHistoryOpen(false)} className="p-1.5 rounded border border-[#DFD4BC] cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {revisions.length === 0 ? (
                <p className="text-sm text-[#6A7970]">No previous setting snapshots yet.</p>
              ) : (
                revisions.map((r) => (
                  <div key={r.id} className="p-4 rounded-lg border border-[#E5DAC3] bg-white space-y-2">
                    <p className="text-xs font-semibold text-[#0F3D24]">{r.label}</p>
                    <p className="text-[11px] text-[#6A7970]">
                      {r.authorEmail} · {new Date(r.createdAt).toLocaleString()}
                    </p>
                    <button
                      type="button"
                      onClick={() => void restoreRevision(r.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F3D24] text-[#FCF9F2] text-xs font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" /> Restore Live
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <MediaPickerModal
        open={Boolean(pickerTarget)}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (!pickerTarget || !settings) return;
          if (pickerTarget === 'ogImage') {
            setSettings({ ...settings, seoJson: { ...settings.seoJson, ogImage: url } });
          } else {
            setSettings({ ...settings, [pickerTarget]: url });
          }
          setPickerTarget(null);
        }}
      />
    </div>
  );
};
