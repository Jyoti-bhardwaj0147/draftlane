'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import GeneratorHeader from './generator-header';
import GeneratorSidebar from './sidebar/generator-sidebar';
import RightSidebar from './sidebar/chat-history-sidebar';

export default function GeneratorWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();
  const isPostEditor = pathname.startsWith('/editor') || pathname === '/library' || pathname === '/calendar' || pathname === '/overview';

  useEffect(() => {
    const query = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!sidebarOpen || !isMobile) return;
    const toggle = document.getElementById('workspace-menu-toggle');
    const sidebar = document.getElementById('workspace-sidebar');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    sidebar?.querySelector<HTMLElement>('a')?.focus();
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') { event.preventDefault(); setSidebarOpen(false); }
      if (event.key !== 'Tab') return;
      const controls = [toggle, ...Array.from(sidebar?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)') ?? [])].filter((item): item is HTMLElement => !!item);
      const index = controls.indexOf(document.activeElement as HTMLElement);
      event.preventDefault();
      controls[(index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length]?.focus();
    }
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      toggle?.focus();
    };
  }, [sidebarOpen, isMobile]);

  useEffect(() => {
    setSidebarOpen(false);
    setRightSidebarOpen(false);
  }, [pathname]);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const toggleRightSidebar = () => setRightSidebarOpen((prev) => !prev);

  return (
    <div className="flex flex-col min-h-dvh overflow-hidden">
      <a href="#workspace-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary-500 focus:px-5 focus:py-3 focus:text-white">Skip to workspace</a>
      <GeneratorHeader
        toggleSidebar={toggleSidebar}
        sidebarOpen={sidebarOpen}
        toggleRightSidebar={toggleRightSidebar}
      />

      <div className={`isolate relative grid min-w-0 grid-cols-[minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)] ${isPostEditor ? '' : 'xl:grid-cols-[auto_minmax(0,1fr)_auto]'} dark:bg-dark-secondary flex-[1_1_0]`}>
        <GeneratorSidebar sidebarOpen={sidebarOpen} isMobile={isMobile} />

        <div id="workspace-content" tabIndex={-1} className="min-w-0" inert={isMobile && sidebarOpen}>{children}</div>

        {!isPostEditor && <RightSidebar
          isOpen={rightSidebarOpen}
          toggleIsOpen={toggleRightSidebar}
        />}

        {/* Overlays */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-gray-800/80 backdrop-blur-lg transition-opacity lg:hidden"
            aria-hidden="true"
            onClick={toggleSidebar}
          />
        )}

        {rightSidebarOpen && !isPostEditor && (
          <div
            className="fixed inset-0 z-40 bg-gray-800/80 backdrop-blur-lg transition-opacity xl:hidden"
            aria-hidden="true"
            onClick={toggleRightSidebar}
          />
        )}
      </div>
    </div>
  );
}
