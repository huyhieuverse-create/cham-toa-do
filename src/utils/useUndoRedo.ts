import { useCallback, useEffect, useRef, useState } from 'react';

export interface UndoRedoOptions {
  /** True for discrete actions (format, delete, dropdown, reorder, paste). False/omitted debounces typing bursts. */
  immediate?: boolean;
}

/**
 * Reusable snapshot-based Undo / Redo stack.
 * Debounces typing bursts (~400ms) so Ctrl+Z reverts a phrase/word burst instead of 1 character,
 * while discrete actions push immediately.
 */
export function useUndoRedo<T>(maxSteps = 80, debounceMs = 400) {
  const pastRef = useRef<string[]>([]);
  const futureRef = useRef<string[]>([]);
  const pendingBaseRef = useRef<string | null>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const [, bump] = useState(0);
  const rerender = useCallback(() => bump((n) => n + 1), []);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
  }, []);

  useEffect(() => () => clearTimer(), [clearTimer]);

  const commitPast = useCallback((serialized: string) => {
    const past = pastRef.current;
    if (past.length > 0 && past[past.length - 1] === serialized) return;
    past.push(serialized);
    if (past.length > maxSteps) past.shift();
  }, [maxSteps]);

  const flushPending = useCallback(() => {
    clearTimer();
    if (pendingBaseRef.current !== null) {
      commitPast(pendingBaseRef.current);
      pendingBaseRef.current = null;
    }
  }, [clearTimer, commitPast]);

  const push = useCallback((prevSnapshot: T, opts?: UndoRedoOptions) => {
    let serialized: string;
    try {
      serialized = JSON.stringify(prevSnapshot);
    } catch {
      return;
    }
    futureRef.current = [];

    if (opts?.immediate) {
      flushPending();
      commitPast(serialized);
      rerender();
      return;
    }

    if (pendingBaseRef.current === null) {
      pendingBaseRef.current = serialized;
      rerender();
    }
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      flushPending();
      rerender();
    }, debounceMs);
  }, [clearTimer, commitPast, debounceMs, flushPending, rerender]);

  const undo = useCallback((current: T): T | null => {
    let curStr = '';
    try { curStr = JSON.stringify(current); } catch { /* ignore */ }

    clearTimer();
    let targetStr: string | null = null;
    if (pendingBaseRef.current !== null && pendingBaseRef.current !== curStr) {
      targetStr = pendingBaseRef.current;
      pendingBaseRef.current = null;
    } else {
      pendingBaseRef.current = null;
      while (pastRef.current.length > 0) {
        const cand = pastRef.current.pop()!;
        if (cand !== curStr) {
          targetStr = cand;
          break;
        }
      }
    }

    if (targetStr === null) {
      rerender();
      return null;
    }
    if (curStr) {
      futureRef.current.push(curStr);
      if (futureRef.current.length > maxSteps) futureRef.current.shift();
    }
    rerender();
    try { return JSON.parse(targetStr) as T; } catch { return null; }
  }, [clearTimer, maxSteps, rerender]);

  const redo = useCallback((current: T): T | null => {
    clearTimer();
    pendingBaseRef.current = null;
    let curStr = '';
    try { curStr = JSON.stringify(current); } catch { /* ignore */ }

    let targetStr: string | null = null;
    while (futureRef.current.length > 0) {
      const cand = futureRef.current.pop()!;
      if (cand !== curStr) {
        targetStr = cand;
        break;
      }
    }
    if (targetStr === null) {
      rerender();
      return null;
    }
    if (curStr) commitPast(curStr);
    rerender();
    try { return JSON.parse(targetStr) as T; } catch { return null; }
  }, [clearTimer, commitPast, rerender]);

  const reset = useCallback(() => {
    clearTimer();
    pastRef.current = [];
    futureRef.current = [];
    pendingBaseRef.current = null;
    rerender();
  }, [clearTimer, rerender]);

  const canUndo = pastRef.current.length > 0 || pendingBaseRef.current !== null;
  const canRedo = futureRef.current.length > 0;

  return { push, undo, redo, reset, canUndo, canRedo };
}
