import { type InfrastructureSection } from '../data/infrastructureGallery';
import { galleryDefaults } from '../data/nativeContent';
import { useNativeContent } from '../lib/useNativeContent';
import { PageSubHeader } from './PageSubHeader';
import { FannedImageCarousel } from './FannedImageCarousel';

export function InfrastructureGalleryPage({ section }: { section: InfrastructureSection }) {
  const content = useNativeContent('infrastructure');
  const saved = content.galleries as Partial<typeof galleryDefaults> | undefined;
  const galleries = { ...galleryDefaults, ...saved };
  const gallery = { ...galleryDefaults[section], ...galleries[section] };
  return (
    <>
      <PageSubHeader pageId="infrastructure" kicker="Clinical & Academic Infrastructure"
        title={gallery.title} subtitle={gallery.subtitle}
        bannerOverride={{ title: gallery.title, subtitle: gallery.subtitle, kicker: gallery.bannerKicker, image: gallery.bannerImage }} />
      <section className="fanned-page" aria-label={`${gallery.title} photo gallery`}>
        <div className="fanned-page__inner">
          <FannedImageCarousel key={section} images={gallery.images} />
          <nav aria-label="Infrastructure sections" className="fanned-page__sections">
            {Object.entries(galleries).map(([key, item]) => (
              <a key={key} href={`#/infrastructure/${key}`} aria-current={key === section ? 'page' : undefined}>{item.title}</a>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
