"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTop } from "./SmoothScroll";
import { useGSAP } from "@gsap/react";

// Register plugins safely on the client
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function BackToTop() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useGSAP(() => {
    const btn = buttonRef.current;
    if (!btn) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Initial hidden state
    gsap.set(btn, { autoAlpha: 0, y: 20, scale: 0.9 });

    // Show/hide button after scrolling down 300px
    ScrollTrigger.create({
      start: 300,
      end: "max",
      onEnter: () => {
        gsap.to(btn, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: reducedMotion ? 0 : 0.35,
          ease: "power2.out",
        });
      },
      onLeaveBack: () => {
        gsap.to(btn, {
          autoAlpha: 0,
          y: 20,
          scale: 0.9,
          duration: reducedMotion ? 0 : 0.25,
          ease: "power2.in",
        });
      },
    });
  }, []);

  return (
    <motion.button
      ref={buttonRef}
      initial="rest"
      animate="rest"
      whileHover={reduceMotion ? "rest" : "wiggle"}
      whileFocus={reduceMotion ? "rest" : "wiggle"}
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg transition-colors hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500"
    >
      <motion.svg
        aria-hidden="true"
        variants={{ rest: { rotate: 0 }, wiggle: { rotate: [0, -10, 8, -4, 0] } }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </motion.svg>
    </motion.button>
  );
}
