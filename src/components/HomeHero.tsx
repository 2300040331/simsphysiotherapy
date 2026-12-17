import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, KEY_METRICS, PageId } from '../data/simsData';
import { CountUp, SafeImage, useReducedMotion } from './MotionPrimitives';

interface HomeHeroProps {
  onNavigate: (page: PageId) => void;
  onEnquire: () => void;
}

export function HomeHero({ onNavigate, onEnquire }: HomeHeroProps) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const slide = HERO_SLIDES[index];
  const accentAt = slide.title.indexOf(slide.titleAccent);

  useEffect(() => {
    if (reduced || HERO_SLIDES.length < 2) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % HERO_SLIDES.length), 8000);
    return () => window.clearTimeout(timer);
  }, [index, reduced]);

  const move = (step: number) => setIndex((i) => (i + step + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section className="text-white">
      <div className="home-hero relative isolate overflow-hidden bg-[#102b1d]">
        <div className="absolute inset-0 -z-20" key={slide.id}>
          <SafeImage src={slide.image} alt={slide.imageCaption}
            className="home-hero-photo h-full w-full object-cover object-center" />
        </div>
        <div className="home-hero-shade pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto flex min-h-[inherit] max-w-[1440px] flex-col justify-end px-5 pb-20 pt-24 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
          <div key={slide.id} className="home-hero-copy max-w-[800px]">
            <p className="mb-4 text-sm font-semibold tracking-wide text-[#F3DFA5] sm:text-lg">{slide.kicker}</p>
            <h1 className="font-serif text-[clamp(2.7rem,6.5vw,6.5rem)] font-medium leading-[0.98] tracking-tight text-white">
              {accentAt < 0 ? slide.title : slide.title.slice(0, accentAt)}
              {accentAt >= 0 && <em className="block font-medium text-[#E9CB72]">{slide.titleAccent}</em>}
              {accentAt >= 0 && slide.title.slice(accentAt + slide.titleAccent.length)}
            </h1>
            <p className="mt-5 max-w-[650px] text-base leading-relaxed text-white/90 sm:text-xl">{slide.subtitle}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={onEnquire}
                className="inline-flex items-center gap-3 rounded-lg bg-[#D7B35F] px-6 py-3.5 text-sm font-semibold text-[#281B12] transition hover:bg-[#F0D68C]">
                Admissions Enquiry <ArrowRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => onNavigate(slide.ctaPage)}
                className="rounded-lg border border-white/65 bg-[#14251C]/25 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20">
                {slide.ctaLabel}
              </button>
            </div>
          </div>
        </div>
        <div className="absolute inset-x-5 bottom-4 mx-auto flex max-w-[1312px] items-center justify-between sm:inset-x-10 lg:inset-x-16">
          <div className="flex items-center gap-2" aria-label="Choose a banner">
            {HERO_SLIDES.map((item, i) => (
              <button key={item.id} type="button" aria-label={`Show banner ${i + 1}`}
                aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${i === index ? 'w-9 bg-[#E9CB72]' : 'w-2 bg-white/65 hover:bg-white'}`} />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous banner" onClick={() => move(-1)} className="hero-control"><ChevronLeft size={18} /></button>
            <button type="button" aria-label="Next banner" onClick={() => move(1)} className="hero-control"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
      <div className="border-y border-[#C9A452]/35 bg-gradient-to-r from-[#3D281C] via-[#492F20] to-[#3D281C]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-5 py-8 sm:px-8 lg:grid-cols-4">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-serif text-4xl font-semibold text-[#E8D49E] tabular-nums">
                <CountUp target={metric.value} suffix={metric.suffix} isYear={metric.isYear} />
              </div>
              <div className="text-sm font-semibold">{metric.label}</div>
              <div className="text-xs text-white/75">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
