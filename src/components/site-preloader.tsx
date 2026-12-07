'use client';

import { useEffect, useRef, useState } from 'react';

export default function SitePreloader() {
  const [loaded, setLoaded] = useState(false);
  const [introduced, setIntroduced] = useState(false);

  const stack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    const animations = stack.current?.getAnimations() ?? [];
    Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
      if (mounted) setIntroduced(true);
    });
    const finish = () => setLoaded(true);
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    return () => {
      mounted = false;
      window.removeEventListener('load', finish);
    };
  }, []);

  return (
    <div
      role="status"
      aria-label="Draftlane"
      data-ready={loaded}
      data-introduced={introduced}
      className="site-preloader fixed inset-0 z-[100] grid place-items-center bg-gray-50 dark:bg-dark-secondary"
    >
      <div ref={stack} aria-hidden="true" className="draft-loader-stack overflow-hidden text-center">
        <span className="draft-loader-icon" />
        <span
          className="draft-loader-label font-display text-4xl font-bold tracking-tight sm:text-5xl"
        >
          Draftlane
        </span>
      </div>
      <noscript><style>{'.site-preloader { display: none; }'}</style></noscript>
    </div>
  );
}
