import React, { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, X, Image as ImageIcon } from 'lucide-react';
import { SafeImage } from '../MotionPrimitives.tsx';

interface ToastItem {
  id: number;
  message: string;
  tone: 'success' | 'error' | 'info';
}

const ToastContext = createContext<{
  showToast: (message: string, tone?: 'success' | 'error' | 'info') => void;
}>({ showToast: () => undefined });

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, tone: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[120] flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={`pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-lg border shadow-lg text-sm font-medium ${
              t.tone === 'error'
                ? 'bg-[#2E1311] border-[#E07A5F]/40 text-[#FCEAE6]'
                : t.tone === 'info'
                  ? 'bg-[#102F20] border-[#D2AC58]/40 text-[#FAF8F3]'
                  : 'bg-[#082415] border-[#D2AC58]/60 text-[#F4E1AC]'
            }`}
          >
            {t.tone === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 text-[#F2A696]" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-[#F0DC9E]" />
            )}
            <span className="flex-1">{t.message}</span>
            <button
              type="button"
              onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
              className="opacity-70 hover:opacity-100 cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export function useToast() {
  return useContext(ToastContext);
}

export const ConfirmModal: React.FC<{
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  destructive?: boolean;
  busy?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}> = ({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  destructive = true,
  busy = false,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/55 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-xl border border-[#E2D5B7] bg-[#FCF9F2] p-6 shadow-2xl text-[#14251C]">
        <h3 className="font-serif text-xl font-semibold text-[#0F3D24]">{title}</h3>
        <p className="mt-2 text-sm text-[#42554B] leading-relaxed">{description}</p>
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium rounded-lg border border-[#D8CBB0] text-[#31443A] hover:bg-[#EFE8D8] transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition cursor-pointer ${
              destructive
                ? 'bg-[#8F2D24] text-white hover:bg-[#74221B]'
                : 'bg-[#0F3D24] text-[#FCF9F2] hover:bg-[#134A2C]'
            }`}
          >
            {busy ? 'Working…' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};

export const ImageInputField: React.FC<{
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  onOpenPicker: () => void;
}> = ({ label, value, onChange, onOpenPicker }) => {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-[#31443A]">{label}</label>
      <div className="flex items-center gap-3 p-2.5 rounded-lg border border-[#DFD4BC] bg-white">
        <div className="w-16 h-12 rounded-md overflow-hidden border border-[#E9DEC7] bg-[#EFE8D8] flex items-center justify-center shrink-0">
          {value ? (
            <SafeImage src={value} alt={label} className="w-full h-full object-cover" />
          ) : (
            <ImageIcon className="w-5 h-5 text-[#7B8B82]" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/assets/sims/... or https://..."
            className="w-full text-xs px-2.5 py-1.5 rounded border border-[#E5DAC3] bg-[#FAF8F3] text-[#14251C] focus:outline-none focus:border-[#0F3D24]"
          />
        </div>
        <button
          type="button"
          onClick={onOpenPicker}
          className="px-3 py-1.5 text-xs font-semibold rounded-md bg-[#0F3D24] text-[#FCF9F2] hover:bg-[#134A2C] transition cursor-pointer whitespace-nowrap shrink-0"
        >
          Choose Image
        </button>
      </div>
    </div>
  );
};
