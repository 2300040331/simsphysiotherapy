import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, animate, motion, useInView, useMotionValue, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Maximize2, Pause, Play } from 'lucide-react';
import { NEWS_EVENTS, type NewsItem, type PageId } from '../data/simsData';
import { type LightboxImage, SafeImage } from './MotionPrimitives';
import './NewsChronicle.css';

const filters = ['All', '2026 Highlights', 'Workshops & CMEs', 'Community Outreach & NSS'] as const;
const ease = [.22, 1, .36, 1] as const;
const interval = 6000;
const wrap = (value: number, length: number) => ((value % length) + length) % length;

export function NewsChronicle({ onNavigate, onOpenLightbox }: {
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}) {
  const [filter, setFilter] = useState<string>('All');
  const [active, setActive] = useState(0);
  const [anchor, setAnchor] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const reduced = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: .15 });
  const progress = useMotionValue(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const stories = filter === 'All' ? NEWS_EVENTS : NEWS_EVENTS.filter(item => item.category === filter);
  const index = wrap(active, stories.length);
  const story = stories[index];
  const feed = Array.from({ length: Math.min(2, stories.length - 1) }, (_, i) => stories[wrap(anchor + i + 1, stories.length)]);
  const stopped = paused || hovered || focused || !!reduced || !inView || stories.length < 2;

  useEffect(() => {
    if (stopped) return;
    const control = animate(progress, 1, {
      duration: (1 - progress.get()) * interval / 1000,
      ease: 'linear',
      onComplete: () => {
        const next = wrap(index + 1, stories.length);
        setActive(next);
        setAnchor(next);
        progress.set(0);
      },
    });
    return () => control.stop();
  }, [stopped, index, stories.length, progress, cycle]);

  function select(next: number, updateFeed = true) {
    const normalized = wrap(next, stories.length);
    progress.set(0);
    setCycle(value => value + 1);
    setActive(normalized);
    if (updateFeed) setAnchor(normalized);
  }
  function changeFilter(next: string) {
    progress.set(0);
    setCycle(value => value + 1);
    setFilter(next);
    setActive(0);
    setAnchor(0);
  }
  function openGallery(item: NewsItem) {
    onOpenLightbox((item.gallery?.length ? item.gallery : [item.image]).map(src => ({
      src, caption: `${item.title} (${item.dateLabel}) — ${item.summary}`,
    })), 0);
  }
  if (!story) return null;

  return (
    <section ref={section} id="news" className="chronicle-section"
      onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false); }}>
      <div className="chronicle-container">
        <div className="chronicle-header">
          <motion.header initial={reduced ? false : { x: -36, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: .25 }} transition={{ duration: .6, ease }}>
            <span className="chronicle-rule" aria-hidden />
            <p>Campus Chronicles &amp; NSS Outreach (2,500+ Beneficiaries)</p>
            <h2>News, Events &amp; <em>Community Camps</em></h2>
          </motion.header>
          <LayoutGroup id="chronicle-filters">
            <motion.div className="chronicle-filters" role="group" aria-label="Filter events"
              initial={reduced ? false : { x: 36, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: .2 }} transition={{ duration: .6, ease }}>
              {filters.map(category => (
                <button key={category} type="button" aria-pressed={filter === category} onClick={() => changeFilter(category)}>
                  {filter === category && <motion.span className="chronicle-active-filter" layoutId="activeEventFilter"
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 32 }} />}
                  <span>{category}</span>
                </button>
              ))}
            </motion.div>
          </LayoutGroup>
        </div>
        <div className="chronicle-spread">
          <motion.div className="chronicle-cover-entry"
            initial={reduced ? false : { opacity: 0, scale: 1.04, clipPath: 'inset(0 100% 0 0 round 22px)' }}
            whileInView={{ opacity: 1, scale: 1, clipPath: 'inset(0 0% 0 0 round 22px)' }}
            viewport={{ once: true, amount: .15 }} transition={{ duration: .7, ease }}>
            <article className="chronicle-cover"
              onTouchStart={e => { touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
              onTouchEnd={e => {
                if (!touchStart.current) return;
                const dx = e.changedTouches[0].clientX - touchStart.current.x;
                const dy = e.changedTouches[0].clientY - touchStart.current.y;
                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) select(index + (dx < 0 ? 1 : -1));
                touchStart.current = null;
              }}>
              <AnimatePresence initial={false}>
                <motion.div key={story.id} className="chronicle-cover-content"
                  initial={reduced ? false : { opacity: 0, clipPath: 'inset(0 0 0 12%)' }}
                  animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)' }}
                  exit={{ opacity: 0, scale: 1.035 }}
                  transition={{ duration: reduced ? 0 : .55, ease }}>
                  <motion.div className="chronicle-cover-image"
                    animate={reduced ? { scale: 1 } : { scale: [1, 1.07, 1], x: ['0%', '-1%', '0%'] }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}>
                    <SafeImage src={story.image} alt={story.title} />
                  </motion.div>
                  <div className="chronicle-vignette" aria-hidden />
                  <div className="chronicle-cover-copy">
                    <span className="chronicle-date-pill">{story.category} · {story.dateLabel}</span>
                    <motion.div initial={reduced ? false : { y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: reduced ? 0 : .45, delay: reduced ? 0 : .1, ease }}>
                      <h3>{story.title}</h3>
                      <p>{story.summary}</p>
                      <button type="button" className="chronicle-read" onClick={() => openGallery(story)}>
                        Read Full Coverage <ArrowRight size={17} aria-hidden />
                      </button>
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
              <button type="button" className="chronicle-expand" aria-label={`View photos for ${story.title}`}
                onClick={() => openGallery(story)}><Maximize2 size={17} /></button>
              <motion.div className="chronicle-progress" style={{ scaleX: progress }} aria-hidden />
            </article>
          </motion.div>
          <div className="chronicle-feed">
            {feed.length > 0 && <motion.div key={filter + ':' + anchor} className="chronicle-feed-rows"
              initial="hidden" whileInView="shown" viewport={{ once: true, amount: .1 }}
              variants={{ hidden: {}, shown: { transition: { staggerChildren: reduced ? 0 : .12 } } }}>
              {feed.map(item => {
                const itemIndex = stories.findIndex(entry => entry.id === item.id);
                return (
                  <motion.article key={item.id} className="chronicle-row"
                    variants={{ hidden: { opacity: reduced ? 1 : 0, x: reduced ? 0 : 40 },
                      shown: { opacity: 1, x: 0, transition: { duration: .55, ease } } }}
                    whileHover={reduced ? undefined : { x: 6 }}
                    onClick={e => { if (!(e.target as Element).closest('button')) select(itemIndex, false); }}
                    data-active={story.id === item.id || undefined}
                    onPointerEnter={e => { if (e.pointerType === 'mouse') select(itemIndex, false); }}>
                    <motion.span className="chronicle-divider" aria-hidden
                      variants={{ hidden: { scaleX: reduced ? 1 : 0 }, shown: { scaleX: 1, transition: { duration: .5, ease } } }} />
                    <button type="button" className="chronicle-thumb" aria-label={`Feature ${item.title}`}
                      onClick={() => select(itemIndex, false)}>
                      <SafeImage src={item.image} alt="" loading="lazy" />
                    </button>
                    <div className="chronicle-row-copy">
                      <p className="chronicle-meta">{item.category} · {item.dateLabel}</p>
                      <h3><button type="button" onClick={() => select(itemIndex, false)}>{item.title}</button></h3>
                      <p className="chronicle-summary">{item.summary}</p>
                      <button type="button" className="chronicle-learn" onClick={() => openGallery(item)}>
                        Learn More <ArrowRight size={15} aria-hidden />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>}
            {stories.length > 1 && <div className="chronicle-controls">
              <span>{String(index + 1).padStart(2, '0')} / {String(stories.length).padStart(2, '0')}</span>
              <div>
                <button type="button" aria-label="Previous story" onClick={() => select(index - 1)}><ArrowLeft size={16} /></button>
                <button type="button" aria-label="Next story" onClick={() => select(index + 1)}><ArrowRight size={16} /></button>
                {!reduced && <button type="button" aria-label={paused ? 'Resume story rotation' : 'Pause story rotation'}
                  aria-pressed={paused} onClick={() => setPaused(value => !value)}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
              </div>
            </div>}
          </div>
        </div>
        <div className="chronicle-bottom">
          <p><CalendarDays size={18} aria-hidden /> <strong>21 Outreach Programs</strong><span aria-hidden>·</span> Community Health Camps</p>
          <div className="chronicle-actions">
            <button type="button" className="chronicle-all" onClick={() => onNavigate('news')}>View All 83 Events <ArrowUpRight size={17} /></button>
            <button type="button" className="chronicle-outreach" onClick={() => onNavigate('outreach')}>21 Outreach Programs <ArrowUpRight size={17} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
