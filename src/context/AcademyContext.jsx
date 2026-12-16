import { createContext, useCallback, useContext, useMemo } from 'react';
import { useProgress } from '../hooks/useProgress.js';
import { useSpeech } from '../hooks/useSpeech.js';
import { useToast } from '../hooks/useToast.js';

const AcademyContext = createContext(null);

export function AcademyProvider({ children }) {
  const { progress, reward, setLessonComplete, updateSettings, resetProgress } = useProgress();
  const { toast, show: notify } = useToast();
  const speak = useSpeech(progress.settings.accent, notify);

  /** Award XP once per key and tell the learner what they earned. */
  const awardXP = useCallback(
    (key, amount, label) => {
      const gained = reward(key, amount);
      notify(gained > 0 ? `+${gained} XP • ${label}` : `${label} (XP already earned)`);
      return gained;
    },
    [reward, notify]
  );

  const value = useMemo(
    () => ({ progress, awardXP, setLessonComplete, updateSettings, resetProgress, notify, speak, toast }),
    [progress, awardXP, setLessonComplete, updateSettings, resetProgress, notify, speak, toast]
  );
  return <AcademyContext.Provider value={value}>{children}</AcademyContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error('useAcademy must be used inside <AcademyProvider>');
  return ctx;
}
