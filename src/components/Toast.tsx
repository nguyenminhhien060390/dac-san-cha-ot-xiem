import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  copiedPreview?: string | null;
  onClose: () => void;
}

export function Toast({ message, copiedPreview, onClose }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 left-4 right-4 sm:left-auto sm:right-6 sm:top-auto sm:bottom-6 z-50 max-w-md ml-auto"
    >
      <div className="bg-stone-900 text-stone-50 rounded-xl shadow-lg border border-stone-800 px-4 py-3.5 flex items-start gap-3">
        <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-snug text-white">{message}</p>
          {copiedPreview && (
            <p className="text-xs text-stone-300 mt-1 line-clamp-2">
              “{copiedPreview}”
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thông báo"
          className="text-stone-400 hover:text-white p-1 -mr-1 rounded-md transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
