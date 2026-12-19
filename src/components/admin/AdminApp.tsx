import React, { useCallback, useEffect, useState } from 'react';
import {
  ExternalLink,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  RefreshCw,
  Settings,
  Upload,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth.tsx';
import { broadcastCmsUpdate } from '../../lib/cmsContext.tsx';
import type { ActivityDTO } from '../../lib/cmsTypes.ts';
import { SafeImage } from '../MotionPrimitives.tsx';
import { AdminLogin } from './AdminLogin.tsx';
import { ToastProvider, useToast } from './AdminUiPrimitives.tsx';
import { MediaManager } from './MediaManager.tsx';
import { PageEditor } from './PageEditor.tsx';
import { PagesManager } from './PagesManager.tsx';
import { SettingsManager } from './SettingsManager.tsx';

type AdminRoute =
  | { view: 'dashboard' }
  | { view: 'pages'; create?: boolean }
  | { view: 'page-editor'; pageId: number }
  | { view: 'media' }
  | { view: 'settings' };

interface OverviewState {
  stats: {
    totalPages: number;
    totalSections: number;
    totalMedia: number;
    draftsPending: number;
    lastPublishedAt: string | null;
    publishVersion: number;
  };
  recentActivity: ActivityDTO[];
  recentEnquiries: Array<{
    id: number;
    fullName: string;
    email: string;
    phone: string;
    program: string;
    createdAt: string;
  }>;
}

const AdminDashboardContent: React.FC<{ onExitToSite: () => void }> = ({ onExitToSite }) => {
  const { user, loading, logout, authFetch } = useAdminAuth();
  const { showToast } = useToast();

  const [route, setRoute] = useState<AdminRoute>({ view: 'dashboard' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [overview, setOverview] = useState<OverviewState | null>(null);
  const [revalidating, setRevalidating] = useState(false);

  const loadOverview = useCallback(async () => {
    if (!user) return;
    try {
      const res = await authFetch('/api/admin/overview');
      const data = await res.json();
      if (res.ok) setOverview(data as OverviewState);
    } catch {
      // ignore transient
    }
  }, [authFetch, user]);

  useEffect(() => {
    if (route.view === 'dashboard' && user) {
      void loadOverview();
    }
  }, [loadOverview, route.view, user]);

  const handleForceRevalidate = async () => {
    setRevalidating(true);
    try {
      const res = await authFetch('/api/revalidate', {
        method: 'POST',
        body: JSON.stringify({ path: '/', tag: 'site' }),
      });
      if (res.ok) {
        broadcastCmsUpdate();
        showToast('Live website cache refreshed!');
        await loadOverview();
      }
    } catch {
      showToast('Revalidation failed.', 'error');
    } finally {
      setRevalidating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center text-sm text-[#0F3D24] font-medium">
        Loading SIMS Admin Panel…
      </div>
    );
  }

  if (!user) {
    return (
      <AdminLogin
        onSuccess={() => setRoute({ view: 'dashboard' })}
        onBackToSite={onExitToSite}
      />
    );
  }

  const navItems: Array<{ id: AdminRoute['view']; label: string; icon: React.ReactNode }> = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'pages', label: 'Pages & Nav', icon: <FileText className="w-4 h-4" /> },
    { id: 'media', label: 'Media Library', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'settings', label: 'Site Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const isNavActive = (id: AdminRoute['view']) =>
    id === 'pages' ? route.view === 'pages' || route.view === 'page-editor' : route.view === id;

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex text-[#14251C]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Dark Forest Heritage Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[256px] shrink-0 emerald-panel-mesh text-[#FAF8F3] border-r border-[#D2AC58]/25 flex flex-col transition-transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-5 py-5 border-b border-[#F0DC9E]/18 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-white p-1 shrink-0 border border-[#D2AC58]/60">
              <SafeImage
                src="/assets/sims/branding/sims-crest.webp"
                alt="SIMS Crest"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-serif text-base font-semibold leading-tight text-[#FCF9F2] truncate">
                SIMS CMS
              </p>
              <p className="text-[11px] text-[#F0DC9E]/85 truncate">Admin Console</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-[#F0DC9E] cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setRoute({ view: item.id } as AdminRoute);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                isNavActive(item.id)
                  ? 'bg-[#F0DC9E]/18 text-[#F4E1AC] border border-[#F0DC9E]/30'
                  : 'text-[#FAF8F3]/80 hover:bg-white/8 hover:text-white border border-transparent'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#F0DC9E]/18 space-y-3">
          <button
            type="button"
            onClick={onExitToSite}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-[#F0DC9E]/40 text-xs font-semibold text-[#F0DC9E] hover:bg-white/10 cursor-pointer"
          >
            View Live Website <ExternalLink className="w-3.5 h-3.5" />
          </button>
          <div className="pt-2 border-t border-[#F0DC9E]/12 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#FCF9F2] truncate">{user.displayName}</p>
              <p className="text-[11px] text-[#F0DC9E]/75 truncate">
                {user.role === 'super_admin' ? 'Super Admin' : 'Editor'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void logout()}
              className="p-2 rounded-lg hover:bg-white/10 text-[#F0DC9E] cursor-pointer shrink-0"
              title="Log out"
              aria-label="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top mobile bar */}
        <header className="lg:hidden sticky top-0 z-30 h-14 px-4 bg-[#FCF9F2] border-b border-[#DFD4BC] flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg border border-[#DFD4BC] text-[#0F3D24] cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="font-serif text-base font-semibold text-[#0F3D24]">SIMS CMS Admin</span>
          <button
            type="button"
            onClick={onExitToSite}
            className="text-xs font-semibold text-[#0F3D24] cursor-pointer"
          >
            Live Site
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {route.view === 'dashboard' && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-serif text-3xl font-semibold text-[#0F3D24]">
                    Welcome back, {user.displayName.split(' ')[0]}
                  </h1>
                  <p className="text-sm text-[#52645A] mt-0.5">
                    Every published update reflects immediately on the live SIMS College of Physiotherapy website.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={revalidating}
                    onClick={() => void handleForceRevalidate()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#DFD4BC] bg-white hover:bg-[#EFE8D8] text-[#0F3D24] cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${revalidating ? 'animate-spin' : ''}`} />
                    Sync Live Site
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoute({ view: 'media' })}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0F3D24] text-[#FCF9F2] hover:bg-[#134A2C] cursor-pointer whitespace-nowrap"
                  >
                    <Upload className="w-3.5 h-3.5" /> Upload Media
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoute({ view: 'pages', create: true })}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg gold-foil-btn cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add New Page
                  </button>
                </div>
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { label: 'Total Pages', value: overview?.stats.totalPages ?? '—' },
                  { label: 'Total Sections', value: overview?.stats.totalSections ?? '—' },
                  { label: 'Media Files', value: overview?.stats.totalMedia ?? '—' },
                  { label: 'Drafts Pending', value: overview?.stats.draftsPending ?? '—' },
                  {
                    label: 'Last Published',
                    value: overview?.stats.lastPublishedAt
                      ? new Date(overview.stats.lastPublishedAt).toLocaleDateString()
                      : 'Ready',
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-5 rounded-xl border border-[#DFD4BC] bg-white space-y-1"
                  >
                    <p className="text-xs font-medium text-[#6A7970]">{stat.label}</p>
                    <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F3D24] tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Activity & Enquiries */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <section className="lg:col-span-7 rounded-xl border border-[#DFD4BC] bg-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-serif text-xl font-semibold text-[#0F3D24]">Recent Activity</h2>
                    <button
                      type="button"
                      onClick={() => setRoute({ view: 'pages' })}
                      className="text-xs font-semibold text-[#0F3D24] hover:text-[#8C6A22] cursor-pointer"
                    >
                      Manage Pages →
                    </button>
                  </div>
                  <div className="divide-y divide-[#F0E8D7]">
                    {(overview?.recentActivity ?? []).length === 0 ? (
                      <p className="py-6 text-sm text-[#6A7970]">No recent CMS changes recorded yet.</p>
                    ) : (
                      (overview?.recentActivity ?? []).map((act) => (
                        <div key={act.id} className="py-3 flex items-center justify-between gap-4 text-sm">
                          <div className="min-w-0">
                            <p className="font-medium text-[#14251C] truncate">
                              {act.action} · <span className="text-[#0F3D24]">{act.entityTitle}</span>
                            </p>
                            <p className="text-xs text-[#6A7970] truncate">{act.actorEmail}</p>
                          </div>
                          <span className="text-[11px] text-[#6A7970] whitespace-nowrap tabular-nums">
                            {new Date(act.createdAt).toLocaleString()}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </section>

                <section className="lg:col-span-5 rounded-xl border border-[#DFD4BC] bg-white p-6">
                  <h2 className="font-serif text-xl font-semibold text-[#0F3D24] mb-4">
                    Recent Admissions Enquiries
                  </h2>
                  <div className="divide-y divide-[#F0E8D7]">
                    {(overview?.recentEnquiries ?? []).length === 0 ? (
                      <p className="py-6 text-sm text-[#6A7970]">
                        New enquiries submitted on the website will appear here.
                      </p>
                    ) : (
                      (overview?.recentEnquiries ?? []).map((enq) => (
                        <div key={enq.id} className="py-3 space-y-0.5 text-xs">
                          <p className="font-semibold text-[#0F3D24] text-sm">{enq.fullName}</p>
                          <p className="text-[#42554B]">{enq.program}</p>
                          <p className="text-[#6A7970] tabular-nums">{enq.phone} · {enq.email}</p>
                        </div>
                      ))
                    )}
                  </div>
                </section>
              </div>
            </div>
          )}

          {route.view === 'pages' && (
            <PagesManager
              openCreateInitially={Boolean(route.create)}
              onEditPage={(pageId) => setRoute({ view: 'page-editor', pageId })}
            />
          )}

          {route.view === 'page-editor' && (
            <PageEditor
              pageId={route.pageId}
              onBack={() => setRoute({ view: 'pages' })}
            />
          )}

          {route.view === 'media' && <MediaManager />}

          {route.view === 'settings' && <SettingsManager />}
        </main>
      </div>
    </div>
  );
};

export const AdminApp: React.FC<{ onExitToSite: () => void }> = ({ onExitToSite }) => {
  return (
    <ToastProvider>
      <AdminDashboardContent onExitToSite={onExitToSite} />
    </ToastProvider>
  );
};
