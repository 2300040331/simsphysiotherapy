import { INSTITUTION_DETAILS, HERO_SLIDES, FACILITIES } from '../data/simsData';
import { GoldRule, Reveal } from './MotionPrimitives';
import { CurvedImageCarousel, type CurvedGalleryItem } from './CurvedImageCarousel';

const benefitPhotos: Omit<CurvedGalleryItem, 'description'>[] = [
  { title: 'Academic Excellence', image: HERO_SLIDES[0].image, imageAlt: HERO_SLIDES[0].imageCaption },
  { title: 'Clinical Training', image: FACILITIES[2].images[1].src, imageAlt: FACILITIES[2].images[1].caption, objectPosition: '50% 55%' },
  { title: 'NCAHP Labs', image: FACILITIES[1].images[2].src, imageAlt: FACILITIES[1].images[2].caption },
  { title: 'Professional Workshops', image: HERO_SLIDES[1].image, imageAlt: 'SIMS postgraduate clinical teaching session', objectPosition: '60% 50%' },
  { title: 'Research & Learning', image: FACILITIES[4].images[0].src, imageAlt: FACILITIES[4].images[0].caption },
  { title: 'Global Alumni Network', image: '/assets/sims/physio/1794209095WhatsApp_Image_2026-11-05_at_10.36.59_AM.jpeg', imageAlt: 'SIMS graduation day' },
];
const items = INSTITUTION_DETAILS.why.map((description, i) => ({
  ...benefitPhotos[i],
  description: i === 0 ? '' : description,
}));

export function WhyChooseCarousel() {
  return (
    <section className="overflow-hidden bg-ivory py-16 text-forest sm:py-20" aria-labelledby="why-choose-heading">
      <Reveal className="mx-auto max-w-[1280px] px-5 text-center">
        <GoldRule className="mx-auto mb-3" />
        <p className="text-xs font-semibold uppercase tracking-[.22em]">The SIMS Difference</p>
        <h2 id="why-choose-heading" className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Why Choose <em className="font-medium text-gold">SIMS</em></h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed sm:text-base">
          Discover the academic, clinical and professional opportunities at SIMS College of Physiotherapy.
        </p>
      </Reveal>
      <CurvedImageCarousel label="Why Choose SIMS" items={items} />
    </section>
  );
}
