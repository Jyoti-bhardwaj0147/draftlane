"use client";

import { useEffect, useId, useRef } from "react";
import { Stars } from "@/assets/stars";

type PropsType = {
  text: string;
};

// All strokes share a leading tip; progressively shorter layers build the fade.
const beamLength = 22;
const headLength = 2;
const dash = (length: number) => `0 ${100 - length} ${length} 0`;
const tailLayers = Array.from({ length: 16 }, (_, index) => {
  return dash(beamLength * (1 - index / 16));
});
const goldLayers = Array.from({ length: 8 }, (_, index) => {
  const progress = index / 8;
  return {
    dash: dash(headLength * (3 - 2 * progress)),
    width: `${0.30 + 0.35 * progress}em`,
    opacity: 0.12 + 0.45 * progress,
  };
});

export function Subheading({ text }: PropsType) {
  const gradientId = useId();
  const outlineId = useId();
  const beamRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const beam = beamRef.current;
    if (!beam) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animation: Animation | undefined;
    function syncMotion() {
      animation?.cancel();
      if (!preference.matches) {
        animation = beam?.animate(
          [{ strokeDashoffset: "0" }, { strokeDashoffset: "-100" }],
          { duration: 3200, iterations: Infinity, easing: "linear" },
        );
      }
    }
    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => {
      animation?.cancel();
      preference.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <div className="relative rounded-full mb-6 w-fit max-w-full mx-auto bg-linear-to-r from-[#FF58D580] to-[#4E6EFF80] p-0.5">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-px z-10 h-[calc(100%-2px)] w-[calc(100%-2px)] overflow-visible motion-reduce:hidden">
        <defs>
          <linearGradient id={gradientId}>
            <stop stopColor="#4E6EFF" />
            <stop offset="1" stopColor="#FF58D5" />
          </linearGradient>
          <rect id={outlineId} width="100%" height="100%" ry="50%" pathLength="100" />
        </defs>
        <g ref={beamRef} fill="none" stroke={`url(#${gradientId})`} style={{ fontSize: "var(--spacing)", strokeWidth: ".5em" }}>
          {tailLayers.map((dash) => (
            <use key={dash} href={`#${outlineId}`} strokeDasharray={dash} strokeOpacity=".09" />
          ))}
          <g stroke="#F5B942" strokeLinecap="round">
            {goldLayers.map((layer) => (
              <use key={layer.dash} href={`#${outlineId}`} strokeDasharray={layer.dash}
                strokeWidth={layer.width} strokeOpacity={layer.opacity} />
            ))}
          </g>
        </g>
      </svg>
      <div className="relative bg-white dark:bg-dark-primary py-2 text-sm items-center gap-2 px-5 flex dark:text-white/90 rounded-full">
        <Stars />
        <p>{text}</p>
      </div>
    </div>
  );
}
