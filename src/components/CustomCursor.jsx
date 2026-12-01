import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState('default'); // 'default' | 'view'
  const [visible, setVisible] = useState(false);

  const cursorRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') {
      setEnabled(false);
      return undefined;
    }

    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return undefined;

    let rafId;

    const onMouseMove = (e) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
      setVisible(true);

      const el = e.target?.closest?.('[data-cursor]');
      if (el?.getAttribute('data-cursor') === 'view') {
        setMode('view');
      } else {
        setMode('default');
      }
    };

    const onMouseLeave = () => setVisible(false);

    const render = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.2;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.2;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isView = mode === 'view';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={[
        'pointer-events-none fixed left-0 top-0 z-[110] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-300 ease-editorial',
        visible ? 'opacity-100' : 'opacity-0',
        isView
          ? 'h-[74px] w-[74px] border border-brass bg-espresso/90 text-crema'
          : 'h-2.5 w-2.5 bg-brass',
      ].join(' ')}
    >
      <span
        className={[
          'font-sans text-[10px] font-medium uppercase tracking-[0.22em] transition-opacity duration-200',
          isView ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
      >
        View
      </span>
    </div>
  );
}
