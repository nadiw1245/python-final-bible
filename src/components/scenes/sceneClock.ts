import { useEffect, useRef, useState } from 'react';

/*
 * Shared pieces for the live, code-drawn scenes that replace the old static
 * illustrations. Every scene is plain SVG driven by a step clock: React
 * re-renders once per step and CSS transitions animate between steps, so a
 * page full of scenes stays cheap. Scenes only tick while they are on screen
 * and freeze on a representative frame when the reader prefers reduced motion.
 */

export const MONO = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
export const EASE = 'cubic-bezier(.2,.8,.2,1)';
export const glide = (ms = 450) => `transform ${ms}ms ${EASE}, opacity 300ms ease, fill 300ms ease, stroke 300ms ease`;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Advances `step` from 0 to total - 1 and loops, every `ms` milliseconds,
 * while the SVG is visible. `tick` keeps counting across loops.
 */
export function useSceneClock(total: number, ms: number, staticStep: number) {
  const ref = useRef<SVGSVGElement>(null);
  const [reduced] = useState(prefersReducedMotion);
  const [visible, setVisible] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (!visible) return;
    const id = window.setInterval(() => setTick((t) => t + 1), ms);
    return () => window.clearInterval(id);
  }, [visible, ms]);

  return { ref, step: reduced ? staticStep : tick % total, tick, reduced };
}
