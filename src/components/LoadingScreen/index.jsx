import { useEffect } from 'react';

/**
 * LoadingScreen — INSTANT version.
 * Calls onComplete on the very next frame so React has time to paint
 * the Background canvas first, eliminating any black-flash.
 */
export default function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      if (onComplete) onComplete();
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return null; // render nothing — no splash, no delay
}
