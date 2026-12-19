import React, { useState } from 'react';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../../lib/adminAuth.tsx';
import { SafeImage } from '../MotionPrimitives.tsx';

export const AdminLogin: React.FC<{
  onSuccess: () => void;
  onBackToSite: () => void;
}> = ({ onSuccess, onBackToSite }) => {
  const {
    authStatus,
    error,
    clearError,
    loginWithGoogle,
    loginWithPassword,
    claimInitialAdmin,
  } = useAdminAuth();

  const needsSetup =
    authStatus && !authStatus.hasPasswordAdmin && !authStatus.passcodeConfigured;

  const [mode, setMode] = useState<'login' | 'setup' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleGoogle = async () => {
    setSubmitting(true);
    setNotice(null);
    const ok = await loginWithGoogle();
    setSubmitting(false);
    if (ok) onSuccess();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    setNotice(null);
    setSubmitting(true);

    if (mode === 'forgot') {
      try {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });
        const data = await res.json();
        setNotice(data.message || 'Reset request recorded.');
      } catch {
        setNotice('Unable to send reset request right now.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const ok =
      mode === 'setup'
        ? await claimInitialAdmin(email, displayName, password)
        : await loginWithPassword(email, password);
    setSubmitting(false);
    if (ok) onSuccess();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden border border-[#DFD4BC] shadow-2xl bg-[#FCF9F2]">
        {/* Left brand panel */}
        <div className="lg:col-span-5 emerald-panel-mesh text-[#FCF9F2] p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F0DC9E] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Live Website
            </button>
            <div className="mt-8 w-14 h-14 rounded-xl bg-white p-1.5 border border-[#D2AC58]/60">
              <SafeImage
                src="/assets/sims/branding/sims-crest.webp"
                alt="SIMS Crest"
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="mt-6 font-serif text-3xl font-semibold leading-tight text-[#FCF9F2]">
              SIMS Headless CMS & Admin
            </h1>
            <p className="mt-3 text-sm text-[#FAF8F3]/80 leading-relaxed">
              Manage every page, section, laboratory showcase, gallery photo, navigation menu, and live announcement with instant publishing.
            </p>
          </div>
          <div className="mt-8 pt-6 border-t border-[#F0DC9E]/20 space-y-2 text-xs text-[#F4E1AC]/85">
            <p className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#F0DC9E]" />
              Role-based access (Super Admin & Editor)
            </p>
            <p className="flex items-center gap-2">
              <Lock className="w-4 h-4 shrink-0 text-[#F0DC9E]" />
              Verified server-side sessions & revision history
            </p>
          </div>
        </div>

        {/* Right sign-in panel */}
        <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center">
          <h2 className="font-serif text-2xl font-semibold text-[#0F3D24]">
            {mode === 'setup'
              ? 'Claim Super Admin Password'
              : mode === 'forgot'
                ? 'Reset Admin Password'
                : 'Sign In to Admin Panel'}
          </h2>
          <p className="mt-1 text-sm text-[#52645A]">
            {mode === 'setup'
              ? 'Create the initial password-protected Super Admin login.'
              : mode === 'forgot'
                ? 'Enter your admin email to log a password reset request.'
                : 'Sign in with Google or your CMS email and password.'}
          </p>

          {error && (
            <div className="mt-4 p-3 rounded-lg border border-[#C95C4C]/40 bg-[#FDF1EE] text-xs font-medium text-[#7A231B]">
              {error}
            </div>
          )}
          {notice && (
            <div className="mt-4 p-3 rounded-lg border border-[#0F3D24]/25 bg-[#EEF4F0] text-xs font-medium text-[#0F3D24]">
              {notice}
            </div>
          )}

          {mode !== 'forgot' && (
            <>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleGoogle()}
                className="mt-6 w-full py-2.5 px-4 rounded-lg border border-[#D8CBB0] bg-white hover:bg-[#F5EFE2] text-sm font-semibold text-[#14251C] flex items-center justify-center gap-2.5 transition cursor-pointer"
              >
                <span className="w-4 h-4 rounded-full bg-[#0F3D24] text-[#F0DC9E] text-[10px] font-bold flex items-center justify-center">
                  G
                </span>
                Continue with Google
              </button>
              <div className="my-5 flex items-center gap-3 text-[11px] text-[#6A7970]">
                <span className="flex-1 h-px bg-[#E5DAC3]" />
                <span>or use email & password</span>
                <span className="flex-1 h-px bg-[#E5DAC3]" />
              </div>
            </>
          )}

          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
            {mode === 'setup' && (
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Dr. Administrator"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D8CBB0] bg-white focus:outline-none focus:border-[#0F3D24]"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-[#31443A] mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@simscollege.ac.in"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D8CBB0] bg-white focus:outline-none focus:border-[#0F3D24]"
              />
            </div>
            {mode !== 'forgot' && (
              <div>
                <label className="block text-xs font-semibold text-[#31443A] mb-1">
                  {mode === 'setup' ? 'Create Password (8+ characters)' : 'Password'}
                </label>
                <input
                  type="password"
                  required
                  minLength={mode === 'setup' ? 8 : 1}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#D8CBB0] bg-white focus:outline-none focus:border-[#0F3D24]"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 px-4 rounded-lg text-sm font-bold gold-foil-btn transition cursor-pointer flex items-center justify-center gap-2"
            >
              <KeyRound className="w-4 h-4" />
              {submitting
                ? 'Please wait…'
                : mode === 'setup'
                  ? 'Create Super Admin Login'
                  : mode === 'forgot'
                    ? 'Request Password Reset'
                    : 'Sign In'}
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#42554B]">
            {mode === 'login' ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    clearError();
                    setNotice(null);
                    setMode('forgot');
                  }}
                  className="hover:text-[#0F3D24] underline cursor-pointer"
                >
                  Forgot password?
                </button>
                {needsSetup && (
                  <button
                    type="button"
                    onClick={() => {
                      clearError();
                      setNotice(null);
                      setMode('setup');
                    }}
                    className="font-semibold text-[#0F3D24] hover:text-[#8C6A22] cursor-pointer"
                  >
                    First-time password setup →
                  </button>
                )}
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  clearError();
                  setNotice(null);
                  setMode('login');
                }}
                className="font-semibold text-[#0F3D24] hover:underline cursor-pointer"
              >
                ← Back to sign in
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
