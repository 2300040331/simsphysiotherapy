import React, { useEffect, useLayoutEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_SLIDES, KEY_METRICS, PageId, type HeroSlide } from '../data/simsData.ts';
import { useInView, motion, AnimatePresence } from 'framer-motion';
import { HighlightsTicker } from './HighlightsTicker.tsx';
import {
  ParallaxFrame,
  RevealText,
  Reveal,
  AnimatedCounter,
  SafeImage,
  useReducedMotion,
  GoldRule,
  CINEMATIC_EASE,
  CINEMATIC_VIEWPORT,
} from './MotionPrimitives.tsx';

const SLIDE_DELAY_MS = 5000;

interface HomeHeroProps {
  onNavigate: (page: PageId) => void;
  onEnquire: () => void;
  cmsContent?: Record<string, unknown>;
}

export function HomeHero({ onNavigate, onEnquire, cmsContent }: HomeHeroProps) {
  const cmsSlidesRaw = Array.isArray(cmsContent?.['slides'])
    ? (cmsContent?.['slides'] as Array<Record<string, unknown>>)
    : null;
  const activeSlides: HeroSlide[] =
    cmsSlidesRaw && cmsSlidesRaw.length > 0
      ? cmsSlidesRaw.map((s, idx) => {
          const urlStr = String(s['ctaUrl'] ?? s['ctaPage'] ?? 'programs').replace(/^\/+/, '');
          return {
            id: String(s['id'] ?? `cms-slide-${idx}`),
            kicker: String(s['kicker'] ?? ''),
            title: String(s['title'] ?? ''),
            titleAccent: String(s['titleAccent'] ?? ''),
            subtitle: String(s['subtitle'] ?? ''),
            image: String(s['image'] ?? HERO_SLIDES[0]!.image),
            imageCaption: String(s['imageCaption'] ?? s['title'] ?? ''),
            ctaLabel: String(s['ctaLabel'] ?? 'Explore Programs'),
            ctaPage: (urlStr || 'programs') as PageId,
          };
        })
      : HERO_SLIDES;

  const cmsMetricsRaw = Array.isArray(cmsContent?.['metrics'])
    ? (cmsContent?.['metrics'] as typeof KEY_METRICS)
    : null;
  const activeMetrics =
    cmsMetricsRaw && cmsMetricsRaw.length > 0 ? cmsMetricsRaw : KEY_METRICS;

  const [index, setIndex] = useState(0);
  const stage = React.useRef<HTMLDivElement>(null);
  const visible = useInView(stage);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const reduced = useReducedMotion();

  const safeIndex = index % activeSlides.length;
  const slide = activeSlides[safeIndex]!;
  const accentAt = slide.titleAccent ? slide.title.indexOf(slide.titleAccent) : -1;
  const nextImage = activeSlides[(safeIndex + 1) % activeSlides.length]!.image;

  useLayoutEffect(() => {
    const element = stage.current;
    if (!element) return;
    const ticker = element.parentElement?.querySelector('.sims-ticker-shell');
    const measure = () => {
      const offset = Math.max(0, element.getBoundingClientRect().top + window.scrollY);
      element.style.setProperty('--hero-top-offset', `${offset}px`);
      element.style.setProperty('--hero-ticker-height', `${ticker?.getBoundingClientRect().height ?? 0}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    const header = document.querySelector('.site-header');
    if (header) observer.observe(header);
    if (header?.previousElementSibling) observer.observe(header.previousElementSibling);
    if (ticker) observer.observe(ticker);
    window.addEventListener('resize', measure);
    return () => { observer.disconnect(); window.removeEventListener('resize', measure); };
  }, []);

  useEffect(() => {
    if (keyboardFocus || !visible || activeSlides.length < 2) return;
    const next = new Image();
    next.src = nextImage;
    const timer = window.setTimeout(
      () => setIndex((i) => (i + 1) % activeSlides.length),
      SLIDE_DELAY_MS
    );
    return () => window.clearTimeout(timer);
  }, [safeIndex, keyboardFocus, visible, activeSlides.length, nextImage]);

  return (
    <section className="text-white">
      <div
        ref={stage}
        onFocus={(e) => setKeyboardFocus(e.target.matches(':focus-visible'))}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setKeyboardFocus(false);
        }}
        onPointerDown={() => setKeyboardFocus(false)}
        className="home-hero relative isolate overflow-hidden bg-[#082415]"
      >
        <AnimatePresence initial={true}>
          <motion.div
            key={slide.id}
            className="absolute inset-0 -z-20"
            initial={reduced ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.58 },
            }}
            transition={{
              duration: reduced ? 0 : 0.8,
              delay: reduced ? 0 : 0.58,
              ease: CINEMATIC_EASE,
            }}
          >
            <ParallaxFrame hero>
              <SafeImage
                key={slide.id}
                fetchPriority="high"
                src={slide.image}
                alt={slide.imageCaption}
                className="home-hero-photo h-full w-full object-cover object-center"
              />
            </ParallaxFrame>
          </motion.div>
        </AnimatePresence>
        <div className="home-hero-shade pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="hero-vertical-sheen pointer-events-none absolute inset-0 -z-10 opacity-70" />
        <div aria-hidden className="mesh" />
        <div className="home-hero-content mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 sm:px-10 lg:px-16">
          <div className="home-hero-copy max-w-[820px]">
            <GoldRule className="mb-4" />
            <p
              key={slide.id}
              className="hero-tag editorial-eyebrow mb-4 text-sm font-semibold tracking-wide text-[#F4E1AC] sm:text-base"
            >
              {slide.kicker}
            </p>
            <h1 key={slide.title} className="font-serif font-semibold tracking-tight text-[#FCF9F2]">
              <RevealText delay={180}>
                {accentAt < 0 ? slide.title : slide.title.slice(0, accentAt)}
              </RevealText>
              {accentAt >= 0 && (
                <RevealText delay={285}>
                  <em className="block font-semibold text-[#F0DC9E]">{slide.titleAccent}</em>
                </RevealText>
              )}
              {accentAt >= 0 && slide.title.slice(accentAt + slide.titleAccent.length)}
            </h1>
            <motion.p
              key={slide.subtitle}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={CINEMATIC_VIEWPORT}
              transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : 0.4, ease: CINEMATIC_EASE }}
              className="sims-hero-body mt-5 max-w-[650px] text-base leading-relaxed text-[#FAF8F3]/90 sm:text-lg"
            >
              {slide.subtitle}
            </motion.p>
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={CINEMATIC_VIEWPORT}
              transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : 0.6, ease: CINEMATIC_EASE }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <button
                type="button"
                onClick={onEnquire}
                className="gold-foil-btn inline-flex items-center gap-3 rounded-lg px-6 py-3.5 text-sm font-bold transition cursor-pointer"
              >
                Admissions Enquiry <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(slide.ctaPage)}
                className="rounded-lg border border-[#F0DC9E]/60 bg-[#082415]/45 px-6 py-3.5 text-sm font-semibold text-[#FAF8F3] backdrop-blur-sm transition hover:bg-[#FAF8F3]/15 hover:border-[#F6E4B0] cursor-pointer"
              >
                {slide.ctaLabel}
              </button>
            </motion.div>
          </div>
        </div>
      </div>
      <HighlightsTicker />
      <div className="metrics border-y border-[#D2AC58]/35">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-5 py-9 sm:px-8 lg:grid-cols-4">
          {activeMetrics.map((metric, i) => (
            <Reveal
              key={metric.label}
              delay={i * 120}
              direction={i % 2 === 0 ? 'left' : 'right'}
              className="space-y-1"
            >
              <div className="font-serif text-4xl font-semibold text-[#0F3D24] tabular-nums">
                <AnimatedCounter
                  target={Number(metric.value)}
                  suffix={String(metric.suffix ?? '')}
                  isYear={Boolean(metric.isYear)}
                  delay={i * 0.12 + 0.12}
                />
              </div>
              <div className="text-sm font-semibold text-[#0F3D24]">{metric.label}</div>
              <div className="text-xs text-[#52645A]">{metric.detail}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
