'use client';

import { GithubIcon } from '@/icons/icons';
import { motion, useReducedMotion } from 'motion/react';

export default function GitIcon() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href="https://github.com/Jyoti-bhardwaj0147/draftlane"
      aria-label="View Draftlane on GitHub"
      initial="rest"
      animate="rest"
      whileHover={reduceMotion ? 'rest' : 'wiggle'}
      whileFocus={reduceMotion ? 'rest' : 'wiggle'}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] text-[#667085] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_10px_10px_-5px_rgba(0,0,0,0.04)] transition-colors hover:bg-gray-100 hover:text-gray-800 dark:bg-white/5 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white/90"
    >
      <span aria-hidden="true" className="size-5 overflow-hidden">
        <motion.span
    className="inline-flex"
    variants={{
      rest: { rotate: 0 },
      wiggle: { rotate: [0, -15, 8, -4, 0] },
    }}
    transition={{ duration: 0.4, ease: 'easeInOut' }}
  >
    <GithubIcon className="size-5" />
  </motion.span>
      </span>
    </motion.a>
  );
}
