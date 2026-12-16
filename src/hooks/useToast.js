import { useCallback, useEffect, useRef, useState } from 'react';

export function useToast(duration = 2800) {
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const show = useCallback(
    (message) => {
      clearTimeout(timer.current);
      setToast({ message, id: Date.now() });
      timer.current = setTimeout(() => setToast(null), duration);
    },
    [duration]
  );

  useEffect(() => () => clearTimeout(timer.current), []);
  return { toast, show };
}
