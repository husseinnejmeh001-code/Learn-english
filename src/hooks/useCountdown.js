import { useEffect, useRef, useState } from 'react';

/** Countdown timer that calls `onExpire` once when it reaches zero. */
export function useCountdown(initialSeconds, onExpire) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [running, setRunning] = useState(false);
  const remaining = useRef(initialSeconds);
  const expireRef = useRef(onExpire);

  useEffect(() => {
    expireRef.current = onExpire;
  });

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      remaining.current = Math.max(0, remaining.current - 1);
      setSecondsLeft(remaining.current);
      if (remaining.current === 0) {
        clearInterval(id);
        setRunning(false);
        expireRef.current?.();
      }
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  return {
    secondsLeft,
    running,
    start: () => remaining.current > 0 && setRunning(true),
    stop: () => setRunning(false),
    reset: () => {
      remaining.current = initialSeconds;
      setRunning(false);
      setSecondsLeft(initialSeconds);
    },
  };
}
