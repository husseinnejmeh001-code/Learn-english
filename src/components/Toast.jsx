import { Zap } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext.jsx';

export default function Toast() {
  const { toast } = useAcademy();
  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed bottom-5 right-5 z-50">
      {toast && (
        <div
          key={toast.id}
          className="toast-in flex items-center gap-2.5 rounded-xl border border-emerald-500/50 bg-slate-900 px-4 py-3 text-xs font-bold text-white shadow-2xl sm:text-sm"
        >
          <Zap className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
