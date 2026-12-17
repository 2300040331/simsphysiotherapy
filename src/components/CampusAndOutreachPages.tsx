import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Search,
  Upload,
} from 'lucide-react';
import {
  CONTACT_INFO,
  CPD_WORKSHOPS,
  GLOBAL_DESTINATIONS,
  PLACEMENT_PARTNERS,
  PageId,
  RESEARCH_DOMAINS,
  TESTIMONIALS,
} from '../data/simsData';
import {
  PressCategory,
  SYNCED_OUTREACH_PROGRAMS,
  SYNCED_PRESS_EVENTS,
  SyncedOutreachProgram,
  SyncedPressEvent,
} from '../data/syncedArchive';
import { LightboxImage, Reveal, SafeImage, TiltCard } from './MotionPrimitives';
import { PageSubHeader } from './PageSubHeader';

interface SharedPageProps {
  onNavigate: (page: PageId) => void;
  onOpenEnquiry: (programLabel?: string) => void;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

/* ============================================================================
   7. RESEARCH & CPD PAGE (research.php)
   ============================================================================ */
export const ResearchPage: React.FC<SharedPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <PageSubHeader
        pageId="research"
        kicker="Continuous Professional Development & Evidence-Based Practice"
        title="Research, Workshops & CMEs"
        subtitle="SIMS College of Physiotherapy integrates workshops, national conferences, and 150-seat Conference Hall CMEs directly into academic life."
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7A2F]">
                150-Seat Conference Hall
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                Continuous Professional Development Activities
              </h2>
              <p className="text-sm sm:text-base text-[#14251C]/85 leading-relaxed">
                SIMS College has included workshops, conferences, and seminars as an integral part of its curriculum to update the practical and theoretical knowledge of students and staff with eminent resource persons from across India.
              </p>
              <div className="rounded-2xl bg-[#0F3D24] text-[#FAF8F3] p-6 space-y-3">
                <h3 className="font-serif text-2xl font-semibold text-[#E8D49E]">
                  Active Research Domains
                </h3>
                <p className="text-xs text-[#FAF8F3]/80 leading-relaxed">
                  Faculty and students actively publish diversified research across ten core rehabilitation domains:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-[#FAF8F3]/90">
                  {RESEARCH_DOMAINS.map((d) => (
                    <li key={d} className="py-1 border-b border-[#C9A452]/20">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#0F3D24]/12 overflow-hidden">
                <div className="px-6 py-4 bg-[#0F3D24] text-[#FAF8F3] flex items-center justify-between">
                  <span className="font-serif text-2xl font-semibold">
                    Recent CPD Workshops & CMEs
                  </span>
                  <span className="text-xs text-[#E8D49E] tabular-nums">
                    {CPD_WORKSHOPS.length} Recorded Sessions
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#0F3D24]/12 text-xs font-semibold text-[#43564B] bg-[#F6F3EC]">
                        <th className="py-3.5 px-4 w-14">Sl.</th>
                        <th className="py-3.5 px-4">Name of the Workshop / CME</th>
                        <th className="py-3.5 px-4">Resource Person</th>
                        <th className="py-3.5 px-4 whitespace-nowrap">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0F3D24]/10 text-sm">
                      {CPD_WORKSHOPS.map((w) => (
                        <tr key={w.sl} className="hover:bg-[#FAF8F3]">
                          <td className="py-3.5 px-4 text-xs text-[#43564B] tabular-nums">
                            {String(w.sl).padStart(2, '0')}
                          </td>
                          <td className="py-3.5 px-4 font-medium text-[#14251C]">{w.name}</td>
                          <td className="py-3.5 px-4 text-[#43564B]">{w.resourcePerson}</td>
                          <td className="py-3.5 px-4 text-xs font-semibold text-[#0F3D24] whitespace-nowrap tabular-nums">
                            {w.date}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   8. PLACEMENTS & CAREER ASSISTANCE PAGE (placements.php)
   ============================================================================ */
export const PlacementsPage: React.FC<SharedPageProps> = ({ onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [skills, setSkills] = useState('');
  const [resumeName, setResumeName] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (fullName.trim().length < 2) return setError('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      return setError('Please enter a valid email address.');
    if (!/^[+\d\s-]{8,16}$/.test(phone.trim()))
      return setError('Please enter a valid phone number.');
    if (!qualification.trim()) return setError('Please enter your highest qualification.');
    setSubmitted(true);
  };

  return (
    <div>
      <PageSubHeader
        pageId="placements"
        kicker="SIMS Career Development Centre"
        title="Placements & Career Assistance"
        subtitle="Over the past 5 years, ~150 graduates have been placed across India’s premier hospitals and ~100 graduates admitted to Masters programs worldwide."
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Placement Overview */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F3D24]">
                  Career Development Centre Outcomes
                </h2>
                <p className="text-base text-[#14251C]/85 leading-relaxed">
                  SIMS College of Physiotherapy operates a dedicated Career Development Centre that encourages students to think beyond the classroom through personalized career guidance, practical clinical training, and global licensure orientation.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#0F3D24] text-[#FAF8F3]">
                  <div className="font-serif text-4xl font-semibold text-[#E8D49E] tabular-nums">150+</div>
                  <p className="text-xs font-medium mt-1">Graduates Employed (Past 5 Years)</p>
                </div>
                <div className="p-5 rounded-2xl bg-[#0D3520] text-[#FAF8F3]">
                  <div className="font-serif text-4xl font-semibold text-[#E8D49E] tabular-nums">100+</div>
                  <p className="text-xs font-medium mt-1">Global Masters Admissions</p>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#0F3D24]/12 p-6 space-y-4">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0F3D24]">
                    Leading Indian Healthcare Recruiters
                  </h3>
                  <p className="text-sm text-[#43564B] mt-2 leading-relaxed">
                    {PLACEMENT_PARTNERS.join(' · ')}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#0F3D24]/10">
                  <h3 className="font-serif text-xl font-semibold text-[#0F3D24]">
                    Global Placement & Study Destinations
                  </h3>
                  <p className="text-sm text-[#43564B] mt-2 leading-relaxed">
                    {GLOBAL_DESTINATIONS.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Career Assistance Form (from placements.php) */}
            <div className="lg:col-span-6 rounded-2xl bg-white border border-[#0F3D24]/12 p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7A2F]">
                Alumni & Graduate Desk
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0F3D24] mt-1 mb-6">
                Career Assistance Registration
              </h2>

              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#0F3D24] mx-auto" />
                  <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">
                    Profile Submitted
                  </h3>
                  <p className="text-sm text-[#43564B] max-w-md mx-auto">
                    Thank you, {fullName}. Our Career Development Centre will connect with you at {email} for relevant clinical placement opportunities.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setQualification('');
                      setExperience('');
                      setSkills('');
                      setResumeName('');
                    }}
                    className="mt-3 px-5 py-2.5 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold cursor-pointer"
                  >
                    Submit Another Profile
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {error && (
                    <div role="alert" className="px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs font-medium">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ca-name" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="ca-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full name"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="ca-email" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                        Email *
                      </label>
                      <input
                        id="ca-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ca-phone" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="ca-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98495 03803"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="ca-qual" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                        Highest Qualification *
                      </label>
                      <input
                        id="ca-qual"
                        type="text"
                        value={qualification}
                        onChange={(e) => setQualification(e.target.value)}
                        placeholder="e.g., BPT or MPT (Ortho)"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ca-exp" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                        Total Experience (Years)
                      </label>
                      <input
                        id="ca-exp"
                        type="text"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        placeholder="e.g., Fresher or 2 Years"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="ca-skills" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                        Clinical Skills
                      </label>
                      <input
                        id="ca-skills"
                        type="text"
                        value={skills}
                        onChange={(e) => setSkills(e.target.value)}
                        placeholder="Manual therapy, Neuro, ICU..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ca-resume" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                      Upload Resume (PDF / DOCX)
                    </label>
                    <label
                      htmlFor="ca-resume"
                      className="flex items-center justify-between px-4 py-3 rounded-lg bg-[#FAF8F3] border border-dashed border-[#0F3D24]/30 text-xs text-[#43564B] cursor-pointer hover:border-[#0F3D24]"
                    >
                      <span className="truncate">
                        {resumeName || 'Choose resume file...'}
                      </span>
                      <Upload className="w-4 h-4 text-[#0F3D24] shrink-0" />
                    </label>
                    <input
                      id="ca-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setResumeName(e.target.files?.[0]?.name || '')}
                      className="sr-only"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-sm font-semibold hover:bg-[#0D3520] transition-colors cursor-pointer"
                  >
                    Submit Career Profile
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   9. NEWS & EVENTS ARCHIVE PAGE (press.php + 83 press_desc.php galleries)
   ============================================================================ */
export const NewsPage: React.FC<SharedPageProps> = ({
  onNavigate,
  onOpenLightbox,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | PressCategory>('All');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState(18);

  const filtered = useMemo(() => {
    return SYNCED_PRESS_EVENTS.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (yearFilter !== 'All') {
        if (yearFilter === '2023 & Earlier') {
          if (['2026', '2025', '2024'].includes(item.year)) return false;
        } else if (item.year !== yearFilter) {
          return false;
        }
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.dateLabel.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [categoryFilter, yearFilter, searchQuery]);

  const displayed = filtered.slice(0, visibleCount);

  const openEventGallery = (item: SyncedPressEvent) => {
    const imgs = item.gallery.map((src) => ({
      src,
      caption: `${item.title} · ${item.dateLabel}`,
    }));
    onOpenLightbox(imgs, 0);
  };

  return (
    <div>
      <PageSubHeader
        pageId="news"
        kicker="Complete Campus Archive · 2020–2026"
        title="News, Events & Celebrations"
        subtitle={`Synced archive of all ${SYNCED_PRESS_EVENTS.length} campus events, workshops, convocation ceremonies, awareness rallies, and MoU signings with multi-photo galleries.`}
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Search & Filters */}
          <div className="rounded-2xl bg-white border border-[#0F3D24]/12 p-5 sm:p-6 space-y-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#43564B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisibleCount(18);
                  }}
                  placeholder="Search 83 events (e.g., Graduation, World Heart Day, Workshop, MoU...)"
                  aria-label="Search campus events"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', '2026', '2025', '2024', '2023 & Earlier'].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      setYearFilter(yr);
                      setVisibleCount(18);
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      yearFilter === yr
                        ? 'bg-[#0F3D24] text-[#FAF8F3]'
                        : 'bg-[#F1EDE3] text-[#14251C]/80 hover:bg-[#E5DFCF]'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#0F3D24]/10">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    'All',
                    'Workshops & CMEs',
                    'Community & Health Drives',
                    'Academic & MoUs',
                    'Campus & Celebrations',
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategoryFilter(cat);
                      setVisibleCount(18);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      categoryFilter === cat
                        ? 'bg-[#C9A452] text-[#0F3D24]'
                        : 'bg-[#FAF8F3] text-[#43564B] border border-[#0F3D24]/12 hover:border-[#0F3D24]/30'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <span className="text-xs font-medium text-[#43564B] tabular-nums">
                Showing {displayed.length} of {filtered.length} events
              </span>
            </div>
          </div>

          {displayed.length === 0 ? (
            <div className="py-16 text-center rounded-2xl bg-white border border-[#0F3D24]/12">
              <p className="font-serif text-2xl text-[#0F3D24]">No matching events found</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('All');
                  setYearFilter('All');
                }}
                className="mt-4 px-5 py-2.5 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayed.map((item) => (
                <TiltCard
                  key={item.id}
                  className="h-full rounded-2xl bg-white border border-[#0F3D24]/12 overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => openEventGallery(item)}
                    className="group relative aspect-[16/10] w-full overflow-hidden bg-[#0D3520] cursor-pointer text-left"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                    <span className="absolute bottom-3 left-3 text-[11px] font-semibold text-[#E8D49E] tabular-nums">
                      {item.gallery.length} {item.gallery.length === 1 ? 'Photo' : 'Photos'}
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#43564B] mb-1.5">
                        <span className="font-semibold text-[#9A7A2F]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{item.dateLabel}</span>
                      </div>
                      <h2 className="font-serif text-xl font-semibold text-[#0F3D24] leading-snug">
                        {item.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => openEventGallery(item)}
                      className="self-start text-xs font-semibold text-[#0F3D24] hover:text-[#9A7A2F] transition-colors cursor-pointer"
                    >
                      Open Event Gallery →
                    </button>
                  </div>
                </TiltCard>
              ))}
            </div>
          )}

          {visibleCount < filtered.length && (
            <div className="text-center pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 18)}
                className="px-7 py-3 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-sm font-semibold hover:bg-[#0D3520] transition-colors cursor-pointer"
              >
                Load More Events ({filtered.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   10. COMMUNITY OUTREACH PAGE (patents.php — 21 NSS & Rural Programs)
   ============================================================================ */
export const OutreachPage: React.FC<SharedPageProps> = ({
  onNavigate,
  onOpenLightbox,
}) => {
  const openProgramGallery = (prog: SyncedOutreachProgram) => {
    onOpenLightbox(
      prog.gallery.map((src) => ({
        src,
        caption: `${prog.title} — SIMS Community Outreach & NSS`,
      })),
      0
    );
  };

  return (
    <div>
      <PageSubHeader
        pageId="outreach"
        kicker="2,500+ Rural & Underprivileged Beneficiaries"
        title="Community Outreach & NSS"
        subtitle="Offering health support, rehabilitation screenings, free medicines, menstrual hygiene education, and Poshan Mahan nutrition awareness to rural and underserved communities."
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-2xl bg-[#0F3D24] text-[#FAF8F3] p-8 sm:p-10 border border-[#C9A452]/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D49E]">
                  Outreach Purpose & Impact
                </p>
                <p className="text-base text-[#FAF8F3]/90 leading-relaxed">
                  The purpose of SIMS’s community outreach initiative is to offer health support and medical resources to people in rural areas and underprivileged communities. We organize rehabilitation screenings to assess and prescribe physiotherapy treatment, conduct medical camps with free medicines, and lead awareness programs on menstrual hygiene for adolescent girls and Poshan Mahan nutrition for school children in slums.
                </p>
              </div>
              <div className="lg:col-span-4 text-left lg:text-right">
                <div className="font-serif text-5xl font-semibold text-[#E8D49E] tabular-nums">
                  2,500+
                </div>
                <p className="text-xs text-[#FAF8F3]/80 mt-1">
                  Approximate Beneficiaries Across {SYNCED_OUTREACH_PROGRAMS.length} Outreach Initiatives
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SYNCED_OUTREACH_PROGRAMS.map((prog, idx) => (
              <Reveal key={prog.id} delay={(idx % 3) * 50}>
                <TiltCard className="h-full rounded-2xl bg-white border border-[#0F3D24]/12 overflow-hidden flex flex-col">
                  <button
                    type="button"
                    onClick={() => openProgramGallery(prog)}
                    className="group relative aspect-[16/10] w-full overflow-hidden bg-[#0D3520] cursor-pointer text-left"
                  >
                    <SafeImage
                      src={prog.image}
                      alt={prog.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF8F3]/90 text-[#0F3D24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                    <span className="absolute bottom-3 left-3 text-[11px] font-semibold text-[#E8D49E] tabular-nums">
                      {String(idx + 1).padStart(2, '0')} · {prog.gallery.length}{' '}
                      {prog.gallery.length === 1 ? 'Photo' : 'Photos'}
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <h2 className="font-serif text-xl font-semibold text-[#0F3D24] leading-snug">
                      {prog.title}
                    </h2>
                    <button
                      type="button"
                      onClick={() => openProgramGallery(prog)}
                      className="self-start text-xs font-semibold text-[#0F3D24] hover:text-[#9A7A2F] transition-colors cursor-pointer"
                    >
                      View Program Photos →
                    </button>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   11. ALUMNI PAGE (alumni.php)
   ============================================================================ */
export const AlumniPage: React.FC<SharedPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [batch, setBatch] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [country, setCountry] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <PageSubHeader
        pageId="alumni"
        kicker="SIMS Physiotherapy Alumni Network · Est. 1996"
        title="Alumni & Global Community"
        subtitle="Graduates from over 20 Indian states serving across India’s leading hospital networks and 10+ international healthcare destinations."
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl bg-white border border-[#0F3D24]/12 p-7 flex flex-col justify-between">
                <p className="font-serif text-lg italic text-[#14251C] leading-relaxed">
                  “{t.quote}”
                </p>
                <div className="mt-6 pt-4 border-t border-[#0F3D24]/10">
                  <p className="font-semibold text-sm text-[#0F3D24]">{t.name}</p>
                  <p className="text-xs text-[#43564B] mt-0.5">{t.batch}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7A2F]">
                <Globe className="w-4 h-4" />
                Global Alumni Footprint
              </div>
              <h2 className="font-serif text-3xl font-semibold text-[#0F3D24]">
                Practicing & Pursuing Masters Worldwide
              </h2>
              <p className="text-sm sm:text-base text-[#14251C]/85 leading-relaxed">
                Approximately 100 SIMS Physiotherapy graduates have been admitted to Masters programs globally and serve as practicing physiotherapists across:
              </p>
              <div className="flex flex-wrap gap-2">
                {GLOBAL_DESTINATIONS.map((c) => (
                  <span
                    key={c}
                    className="px-3.5 py-2 rounded-lg bg-white border border-[#0F3D24]/12 text-xs font-semibold text-[#0F3D24]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-white border border-[#0F3D24]/12 p-7 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#0F3D24] mb-4">
                Alumni Connect & Directory Registration
              </h3>
              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#0F3D24] mx-auto" />
                  <p className="font-serif text-2xl font-semibold text-[#0F3D24]">
                    Welcome Back, {name}
                  </p>
                  <p className="text-sm text-[#43564B]">
                    Your alumni profile has been recorded for upcoming Convocation & SIMS Alumni Meet invitations.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setBatch('');
                      setEmail('');
                      setRole('');
                      setCountry('');
                    }}
                    className="px-5 py-2 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold cursor-pointer"
                  >
                    Register Another Alumnus
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={batch}
                      onChange={(e) => setBatch(e.target.value)}
                      placeholder="Batch / Degree (e.g. BPT 2016)"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Current City / Country"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Current Organization & Designation"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-sm font-semibold hover:bg-[#0D3520] cursor-pointer"
                  >
                    Connect With SIMS Alumni Cell
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
   12. CONTACT & LOCATION PAGE (contactus.php + location.php)
   ============================================================================ */
export const ContactPage: React.FC<SharedPageProps> = ({ onNavigate }) => {
  const [cFirst, setCFirst] = useState('');
  const [cLast, setCLast] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cPhone, setCPhone] = useState('');
  const [cMsg, setCMsg] = useState('');
  const [cError, setCError] = useState('');
  const [cSent, setCSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCError('');
    if (!cFirst.trim() || !cLast.trim()) return setCError('Please provide your first and last name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cEmail.trim())) return setCError('Please enter a valid email address.');
    if (!/^[+\d\s-]{8,16}$/.test(cPhone.trim())) return setCError('Please enter a valid phone number.');
    if (cMsg.trim().length < 8) return setCError('Please write a brief message.');
    setCSent(true);
  };

  return (
    <div>
      <PageSubHeader
        pageId="contact"
        kicker="Mangaldas Nagar · Guntur, Andhra Pradesh"
        title="Contact Us & Campus Location"
        subtitle="Visit our campus on the Guntur–Vijayawada Highway or write to our Admissions Office and Clinical OPD Desk."
        onNavigate={onNavigate}
      />

      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-start gap-3.5 p-5 rounded-xl bg-white border border-[#0F3D24]/12">
                <MapPin className="w-5 h-5 text-[#0F3D24] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#9A7A2F]">Campus Address</p>
                  <p className="text-sm text-[#14251C] mt-1 leading-relaxed">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-5 rounded-xl bg-white border border-[#0F3D24]/12">
                <Phone className="w-5 h-5 text-[#0F3D24] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#9A7A2F]">Telephone & Fax</p>
                  <p className="text-sm text-[#14251C] mt-1 tabular-nums">
                    Phone: {CONTACT_INFO.phones.join(' · ')}
                  </p>
                  <p className="text-xs text-[#43564B] mt-1 tabular-nums">
                    Fax: {CONTACT_INFO.fax}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-5 rounded-xl bg-white border border-[#0F3D24]/12">
                <Mail className="w-5 h-5 text-[#0F3D24] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-[#9A7A2F]">Official Email</p>
                  <p className="text-sm text-[#14251C] mt-1">
                    {CONTACT_INFO.emails.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#0F3D24]/12 p-7 sm:p-9">
              <h2 className="font-serif text-3xl font-semibold text-[#0F3D24] mb-6">
                Send Us A Message
              </h2>
              {cSent ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#0F3D24] mx-auto" />
                  <h3 className="font-serif text-2xl font-semibold text-[#0F3D24]">
                    Message Sent Successfully
                  </h3>
                  <p className="text-sm text-[#43564B]">
                    Thank you, {cFirst} {cLast}. Our campus desk will reply to {cEmail} shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCSent(false);
                      setCFirst('');
                      setCLast('');
                      setCEmail('');
                      setCPhone('');
                      setCMsg('');
                    }}
                    className="px-5 py-2.5 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-xs font-semibold cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4" noValidate>
                  {cError && (
                    <div role="alert" className="px-4 py-2.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs font-medium">
                      {cError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={cFirst}
                      onChange={(e) => setCFirst(e.target.value)}
                      placeholder="First Name *"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={cLast}
                      onChange={(e) => setCLast(e.target.value)}
                      placeholder="Last Name *"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      value={cEmail}
                      onChange={(e) => setCEmail(e.target.value)}
                      placeholder="Email *"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={cPhone}
                      onChange={(e) => setCPhone(e.target.value)}
                      placeholder="Phone Number *"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={4}
                    value={cMsg}
                    onChange={(e) => setCMsg(e.target.value)}
                    placeholder="Message *"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF8F3] border border-[#0F3D24]/20 text-sm focus:border-[#0F3D24] focus:outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-lg bg-[#0F3D24] text-[#FAF8F3] text-sm font-semibold hover:bg-[#0D3520] cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Embedded Google Map from contactus.php */}
          <div className="rounded-2xl overflow-hidden border border-[#0F3D24]/15 bg-white shadow-sm">
            <iframe
              title="SIMS College of Physiotherapy Campus Map"
              src={CONTACT_INFO.mapEmbedUrl}
              className="w-full h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
