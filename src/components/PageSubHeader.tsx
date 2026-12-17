import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ALL_PAGES, PAGE_BANNERS, PageId } from '../data/simsData';
import { SafeImage } from './MotionPrimitives';

interface PageSubHeaderProps {
  pageId: Exclude<PageId, 'home'>;
  kicker: string;
  title: string;
  subtitle: string;
  onNavigate: (page: PageId) => void;
}

export const PageSubHeader: React.FC<PageSubHeaderProps> = ({
  pageId,
  kicker,
  title,
  subtitle,
  onNavigate,
}) => {
  const bannerImage = PAGE_BANNERS[pageId];

  return (
    <section className="relative bg-gradient-to-br from-[#0F3D24] via-[#0D3520] to-[#082415] text-[#FAF8F3] border-b border-[#C9A452]/25 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 w-[420px] h-[420px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #C9A452 0%, transparent 70%)' }}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#E8D49E]/85 mb-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#FAF8F3] transition-colors cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" />
          <span className="font-semibold text-[#FAF8F3]">{title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D49E]">
              {kicker}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#FAF8F3] leading-tight">
              {title}
            </h1>
            <p className="text-base text-[#FAF8F3]/85 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#C9A452]/35 bg-[#071D11] shadow-xl">
              <SafeImage
                src={bannerImage}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Cross-page Directory Strip */}
        <div className="mt-10 pt-6 border-t border-[#C9A452]/20">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {ALL_PAGES.filter((p) => p.id !== 'home').map((p) => {
              const active = p.id === pageId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onNavigate(p.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C9A452] text-[#0F3D24]'
                      : 'bg-[#082415]/70 text-[#E8D49E]/85 hover:bg-[#082415] hover:text-[#FAF8F3] border border-[#C9A452]/20'
                  }`}
                >
                  {p.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
