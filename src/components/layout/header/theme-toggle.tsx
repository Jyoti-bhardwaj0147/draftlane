"use client";

import { useTheme } from 'next-themes';
import { motion, useReducedMotion } from 'motion/react';

const ThemeToggle = () => {
  const { setTheme, resolvedTheme } = useTheme();
  const reduceMotion = useReducedMotion();

  const isDark = resolvedTheme === 'dark';

  const themeIcon = (
    <>
      <svg
        className="size-5 dark:inline hidden"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>

      <svg
        className="dark:hidden"
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
      >
        <path
          d="M6.24683 7.08492C6.24683 10.7677 9.23232 13.7532 12.9151 13.7532C14.6687 13.7532 16.2641 13.0764 17.4545 11.9697C16.584 15.2727 13.5765 17.7083 10.0001 17.7083C5.74289 17.7083 2.29175 14.2572 2.29175 9.99996C2.29175 6.42356 4.72736 3.41602 8.03036 2.54558C6.92367 3.73594 6.24683 5.33139 6.24683 7.08492Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  );

  return (
    <motion.button
      aria-label="Toggle color theme"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      initial="rest"
      animate="rest"
      whileHover={reduceMotion ? 'rest' : 'lift'}
      whileFocus={reduceMotion ? 'rest' : 'lift'}
      className="inline-flex items-center justify-center size-10 rounded-full bg-[#F2F4F7] dark:bg-white/5 text-[#667085] dark:text-white/60 hover:text-gray-800 dark:hover:text-white/90 hover:bg-gray-100 dark:hover:bg-white/10 shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_10px_10px_-5px_rgba(0,0,0,0.04)]"
    >
      <motion.span
        aria-hidden="true"
        className="inline-flex size-5"
        variants={{ rest: { y: 0 }, lift: { y: -4 } }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {themeIcon}
      </motion.span>
    </motion.button>
  );
};

export default ThemeToggle;
