import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { sanitizeSafeUrl, type SectionDTO } from '../../lib/cmsTypes.ts';
import { SafeImage, Reveal, AnimatedCounter, GoldRule, CINEMATIC_EASE, CINEMATIC_VIEWPORT } from '../MotionPrimitives.tsx';
import { Marquee } from '../Marquee.tsx';

interface SectionRendererProps {
  section: SectionDTO;
  onNavigateUrl?: (url: string, openNewTab?: boolean) => void;
  onOpenEnquiry?: () => void;
  onOpenLightbox?: (images: Array<{ src: string; caption: string }>, index: number) => void;
}

function getBgClasses(bg?: string): { wrapper: string; isDark: boolean } {
  switch (bg) {
    case 'forest':
      return { wrapper: 'emerald-panel-mesh text-[#FAF8F3]', isDark: true };
    case 'espresso':
      return { wrapper: 'espresso-panel-mesh text-[#FAF8F3]', isDark: true };
    case 'white':
      return { wrapper: 'bg-white text-[#14251C]', isDark: false };
    case 'parchment':
      return { wrapper: 'bg-[#EFE8D8] text-[#14251C]', isDark: false };
    case 'ivory':
    default:
      return { wrapper: 'bg-[#FAF8F3] text-[#14251C]', isDark: false };
  }
}

function getSpacingClass(spacing?: string): string {
  switch (spacing) {
    case 'compact':
      return 'py-12 sm:py-14';
    case 'spacious':
      return 'py-20 sm:py-28';
    case 'normal':
    default:
      return 'py-16 sm:py-22';
  }
}

function renderSafeBody(text: string, isDark: boolean) {
  const blocks = text.split(/\n\n+/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return null;
    if (trimmed.startsWith('## ')) {
      return (
        <h3
          key={idx}
          className={`font-serif text-2xl font-semibold mt-6 mb-2 ${isDark ? 'text-[#F0DC9E]' : 'text-[#0F3D24]'}`}
        >
          {trimmed.slice(3)}
        </h3>
      );
    }
    const lines = trimmed.split('\n');
    if (lines.every((l) => l.trim().startsWith('- '))) {
      return (
        <ul key={idx} className="space-y-2 my-4 pl-5 list-disc">
          {lines.map((l, li) => (
            <li key={li} className={`leading-relaxed ${isDark ? 'text-[#FAF8F3]/90' : 'text-[#2D3E35]'}`}>
              {l.trim().slice(2)}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p
        key={idx}
        className={`text-base leading-relaxed my-3 max-w-[68ch] ${isDark ? 'text-[#FAF8F3]/88' : 'text-[#31443A]'}`}
      >
        {trimmed}
      </p>
    );
  });
}

export const SectionRenderer: React.FC<SectionRendererProps> = ({
  section,
  onNavigateUrl,
  onOpenEnquiry,
  onOpenLightbox,
}) => {
  const c = section.contentJson || {};
  const style = section.styleJson || {};
  const { wrapper, isDark } = getBgClasses(style.background);
  const spacing = getSpacingClass(style.spacing);
  const isCentered = style.alignment === 'center';

  const handleLink = (rawUrl: unknown, openNewTab?: boolean) => {
    const safe = sanitizeSafeUrl(rawUrl, '#');
    if (safe === '#') return;
    if (openNewTab || /^https?:\/\//i.test(safe)) {
      window.open(safe, '_blank', 'noopener,noreferrer');
      return;
    }
    if (onNavigateUrl) {
      onNavigateUrl(safe, openNewTab);
    } else {
      window.location.hash = `#${safe}`;
    }
  };

  if (section.sectionType === 'hero_carousel') {
    const slides = Array.isArray(c['slides'])
      ? (c['slides'] as Array<Record<string, unknown>>)
      : [];
    const metrics = Array.isArray(c['metrics'])
      ? (c['metrics'] as Array<Record<string, unknown>>)
      : [];
    return <DynamicHeroBlock slides={slides} metrics={metrics} onLink={handleLink} onEnquire={onOpenEnquiry} />;
  }

  if (section.sectionType === 'split_feature') {
    const bullets = Array.isArray(c['bullets']) ? (c['bullets'] as string[]) : [];
    const imageRight = c['imagePosition'] !== 'left';
    return (
      <section className={`${wrapper} ${spacing} border-b border-[#D2AC58]/18`}>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className={`lg:col-span-6 flex flex-col justify-center ${imageRight ? '' : 'lg:order-2'}`}>
            {typeof c['kicker'] === 'string' && c['kicker'] && (
              <p className={`text-xs font-semibold tracking-wide mb-3 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
                {c['kicker']}
              </p>
            )}
            <h2 className={`font-serif text-3xl sm:text-4xl font-semibold tracking-tight ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
              {String(c['heading'] ?? section.title)}
            </h2>
            {typeof c['subheading'] === 'string' && c['subheading'] && (
              <p className={`mt-3 text-lg font-medium ${isDark ? 'text-[#F4E1AC]/90' : 'text-[#31443A]'}`}>
                {c['subheading']}
              </p>
            )}
            <div className="mt-4">{renderSafeBody(String(c['body'] ?? ''), isDark)}</div>
            {bullets.length > 0 && (
              <ul className="mt-5 space-y-2.5 border-t border-[#D2AC58]/25 pt-5">
                {bullets.map((b, i) => (
                  <li key={i} className={`flex items-start gap-2.5 text-sm ${isDark ? 'text-[#FAF8F3]/90' : 'text-[#1E3328]'}`}>
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D2AC58] shrink-0" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {typeof c['buttonLabel'] === 'string' && c['buttonLabel'] && (
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => handleLink(c['buttonUrl'], Boolean(c['buttonOpenNewTab']))}
                  className={`${isDark ? 'gold-foil-btn' : 'bg-[#0F3D24] text-[#FCF9F2] hover:bg-[#134A2C]'} inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition cursor-pointer whitespace-nowrap`}
                >
                  {c['buttonLabel']}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
          <div className={`lg:col-span-6 ${imageRight ? '' : 'lg:order-1'}`}>
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] overflow-hidden rounded-xl border border-[#D2AC58]/30 bg-[#082415]">
              <SafeImage
                src={sanitizeSafeUrl(c['image'], '/assets/sims/physio/a1e99abe6f9092f5c532cee7724031da.jpg')}
                alt={String(c['imageCaption'] ?? c['heading'] ?? '')}
                className="w-full h-full object-cover"
              />
              {typeof c['imageCaption'] === 'string' && c['imageCaption'] && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082415]/90 via-[#082415]/40 to-transparent p-4 text-xs text-[#F4E1AC]">
                  {c['imageCaption']}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (section.sectionType === 'stats_counter') {
    const items = Array.isArray(c['items']) ? (c['items'] as Array<Record<string, unknown>>) : [];
    return (
      <section className={`${wrapper} ${spacing} border-y border-[#D2AC58]/30`}>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          {Boolean(c['kicker'] || c['heading']) && (
            <div className={`mb-10 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
              {typeof c['kicker'] === 'string' && c['kicker'] && (
                <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
                  {c['kicker']}
                </p>
              )}
              {typeof c['heading'] === 'string' && c['heading'] && (
                <h2 className={`font-serif text-3xl sm:text-4xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
                  {c['heading']}
                </h2>
              )}
            </div>
          )}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {items.map((item, i) => (
              <Reveal key={i} delay={i * 90} className="space-y-1.5 border-t border-[#D2AC58]/30 pt-4">
                <div className={`font-serif text-4xl font-semibold tabular-nums ${isDark ? 'text-[#F0DC9E]' : 'text-[#0F3D24]'}`}>
                  {String(item['value'] ?? '')}
                </div>
                <div className={`text-sm font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#14251C]'}`}>
                  {String(item['label'] ?? '')}
                </div>
                <div className={`text-xs ${isDark ? 'text-[#FAF8F3]/70' : 'text-[#52645A]'}`}>
                  {String(item['detail'] ?? '')}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.sectionType === 'tabs_showcase') {
    const tabs = Array.isArray(c['tabs']) ? (c['tabs'] as Array<Record<string, unknown>>) : [];
    return (
      <DynamicTabsBlock
        kicker={String(c['kicker'] ?? '')}
        heading={String(c['heading'] ?? section.title)}
        tabs={tabs}
        wrapper={wrapper}
        spacing={spacing}
        isDark={isDark}
      />
    );
  }

  if (section.sectionType === 'card_deck_3d') {
    const items = Array.isArray(c['items']) ? (c['items'] as Array<Record<string, unknown>>) : [];
    return (
      <section className={`${wrapper} ${spacing}`}>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className={`mb-10 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
            {typeof c['kicker'] === 'string' && c['kicker'] && (
              <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
                {c['kicker']}
              </p>
            )}
            <h2 className={`font-serif text-3xl sm:text-4xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
              {String(c['heading'] ?? section.title)}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item, i) => (
              <motion.article
                key={i}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                className={`overflow-hidden rounded-xl border ${
                  isDark
                    ? 'border-[#F0DC9E]/25 bg-[#082415]/55'
                    : 'border-[#E9DEC7] bg-[#FCF9F2]'
                }`}
              >
                {typeof item['image'] === 'string' && item['image'] && (
                  <div className="aspect-[4/3] overflow-hidden bg-[#082415]">
                    <SafeImage
                      src={sanitizeSafeUrl(item['image'])}
                      alt={String(item['title'] ?? '')}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-6">
                  {typeof item['subtitle'] === 'string' && item['subtitle'] && (
                    <p className={`text-xs font-medium mb-1 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
                      {item['subtitle']}
                    </p>
                  )}
                  <h3 className={`font-serif text-xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
                    {String(item['title'] ?? '')}
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed ${isDark ? 'text-[#FAF8F3]/80' : 'text-[#42554B]'}`}>
                    {String(item['description'] ?? '')}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.sectionType === 'marquee_ticker') {
    const items = Array.isArray(c['items']) ? (c['items'] as Array<Record<string, unknown>>) : [];
    return (
      <section className={`${wrapper} ${spacing} border-y border-[#E9DEC7]`}>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 mb-6 text-center">
          {typeof c['kicker'] === 'string' && c['kicker'] && (
            <p className={`text-xs font-semibold tracking-wide mb-1 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
              {c['kicker']}
            </p>
          )}
          <h2 className={`font-serif text-2xl sm:text-3xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
            {String(c['heading'] ?? section.title)}
          </h2>
        </div>
        <Marquee continuous className="py-2" label={section.title}>
          {items.map((item, i) => (
            <div
              key={i}
              className={`px-6 py-3 mx-2 rounded-lg border whitespace-nowrap text-sm font-semibold flex items-center gap-3 ${
                isDark
                  ? 'border-[#F0DC9E]/25 bg-[#082415]/40 text-[#FCF9F2]'
                  : 'border-[#E9DEC7] bg-[#FAF8F3] text-[#0F3D24]'
              }`}
            >
              {typeof item['image'] === 'string' && item['image'] && (
                <SafeImage src={sanitizeSafeUrl(item['image'])} alt={String(item['label'] ?? '')} className="h-6 w-auto object-contain" />
              )}
              <span>{String(item['label'] ?? '')}</span>
            </div>
          ))}
        </Marquee>
      </section>
    );
  }

  if (section.sectionType === 'custom_grid') {
    const items = Array.isArray(c['items']) ? (c['items'] as Array<Record<string, unknown>>) : [];
    const cols = Number(c['columns']) === 2 ? 'md:grid-cols-2' : Number(c['columns']) === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3';
    return (
      <section className={`${wrapper} ${spacing}`}>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className={`mb-10 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
            {typeof c['kicker'] === 'string' && c['kicker'] && (
              <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
                {c['kicker']}
              </p>
            )}
            <h2 className={`font-serif text-3xl sm:text-4xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
              {String(c['heading'] ?? section.title)}
            </h2>
          </div>
          <div className={`grid grid-cols-1 ${cols} gap-6`}>
            {items.map((item, i) => (
              <article
                key={i}
                className={`flex flex-col overflow-hidden rounded-xl border ${
                  isDark ? 'border-[#F0DC9E]/25 bg-[#082415]/45' : 'border-[#E9DEC7] bg-[#FCF9F2]'
                }`}
              >
                {typeof item['image'] === 'string' && item['image'] && (
                  <div className="aspect-[16/10] overflow-hidden bg-[#082415]">
                    <SafeImage src={sanitizeSafeUrl(item['image'])} alt={String(item['title'] ?? '')} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col">
                  {typeof item['meta'] === 'string' && item['meta'] && (
                    <p className={`text-xs mb-1.5 ${isDark ? 'text-[#F0DC9E]' : 'text-[#6A7970]'}`}>{item['meta']}</p>
                  )}
                  <h3 className={`font-serif text-xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
                    {String(item['title'] ?? '')}
                  </h3>
                  <p className={`mt-2 text-sm leading-relaxed flex-1 ${isDark ? 'text-[#FAF8F3]/80' : 'text-[#42554B]'}`}>
                    {String(item['description'] ?? '')}
                  </p>
                  {typeof item['buttonLabel'] === 'string' && item['buttonLabel'] && (
                    <button
                      type="button"
                      onClick={() => handleLink(item['buttonUrl'])}
                      className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold cursor-pointer ${
                        isDark ? 'text-[#F0DC9E] hover:text-white' : 'text-[#0F3D24] hover:text-[#8C6A22]'
                      }`}
                    >
                      {item['buttonLabel']}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.sectionType === 'image_gallery') {
    const images = Array.isArray(c['images'])
      ? (c['images'] as Array<{ src: string; caption?: string }>)
      : [];
    return (
      <section className={`${wrapper} ${spacing}`}>
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className={`mb-8 ${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
            {typeof c['kicker'] === 'string' && c['kicker'] && (
              <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
                {c['kicker']}
              </p>
            )}
            <h2 className={`font-serif text-3xl sm:text-4xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
              {String(c['heading'] ?? section.title)}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() =>
                  onOpenLightbox?.(
                    images.map((x) => ({ src: sanitizeSafeUrl(x.src), caption: x.caption ?? '' })),
                    i
                  )
                }
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#D2AC58]/25 bg-[#082415] text-left cursor-pointer"
              >
                <SafeImage
                  src={sanitizeSafeUrl(img.src)}
                  alt={img.caption ?? ''}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {img.caption && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082415]/90 to-transparent p-3 text-xs text-[#FCF9F2]">
                    {img.caption}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.sectionType === 'rich_text') {
    return (
      <section className={`${wrapper} ${spacing}`}>
        <div className={`max-w-[920px] mx-auto px-5 sm:px-8 ${isCentered ? 'text-center' : ''}`}>
          {typeof c['kicker'] === 'string' && c['kicker'] && (
            <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
              {c['kicker']}
            </p>
          )}
          <h2 className={`font-serif text-3xl sm:text-4xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
            {String(c['heading'] ?? section.title)}
          </h2>
          <div className="mt-5">{renderSafeBody(String(c['body'] ?? ''), isDark)}</div>
          {typeof c['quote'] === 'string' && c['quote'] && (
            <blockquote
              className={`my-7 px-6 py-5 rounded-xl border ${
                isDark
                  ? 'border-[#F0DC9E]/25 bg-[#082415]/45 text-[#F4E1AC]'
                  : 'border-[#D2AC58]/35 bg-[#FCF9F2] text-[#0F3D24]'
              } font-serif text-xl italic`}
            >
              “{c['quote']}”
            </blockquote>
          )}
          {typeof c['buttonLabel'] === 'string' && c['buttonLabel'] && (
            <button
              type="button"
              onClick={() => handleLink(c['buttonUrl'], Boolean(c['buttonOpenNewTab']))}
              className="mt-4 inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold gold-foil-btn cursor-pointer"
            >
              {c['buttonLabel']}
              {c['buttonOpenNewTab'] ? <ExternalLink className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          )}
        </div>
      </section>
    );
  }

  if (section.sectionType === 'cta_banner') {
    return (
      <section className={`${wrapper} ${spacing} border-y border-[#D2AC58]/30`}>
        <div className={`max-w-[960px] mx-auto px-5 sm:px-8 ${isCentered ? 'text-center' : ''}`}>
          {typeof c['kicker'] === 'string' && c['kicker'] && (
            <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
              {c['kicker']}
            </p>
          )}
          <h2 className={`font-serif text-3xl sm:text-4xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
            {String(c['heading'] ?? section.title)}
          </h2>
          {typeof c['subtitle'] === 'string' && c['subtitle'] && (
            <p className={`mt-3 text-base sm:text-lg max-w-2xl ${isCentered ? 'mx-auto' : ''} ${isDark ? 'text-[#FAF8F3]/85' : 'text-[#42554B]'}`}>
              {c['subtitle']}
            </p>
          )}
          <div className={`mt-7 flex flex-wrap gap-3 ${isCentered ? 'justify-center' : ''}`}>
            {typeof c['primaryLabel'] === 'string' && c['primaryLabel'] && (
              <button
                type="button"
                onClick={() => handleLink(c['primaryUrl'], Boolean(c['openNewTab']))}
                className="gold-foil-btn inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-bold cursor-pointer whitespace-nowrap"
              >
                {c['primaryLabel']}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {typeof c['secondaryLabel'] === 'string' && c['secondaryLabel'] && (
              <button
                type="button"
                onClick={() => handleLink(c['secondaryUrl'], Boolean(c['openNewTab']))}
                className={`rounded-lg border px-6 py-3 text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                  isDark
                    ? 'border-[#F0DC9E]/55 text-[#FAF8F3] hover:bg-white/10'
                    : 'border-[#0F3D24]/30 text-[#0F3D24] hover:bg-[#0F3D24]/5'
                }`}
              >
                {c['secondaryLabel']}
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (section.sectionType === 'faq_accordion') {
    const items = Array.isArray(c['items']) ? (c['items'] as Array<{ question: string; answer: string }>) : [];
    return (
      <DynamicFaqBlock
        kicker={String(c['kicker'] ?? '')}
        heading={String(c['heading'] ?? section.title)}
        items={items}
        wrapper={wrapper}
        spacing={spacing}
        isDark={isDark}
      />
    );
  }

  return null;
};

const DynamicHeroBlock: React.FC<{
  slides: Array<Record<string, unknown>>;
  metrics: Array<Record<string, unknown>>;
  onLink: (url: unknown, openNewTab?: boolean) => void;
  onEnquire?: () => void;
}> = ({ slides, metrics, onLink, onEnquire }) => {
  const [index, setIndex] = useState(0);
  const safeSlides = slides.length > 0 ? slides : [{ kicker: 'SIMS', title: 'Welcome', titleAccent: 'Welcome', subtitle: '', image: '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg', ctaLabel: 'Explore', ctaUrl: '/programs' }];
  const slide = safeSlides[index % safeSlides.length]!;
  const titleStr = String(slide['title'] ?? '');
  const accent = String(slide['titleAccent'] ?? '');
  const accentAt = accent ? titleStr.indexOf(accent) : -1;

  return (
    <section className="text-white">
      <div className="home-hero relative isolate overflow-hidden bg-[#082415]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
            className="absolute inset-0 -z-20"
          >
            <SafeImage
              src={sanitizeSafeUrl(slide['image'], '/assets/sims/physio/2e2073250ba8e87bf91ef6cc9c256a06.jpg')}
              alt={String(slide['imageCaption'] ?? titleStr)}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="home-hero-shade pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto flex min-h-[inherit] max-w-[1440px] flex-col justify-end px-5 pb-20 pt-24 sm:px-10 lg:px-16">
          <div className="max-w-[820px]">
            <GoldRule className="mb-4" />
            <p className="mb-3 text-sm font-semibold tracking-wide text-[#F4E1AC]">
              {String(slide['kicker'] ?? '')}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FCF9F2]">
              {accentAt < 0 ? titleStr : titleStr.slice(0, accentAt)}
              {accentAt >= 0 && <em className="block text-[#F0DC9E]">{accent}</em>}
              {accentAt >= 0 && titleStr.slice(accentAt + accent.length)}
            </h1>
            <p className="mt-5 max-w-[650px] text-base leading-relaxed text-[#FAF8F3]/90 sm:text-lg">
              {String(slide['subtitle'] ?? '')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {onEnquire && (
                <button
                  type="button"
                  onClick={onEnquire}
                  className="gold-foil-btn inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-bold cursor-pointer"
                >
                  Admissions Enquiry <ArrowRight className="h-4 w-4" />
                </button>
              )}
              {typeof slide['ctaLabel'] === 'string' && slide['ctaLabel'] && (
                <button
                  type="button"
                  onClick={() => onLink(slide['ctaUrl'], Boolean(slide['ctaOpenNewTab']))}
                  className="rounded-lg border border-[#F0DC9E]/60 bg-[#082415]/45 px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] hover:bg-white/15 cursor-pointer"
                >
                  {slide['ctaLabel']}
                </button>
              )}
            </div>
          </div>
        </div>
        {safeSlides.length > 1 && (
          <div className="absolute inset-x-5 bottom-4 mx-auto flex max-w-[1312px] items-center justify-between sm:inset-x-10 lg:inset-x-16">
            <div className="flex items-center gap-2">
              {safeSlides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${i === index ? 'w-8 bg-[#F0DC9E]' : 'w-2 bg-white/60'}`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setIndex((i) => (i - 1 + safeSlides.length) % safeSlides.length)} className="hero-control cursor-pointer" aria-label="Previous slide">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => setIndex((i) => (i + 1) % safeSlides.length)} className="hero-control cursor-pointer" aria-label="Next slide">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
      {metrics.length > 0 && (
        <div className="metrics border-y border-[#D2AC58]/35 bg-[#FAF8F3]">
          <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-5 py-9 sm:px-8 lg:grid-cols-4">
            {metrics.map((m, i) => (
              <Reveal key={i} delay={i * 90} className="space-y-1">
                <div className="font-serif text-4xl font-semibold text-[#0F3D24] tabular-nums">
                  {typeof m['value'] === 'number' ? (
                    <AnimatedCounter target={m['value']} suffix={String(m['suffix'] ?? '')} isYear={Boolean(m['isYear'])} />
                  ) : (
                    String(m['value'] ?? '')
                  )}
                </div>
                <div className="text-sm font-semibold text-[#0F3D24]">{String(m['label'] ?? '')}</div>
                <div className="text-xs text-[#52645A]">{String(m['detail'] ?? '')}</div>
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

const DynamicTabsBlock: React.FC<{
  kicker: string;
  heading: string;
  tabs: Array<Record<string, unknown>>;
  wrapper: string;
  spacing: string;
  isDark: boolean;
}> = ({ kicker, heading, tabs, wrapper, spacing, isDark }) => {
  const [active, setActive] = useState(0);
  const current = tabs[active] ?? tabs[0];
  if (!current) return null;
  const highlights = Array.isArray(current['highlights']) ? (current['highlights'] as string[]) : [];

  return (
    <section className={`${wrapper} ${spacing}`}>
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="mb-8 max-w-2xl">
          {kicker && (
            <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
              {kicker}
            </p>
          )}
          <h2 className={`font-serif text-3xl sm:text-4xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
            {heading}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((t, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`px-4 py-2 text-sm font-semibold rounded-lg border transition cursor-pointer whitespace-nowrap ${
                i === active
                  ? 'bg-[#0F3D24] text-[#FCF9F2] border-[#0F3D24]'
                  : isDark
                    ? 'border-[#F0DC9E]/30 text-[#FAF8F3]/80 hover:bg-white/10'
                    : 'border-[#E2D5B7] bg-white text-[#14251C] hover:border-[#0F3D24]/40'
              }`}
            >
              {String(t['label'] ?? `Tab ${i + 1}`)}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <h3 className={`font-serif text-2xl sm:text-3xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
              {String(current['heading'] ?? current['label'] ?? '')}
            </h3>
            <div className="mt-3">{renderSafeBody(String(current['body'] ?? ''), isDark)}</div>
            {highlights.length > 0 && (
              <ul className="mt-5 space-y-2 border-t border-[#D2AC58]/25 pt-4">
                {highlights.map((h, i) => (
                  <li key={i} className={`flex items-start gap-2 text-sm ${isDark ? 'text-[#FAF8F3]/90' : 'text-[#21352A]'}`}>
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#D2AC58] shrink-0" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#D2AC58]/30 bg-[#082415]">
              <SafeImage
                src={sanitizeSafeUrl(current['image'], '/assets/sims/physio/16989370132.jpg')}
                alt={String(current['heading'] ?? '')}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const DynamicFaqBlock: React.FC<{
  kicker: string;
  heading: string;
  items: Array<{ question: string; answer: string }>;
  wrapper: string;
  spacing: string;
  isDark: boolean;
}> = ({ kicker, heading, items, wrapper, spacing, isDark }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section className={`${wrapper} ${spacing}`}>
      <div className="max-w-[920px] mx-auto px-5 sm:px-8">
        <div className="mb-8">
          {kicker && (
            <p className={`text-xs font-semibold tracking-wide mb-2 ${isDark ? 'text-[#F0DC9E]' : 'text-[#8C6A22]'}`}>
              {kicker}
            </p>
          )}
          <h2 className={`font-serif text-3xl sm:text-4xl font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
            {heading}
          </h2>
        </div>
        <div className="divide-y divide-[#D2AC58]/25 border-y border-[#D2AC58]/25">
          {items.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <motion.div key={i} initial={false} viewport={CINEMATIC_VIEWPORT}>
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className={`font-serif text-lg font-semibold ${isDark ? 'text-[#FCF9F2]' : 'text-[#0F3D24]'}`}>
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform ${isDark ? 'text-[#F0DC9E]' : 'text-[#0F3D24]'} ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
                      className="overflow-hidden"
                    >
                      <p className={`pb-5 text-sm leading-relaxed ${isDark ? 'text-[#FAF8F3]/85' : 'text-[#31443A]'}`}>
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
