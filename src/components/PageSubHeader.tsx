import React from 'react';
import { ChevronRight } from 'lucide-react';
import { PAGE_BANNERS, PageId } from '../data/simsData';
import { RevealText, ParallaxFrame, SafeImage } from './MotionPrimitives';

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

  return (
    <section className="relative bg-gradient-to-br from-[#1A4331] via-[#1A4331] to-[#1A4331] text-[#FAF9F5] border-b border-[#C5A85C]/25 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #C5A85C 0%, transparent 70%)' }}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#E8D49E]/85 mb-6">
          <span>SIMS</span>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="font-semibold text-[#FAF9F5]">{title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D49E]">
              {kicker}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#FAF9F5] leading-tight">
              <RevealText>{title}</RevealText>
            </h1>
            <p className="text-base text-[#FAF9F5]/85 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="group relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#C5A85C]/35 bg-[#1A4331] shadow-xl">
              <ParallaxFrame><SafeImage
                src={bannerImage}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              /></ParallaxFrame>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A4331]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300" />
              <span className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 transition-all duration-300 font-serif text-xl text-[#FAF9F5]">
                {title}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
