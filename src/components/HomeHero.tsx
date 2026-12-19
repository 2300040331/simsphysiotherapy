import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, KEY_METRICS, PageId, type HeroSlide } from '../data/simsData.ts';
import { useInView, useScroll, motion, AnimatePresence } from 'framer-motion';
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
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] });
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const reduced = useReducedMotion();

  const safeIndex = index % activeSlides.length;
  const slide = activeSlides[safeIndex]!;
  const accentAt = slide.titleAccent ? slide.title.indexOf(slide.titleAccent) : -1;

  useEffect(() => {
    if (keyboardFocus || !visible || reduced || activeSlides.length < 2) return;
    const next = new Image();
    next.src = activeSlides[(safeIndex + 1) % activeSlides.length]!.image;
    const timer = window.setTimeout(
      () => setIndex((i) => (i + 1) % activeSlides.length),
      SLIDE_DELAY_MS
    );
    return () => window.clearTimeout(timer);
  }, [safeIndex, reduced, keyboardFocus, visible, activeSlides]);

  const move = (step: number) =>
    setIndex((i) => (i + step + activeSlides.length) % activeSlides.length);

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
        <div aria-hidden className="hero-line">
          <motion.div style={{ scaleY: scrollYProgress }} />
        </div>
        <div className="mx-auto flex min-h-[inherit] max-w-[1440px] flex-col justify-end px-5 pb-20 pt-24 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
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
        <div className="absolute inset-x-5 bottom-4 mx-auto flex max-w-[1312px] items-center justify-between sm:inset-x-10 lg:inset-x-16">
          <div className="flex items-center gap-2" aria-label="Choose a banner">
            {activeSlides.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show banner ${i + 1}`}
                aria-current={i === safeIndex ? 'true' : undefined}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === safeIndex ? 'w-9 bg-[#F0DC9E]' : 'w-2 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
          <div className="hero-arrows flex gap-2">
            <button
              type="button"
              aria-label="Previous banner"
              onClick={() => move(-1)}
              className="hero-control cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next banner"
              onClick={() => move(1)}
              className="hero-control cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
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
