import { useCms } from './cmsContext';
import { withNativeDefaults, withSectionDefaults } from '../data/nativeContent';

export function useNativeContent(pageKey: string): Record<string, unknown> {
  const { getPageBySlug, getSectionsForPage } = useCms();
  const page = getPageBySlug(pageKey);
  const section = page ? getSectionsForPage(page.id).find(s => s.sectionType === 'native_page_content') : undefined;
  return withNativeDefaults({ pageKey, ...(section?.contentJson ?? {}) });
}

export function useSectionContent(pageKey: string, sectionType: string): Record<string, unknown> {
  const { getPageBySlug, getSectionsForPage } = useCms();
  const page = getPageBySlug(pageKey);
  const content = page && getSectionsForPage(page.id).find(s => s.sectionType === sectionType)?.contentJson;
  return withSectionDefaults(sectionType, content || {});
}

export function contentField<T>(content: Record<string, unknown>, key: string, fallback: T): T {
  const value = content[key];
  if (value === undefined || value === null || typeof value !== typeof fallback) return fallback;
  if (Array.isArray(fallback) && !Array.isArray(value)) return fallback;
  return value as T;
}
