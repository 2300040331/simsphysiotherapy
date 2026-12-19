import React, { useEffect, useState } from 'react';
import { CheckCircle2, Phone, Mail, X } from 'lucide-react';
import { CONTACT_INFO, SIMS_CREST_LOGO } from '../data/simsData';
import { SafeImage } from './MotionPrimitives';

interface AdmissionsModalProps {
  isOpen: boolean;
  defaultProgram?: string;
  onClose: () => void;
}

export const AdmissionsModal: React.FC<AdmissionsModalProps> = ({
  isOpen,
  defaultProgram = 'BPT — Bachelor of Physiotherapy (5 Years)',
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [program, setProgram] = useState(defaultProgram);
  const [qualification, setQualification] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setProgram(defaultProgram);
  }, [defaultProgram]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/^[+\d\s-]{8,16}$/.test(phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }

    void fetch('/api/public/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        program,
        message: [qualification ? `Qualification: ${qualification}` : '', message.trim()]
          .filter(Boolean)
          .join(' — '),
      }),
    }).catch(() => undefined);
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    setFullName('');
    setEmail('');
    setPhone('');
    setQualification('');
    setMessage('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Admissions Enquiry"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#061C10]/78 backdrop-blur-sm p-4"
      onClick={resetAndClose}
    >
      <div
        className="sims-dialog-enter relative w-full max-w-xl rounded-2xl bg-[#FCF9F2] border border-[#D8C7A0] shadow-[0_28px_72px_-16px_rgba(6,28,16,0.55)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="admissions-forest-espresso px-6 py-5 flex items-center justify-between border-b border-[#E6C87E]/35">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-lg bg-[#FCF9F2] border border-[#E6C87E]/50 p-0.5 flex items-center justify-center shrink-0">
              <SafeImage src={SIMS_CREST_LOGO} alt="SIMS Crest" className="w-full h-full object-contain" />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F0DC9E]">
                Dr. NTRUHS Affiliated · Est. 1996
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#FAF8F3] leading-tight">
                Admissions Enquiry
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close admissions enquiry modal"
            className="w-10 h-10 rounded-full border border-[#E6C87E]/45 text-[#FAF8F3] flex items-center justify-center hover:bg-[#D2AC58] hover:text-[#082415] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 max-h-[82vh] overflow-y-auto">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#0F3D24]/10 border border-[#D2AC58]/40 text-[#0F3D24] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-[#0F3D24]">
                Enquiry Received
              </h3>
              <p className="text-sm text-[#36453C] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-semibold text-[#0F3D24]">{fullName}</span>. Our admissions counselor at SIMS College of Physiotherapy will reach out regarding <span className="font-semibold text-[#0F3D24]">{program}</span> shortly.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-4 text-xs text-[#36453C]">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#967227]" />
                  {CONTACT_INFO.phones[0]}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#967227]" />
                  {CONTACT_INFO.emails[0]}
                </span>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="gold-foil-btn mt-4 px-7 py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="px-4 py-2.5 rounded-lg bg-[#FAF6EC] border border-[#D2AC58] text-[#2B180F] text-xs font-medium"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="adm-name" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="adm-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter applicant name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8C7A0] text-sm text-[#14251C] placeholder:text-[#36453C]/50 focus:border-[#0F3D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="adm-phone" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="adm-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 95814 64444"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8C7A0] text-sm text-[#14251C] placeholder:text-[#36453C]/50 focus:border-[#0F3D24] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="adm-email" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="applicant@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8C7A0] text-sm text-[#14251C] placeholder:text-[#36453C]/50 focus:border-[#0F3D24] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="adm-qual" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                    Qualifying Marks / Degree
                  </label>
                  <input
                    id="adm-qual"
                    type="text"
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    placeholder="e.g., 10+2 BiPC 78% or BPT 68%"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8C7A0] text-sm text-[#14251C] placeholder:text-[#36453C]/50 focus:border-[#0F3D24] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="adm-prog" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                  Program Interested In *
                </label>
                <select
                  id="adm-prog"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8C7A0] text-sm text-[#14251C] focus:border-[#0F3D24] focus:outline-none"
                >
                  <option value="BPT — Bachelor of Physiotherapy (5 Years)">
                    BPT — Bachelor of Physiotherapy (5 Years)
                  </option>
                  <option value="MPT — Master of Physiotherapy (2 Years)">
                    MPT — Master of Physiotherapy (2 Years)
                  </option>
                  <option value="MPT in Orthopaedics (2 Years)">
                    MPT in Orthopaedics (2 Years)
                  </option>
                  <option value="MPT in Neurology (2 Years)">
                    MPT in Neurology (2 Years)
                  </option>
                  <option value="MPT in Cardiovascular & Pulmonary Sciences (2 Years)">
                    MPT in Cardiovascular & Pulmonary Sciences (2 Years)
                  </option>
                  <option value="MPT in Sports Medicine (2 Years)">
                    MPT in Sports Medicine (2 Years)
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="adm-msg" className="block text-xs font-semibold text-[#14251C] mb-1.5">
                  Questions / Hostel / Scholarship Enquiry
                </label>
                <textarea
                  id="adm-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your preferred intake year, hostel query, or counseling details..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D8C7A0] text-sm text-[#14251C] placeholder:text-[#36453C]/50 focus:border-[#0F3D24] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#36453C]">
                  Direct Desk: <a href="tel:+919581464444" className="font-semibold text-[#0F3D24] hover:text-[#967227] transition-colors tabular-nums">{CONTACT_INFO.phones[0]}</a>
                </p>
                <button
                  type="submit"
                  className="gold-foil-btn px-6 py-3 rounded-lg text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
