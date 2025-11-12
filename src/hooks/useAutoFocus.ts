import { useRef, useEffect } from 'react';

export const useAutoFocus = () => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.focus();
    }
  }, []);

  return { ref };
};
