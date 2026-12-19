import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { PAGE_BANNERS, PageId } from '../data/simsData';
import { RevealText, ParallaxFrame, SafeImage, Reveal, EditorialTitle, GoldRule, useReducedMotion, CINEMATIC_VIEWPORT, CINEMATIC_EASE } from './MotionPrimitives';

interface PageSubHeaderProps {
  pageId: Exclude<PageId, 'home'>;
  kicker: string;
  title: string;
  subtitle: string;
}

export const PageSubHeader: React.FC<PageSubHeaderProps> = ({
  pageId,
  kicker,
  title,
  subtitle,
}) => {
  const bannerImage = PAGE_BANNERS[pageId];
  const reduced = useReducedMotion();

  return (
    <section className="relative emerald-panel-mesh text-[#FAF8F3] border-b border-[#E6C87E]/35 overflow-hidden">
      <div aria-hidden="true" className="hero-vertical-sheen pointer-events-none absolute inset-0 opacity-65" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #E6C87E 0%, transparent 70%)' }}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#F0DC9E]/85 mb-6">
          <span>SIMS</span>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="font-semibold text-[#FCF9F2]">{title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <Reveal className="lg:col-span-7 space-y-4" direction="left">
            <GoldRule />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F0DC9E]">
              {kicker}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#FCF9F2] leading-tight">
              <RevealText delay={170}><EditorialTitle text={title} /></RevealText>
            </h1>
            <motion.p initial={reduced ? false : {opacity:0,y:18}} whileInView={{opacity:1,y:0}}
              viewport={CINEMATIC_VIEWPORT} transition={{duration:reduced?0:.58,delay:reduced?0:.35,ease:CINEMATIC_EASE}}
              className="text-base text-[#FAF8F3]/85 leading-relaxed max-w-2xl">
              {subtitle}
            </motion.p>
          </Reveal>

          <Reveal className="lg:col-span-5" direction="right" visual delay={680}>
            <div className="group relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#E6C87E]/45 bg-[#082415] shadow-[0_24px_54px_-16px_rgba(6,28,16,0.75)]">
              <ParallaxFrame><SafeImage
                src={bannerImage}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              /></ParallaxFrame>
              <div className="absolute inset-0 bg-gradient-to-t from-[#082415]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 transition-all duration-300 font-serif text-xl text-[#FCF9F2]">
                {title}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
