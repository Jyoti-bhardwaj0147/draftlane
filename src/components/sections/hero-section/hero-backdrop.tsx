'use client';

import { useEffect, useRef } from 'react';

export default function HeroBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const hero = layer?.parentElement;
    if (!layer || !hero) return;
    const interactive = matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    function move(event: PointerEvent) {
      if (!interactive.matches || event.pointerType === 'touch') return;
      const bounds = hero!.getBoundingClientRect();
      layer!.style.setProperty('--draft-x', (event.clientX - bounds.left) + 'px');
      layer!.style.setProperty('--draft-y', (event.clientY - bounds.top) + 'px');
      layer!.dataset.active = 'true';
    }
    const hide = () => { delete layer.dataset.active; };
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', hide);
    interactive.addEventListener('change', hide);
    return () => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', hide);
      interactive.removeEventListener('change', hide);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="draftlane-hero-backdrop">
      <div className="draftlane-hero-reveal" />
    </div>
  );
}
