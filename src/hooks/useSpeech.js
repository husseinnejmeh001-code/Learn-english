import { useCallback, useEffect } from 'react';

export const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

/** Browser text-to-speech in the learner's chosen English accent. */
export function useSpeech(accent, onUnsupported) {
  useEffect(() => () => speechSupported && window.speechSynthesis.cancel(), []);

  return useCallback(
    (text, rate = 1) => {
      if (!speechSupported) {
        onUnsupported?.('Voice playback is not supported in this browser.');
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = accent;
      utterance.rate = rate;
      const voice = window.speechSynthesis.getVoices().find((v) => v.lang === accent);
      if (voice) utterance.voice = voice;
      window.speechSynthesis.speak(utterance);
    },
    [accent, onUnsupported]
  );
}
