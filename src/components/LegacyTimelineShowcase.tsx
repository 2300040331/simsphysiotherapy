import { useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Maximize2, Handshake } from 'lucide-react';
import { legacyShowcaseDefaults } from '../data/nativeContent';
import { ABOUT_TABS } from '../data/simsData';
import { useNativeContent } from '../lib/useNativeContent';
import { EditorialTitle, SafeImage, type LightboxImage } from './MotionPrimitives';
import './LegacyTimelineShowcase.css';

export function LegacyTimelineShowcase({ onOpenLightbox }: {
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}) {
  const [active, setActive] = useState(0);
  const content = useNativeContent('about');
  const showcase = { ...legacyShowcaseDefaults, ...(content.legacyShowcase as Partial<typeof legacyShowcaseDefaults> | undefined) };
  const { credentials, impact, vision, mission, campusPhoto, campusCaption, partners } = showcase;
  const showcaseTabs = Array.isArray(content.tabs) && content.tabs.length ? content.tabs as typeof ABOUT_TABS : ABOUT_TABS;
  const currentIndex = Math.min(active, showcaseTabs.length - 1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  const tab = showcaseTabs[currentIndex];

  function handleKeys(event: KeyboardEvent<HTMLButtonElement>) {
    let next = active;
    if (event.key === 'ArrowRight') next = (currentIndex + 1) % showcaseTabs.length;
    else if (event.key === 'ArrowLeft') next = (currentIndex + showcaseTabs.length - 1) % showcaseTabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = showcaseTabs.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="legacy-showcase" aria-label="SIMS legacy showcase">
      <div className="legacy-ribbon" aria-label="Institutional credentials">
        {credentials.map(({ value, label }) => (
          <div key={value} className="legacy-credential"><strong>{value}</strong><span> — {label}</span></div>
        ))}
      </div>
      <div className="legacy-inner">
        <div className="legacy-tabs" role="tablist" aria-label="About SIMS topics">
          {showcaseTabs.map((item, i) => (
            <button key={item.id} ref={el => { tabs.current[i] = el; }} type="button" role="tab"
              id={`legacy-tab-${i}`} aria-controls="legacy-panel" aria-selected={active === i}
              tabIndex={active === i ? 0 : -1} onKeyDown={handleKeys} onClick={() => setActive(i)}>
              <span>{item.index}.</span> {item.title}
            </button>
          ))}
        </div>
        <div id="legacy-panel" className="legacy-panel-stack" role="tabpanel" aria-labelledby={`legacy-tab-${active}`} tabIndex={0}>
          <AnimatePresence initial={false}>
            <motion.div key={tab.id} className="legacy-panel-content"
              initial={reduced ? false : { opacity: 0, y: 10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: -6, scale: 0.995 }}
              transition={{ duration: reduced ? 0 : 0.22, ease: 'easeOut' }}>
              {currentIndex === 0 && <div className="legacy-split">
                <figure className="legacy-photo">
                  <button type="button" className="legacy-photo-button" aria-label="Enlarge SIMS campus photograph"
                    onClick={() => onOpenLightbox([{ src: campusPhoto, caption: campusCaption }], 0)}>
                    <SafeImage src={campusPhoto} alt={campusCaption} />
                    <Maximize2 aria-hidden size={18} />
                  </button>
                  <figcaption className="legacy-timeline"><span>{showcase.timelineStart}</span><i aria-hidden /><span>{showcase.timelineEnd}</span></figcaption>
                </figure>
                <div className="legacy-copy"><h2><EditorialTitle text={tab.heading} /></h2><p>{tab.paragraphs[0]}</p></div>
              </div>}
              {currentIndex === 1 && <div className="legacy-vision">
                {[[showcase.visionTitle, vision], [showcase.missionTitle, mission]].map(([title, copy]) => <article className="legacy-parchment" key={title}>
                  <span className="legacy-rule" aria-hidden /><h2>{title}</h2><p>{copy}</p>
                </article>)}
              </div>}
              {currentIndex === 2 && <div className="legacy-split">
                <div className="legacy-copy"><h2><EditorialTitle text={tab.heading} /></h2><p>{tab.paragraphs[0]}</p><p>{tab.paragraphs[1]}</p></div>
                <div className="legacy-impact">{impact.map(({ value, label }) => <div key={value}><strong>{value}</strong><span>{label}</span></div>)}</div>
              </div>}
              {currentIndex === 3 && <div className="legacy-split">
                <div className="legacy-copy"><h2><EditorialTitle text={tab.heading} /></h2><p>{tab.paragraphs[0]}</p><p>{tab.paragraphs[1]}</p></div>
                <div className="legacy-partners">{partners.map(partner =>
                  <div className="legacy-partner" key={partner}><Handshake aria-hidden size={21} /><span>{partner}</span></div>
                )}</div>
              </div>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
