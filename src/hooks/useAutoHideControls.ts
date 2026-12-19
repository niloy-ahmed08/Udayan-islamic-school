import { useCallback, useEffect, useRef, useState } from 'react';

interface UseAutoHideOptions {
  active: boolean;
  delayMs?: number;
  resetDeps?: unknown[];
}

/**
 * Manages media overlay visibility: automatically hides controls after `delayMs`
 * while playback is active, and lets users toggle or reveal them on tap/click.
 */
export function useAutoHideControls({
  active,
  delayMs = 2000,
  resetDeps = [],
}: UseAutoHideOptions) {
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    clearTimer();
    if (active && visible) {
      timerRef.current = window.setTimeout(() => {
        setVisible(false);
      }, delayMs);
    }
    return clearTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, visible, delayMs, clearTimer, ...resetDeps]);

  const show = useCallback(() => setVisible(true), []);
  const toggle = useCallback(() => setVisible((prev) => !prev), []);

  return { visible, setVisible, show, toggle };
}
