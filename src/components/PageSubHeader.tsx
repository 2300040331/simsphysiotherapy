import { motion, useReducedMotion } from 'framer-motion';
import { PAGE_BANNERS, SIMS_CREST_LOGO, type PageId } from '../data/simsData';
import { useCms } from '../lib/cmsContext';
import { useNativeContent } from '../lib/useNativeContent';
import { SafeImage } from './MotionPrimitives';

interface PageSubHeaderProps {
  pageId: Exclude<PageId, 'home'>;
  kicker: string;
  title: string;
  subtitle: string;
  bannerOverride?: { title: string; subtitle: string; kicker?: string; image?: string };
}

export function PageSubHeader({ pageId, kicker, title, subtitle, bannerOverride }: PageSubHeaderProps) {
  const { getPageBySlug } = useCms();
  const content = useNativeContent(pageId);
  const bannerTitle = bannerOverride?.title ?? (typeof content.bannerTitle === 'string' ? content.bannerTitle : title);
  const bannerKicker = bannerOverride?.kicker ?? (bannerOverride ? kicker : typeof content.bannerKicker === 'string' ? content.bannerKicker : kicker);
  const bannerSubtitle = bannerOverride?.subtitle ?? (typeof content.bannerSubtitle === 'string' ? content.bannerSubtitle : subtitle);
  const image = bannerOverride?.image || getPageBySlug(pageId)?.bannerImage || PAGE_BANNERS[pageId];
  const reduced = useReducedMotion();
  const entrance = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : .5, delay: reduced ? 0 : delay, ease: 'easeOut' as const },
  });

  return (
    <section className="editorial-crest" aria-labelledby={`banner-${pageId}`}>
      <motion.div key={image} className="editorial-crest__photo" aria-hidden="true"
        initial={reduced ? false : { opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduced ? 0 : 1, ease: 'easeOut' }}>
        <SafeImage src={image} alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div className="editorial-crest__tint" aria-hidden="true" />
      <div className="editorial-crest__vignette" aria-hidden="true" />
      <img className="editorial-crest__watermark" src={SIMS_CREST_LOGO} alt="" aria-hidden="true" />
      <div className="editorial-crest__content">
        <motion.div {...entrance(.2)}>
          <p className="editorial-crest__kicker">{bannerKicker}</p>
          <h1 id={`banner-${pageId}`}>{bannerTitle}</h1>
        </motion.div>
        <motion.div className="editorial-crest__rule" aria-hidden="true"
          initial={reduced ? false : { scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: reduced ? 0 : .5, delay: reduced ? 0 : .35 }} />
        <motion.p className="editorial-crest__subtitle" {...entrance(.43)}>{bannerSubtitle}</motion.p>
      </div>
    </section>
  );
}
