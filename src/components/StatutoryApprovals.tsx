import { GoldRule, Reveal, SafeImage } from './MotionPrimitives';
import { Marquee } from './Marquee';
import { APPROVALS } from '../data/simsData';

export function StatutoryApprovals() {
  return (
    <section aria-label="Statutory Approvals & Affiliations" className="py-10 sm:py-14 ivory-subtle-grain overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <GoldRule className="mb-3" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967227] mb-3">
                Statutory Approvals & Affiliations
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F3D24]">
                Recognized by National & State <em className="editorial-accent">Health Authorities</em>
              </h2>
            </div>
          </Reveal>
        </div>

        <Marquee continuous label="SIMS accreditations and academic partners" className="approval-marquee relative py-4 border-y border-[#D8C7A0]/65 bg-[#FCF9F2]/85">
          {APPROVALS.map((ap) => (
            <div
              key={ap.shortName}
              className="flex items-center gap-3 px-4 py-4 rounded-xl bg-[#FCF9F2] border border-[#E9DEC7] shadow-[0_8px_22px_-16px_rgba(8,36,21,0.22)] w-[min(296px,88vw)]"
            >
              <div className="w-12 h-12 rounded-lg bg-white p-1 border border-[#E9DEC7] flex items-center justify-center shrink-0">
                <SafeImage
                  src={ap.logo}
                  alt={ap.name}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0F3D24]">{ap.shortName}</p>
                <p className="mt-0.5 text-xs leading-4 text-[#36453C] whitespace-normal [overflow-wrap:anywhere]">{ap.name}</p>
              </div>
            </div>
          ))}
        </Marquee>

    </section>
  );
}
