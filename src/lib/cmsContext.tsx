import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { PageDTO, SectionDTO, SiteSettingsDTO } from './cmsTypes.ts';

interface CmsContextValue {
  settings: SiteSettingsDTO | null;
  pages: PageDTO[];
  sections: SectionDTO[];
  version: number;
  loading: boolean;
  isPreview: boolean;
  refresh: () => Promise<void>;
  getPageBySlug: (slug: string) => PageDTO | undefined;
  getSectionsForPage: (pageId: number) => SectionDTO[];
}

const CmsContext = createContext<CmsContextValue>({
  settings: null,
  pages: [],
  sections: [],
  version: 1,
  loading: true,
  isPreview: false,
  refresh: async () => undefined,
  getPageBySlug: () => undefined,
  getSectionsForPage: () => [],
});

const FONT_CSS_MAP: Record<string, string> = {
  'Playfair Display': '"Playfair Display", Georgia, serif',
  'Fraunces': '"Fraunces", Georgia, serif',
  'Cormorant Garamond': '"Cormorant Garamond", Georgia, serif',
  'Plus Jakarta Sans': '"Plus Jakarta Sans", system-ui, sans-serif',
  'DM Sans': '"DM Sans", system-ui, sans-serif',
  'Manrope': '"Manrope", system-ui, sans-serif',
};

function applyThemeTokens(settings: SiteSettingsDTO | null) {
  if (!settings || typeof document === 'undefined') return;
  const root = document.documentElement;
  const c = settings.colorsJson || {};
  if (c.forest) root.style.setProperty('--color-forest', c.forest);
  if (c.deepGreen) root.style.setProperty('--color-deep-green', c.deepGreen);
  if (c.gold) root.style.setProperty('--color-gold', c.gold);
  if (c.paleGold) root.style.setProperty('--color-pale-gold', c.paleGold);
  if (c.ivory) root.style.setProperty('--color-ivory', c.ivory);
  if (c.ivoryCard) root.style.setProperty('--color-ivory-card', c.ivoryCard);
  if (c.espresso) root.style.setProperty('--color-espresso', c.espresso);
  if (c.ink) root.style.setProperty('--color-ink', c.ink);

  const headingFont = settings.typographyJson?.headingFont;
  const bodyFont = settings.typographyJson?.bodyFont;
  if (headingFont && FONT_CSS_MAP[headingFont]) {
    root.style.setProperty('--font-heading', FONT_CSS_MAP[headingFont]);
  }
  if (bodyFont && FONT_CSS_MAP[bodyFont]) {
    root.style.setProperty('--font-body', FONT_CSS_MAP[bodyFont]);
  }
}

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettingsDTO | null>(null);
  const [pages, setPages] = useState<PageDTO[]>([]);
  const [sections, setSections] = useState<SectionDTO[]>([]);
  const [version, setVersion] = useState(1);
  const [loading, setLoading] = useState(true);

  const isPreview =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('preview') === '1';

  const refresh = useCallback(async () => {
    try {
      const url = isPreview ? '/api/public/site?preview=1' : '/api/public/site';
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      setSettings(data.settings ?? null);
      setPages(Array.isArray(data.pages) ? data.pages : []);
      setSections(Array.isArray(data.sections) ? data.sections : []);
      if (typeof data.version === 'number') setVersion(data.version);
      applyThemeTokens(data.settings ?? null);
    } catch {
      // Keep rendering existing local fallbacks cleanly if offline
    } finally {
      setLoading(false);
    }
  }, [isPreview]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Listen to BroadcastChannel for instant same-browser updates across tabs/iframes
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const channel = new BroadcastChannel('sims-cms-sync');
    channel.onmessage = () => {
      void refresh();
    };
    return () => channel.close();
  }, [refresh]);

  // Listen to server SSE events for real-time live sync across devices/browsers
  useEffect(() => {
    if (typeof EventSource === 'undefined') return;
    let source: EventSource | null = null;
    try {
      source = new EventSource('/api/public/events');
      source.onmessage = (event) => {
        try {
          const payload = JSON.parse(event.data);
          if (payload?.version) {
            void refresh();
          }
        } catch {
          // ignore keepalive
        }
      };
    } catch {
      // ignore if SSE blocked
    }
    return () => {
      source?.close();
    };
  }, [refresh]);

  const getPageBySlug = useCallback(
    (slug: string) => {
      const normalized = slug === '' || slug === 'home' ? '/' : slug.startsWith('/') ? slug : `/${slug}`;
      return pages.find((p) => p.slug === normalized || p.pageKey === slug.replace(/^\//, ''));
    },
    [pages]
  );

  const getSectionsForPage = useCallback(
    (pageId: number) =>
      sections
        .filter((s) => s.pageId === pageId && (isPreview || s.isVisible))
        .sort((a, b) => a.orderIndex - b.orderIndex),
    [sections, isPreview]
  );

  return (
    <CmsContext.Provider
      value={{
        settings,
        pages,
        sections,
        version,
        loading,
        isPreview,
        refresh,
        getPageBySlug,
        getSectionsForPage,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export function useCms() {
  return useContext(CmsContext);
}

export function broadcastCmsUpdate() {
  if (typeof BroadcastChannel !== 'undefined') {
    const channel = new BroadcastChannel('sims-cms-sync');
    channel.postMessage({ type: 'revalidated', at: Date.now() });
    channel.close();
  }
}
