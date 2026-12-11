"use client";

import Image from "next/image";
import { useId, useRef, type CSSProperties } from "react";
import { POST_PLATFORMS } from "@/lib/posts";
import { useEcosystemAnimation } from "./use-ecosystem-animation";

type Point = readonly [number, number];
const heroPlatforms = { ...POST_PLATFORMS, facebook: "Facebook", threads: "Threads" };
type HeroPlatform = keyof typeof heroPlatforms;
const anchors: Record<HeroPlatform, { wide: Point; narrow: Point }> = {
  linkedin: { wide: [17, 37], narrow: [23, 20] },
  instagram: { wide: [83, 37], narrow: [77, 20] },
  x: { wide: [50, 86], narrow: [50, 86] },
  facebook: { wide: [17, 72], narrow: [18, 65] },
  threads: { wide: [83, 72], narrow: [82, 65] },
};

export function connection(x: number, y: number, endX: number, endY: number) {
  const mid = (x + endX) / 2;
  return `M ${x} ${y} C ${mid} ${y}, ${mid} ${endY}, ${endX} ${endY}`;
}

export default function HeroLogos() {
  const root = useRef<HTMLElement>(null);
  const id = useId().replace(/:/g, "");
  const platforms = Object.entries(heroPlatforms) as [HeroPlatform, string][];
  useEcosystemAnimation(root, connection);
  return (
    <section ref={root} aria-labelledby={id + "-title"} className="draft-eco relative mx-auto max-w-5xl px-5 text-center">
      <p className="eco-eyebrow text-xs font-semibold tracking-[.18em]"></p>
      <h2 id={id + "-title"} className="mx-auto mt-4 max-w-3xl font-semibold tracking-tight">One workspace. <span>Endless creative possibilities</span>.</h2>
      <p className="eco-description mx-auto mt-4 max-w-xl text-pretty">Create, refine, and preview your content across your favourite social platforms — all from one thoughtfully designed workspace.</p>
      <div className="eco-scene">
        <svg className="eco-lines" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs><linearGradient id={id} x2="100%" y2="100%" gradientUnits="userSpaceOnUse"><stop stopColor="var(--color-blue)" /><stop offset="1" stopColor="var(--color-pink)" /></linearGradient>
          <linearGradient id={id + "-dot"}><stop stopColor="var(--color-blue)" /><stop offset="1" stopColor="var(--color-pink)" /></linearGradient></defs>
          {platforms.map(([key]) => (
            <g key={key} data-wire={key}>
              {(["wide", "narrow"] as const).map(layout => (
                <path key={layout} className={`eco-path eco-${layout}`} d={connection(50, 50, ...anchors[key][layout])}
                  stroke={`url(#${id})`} fill="none" vectorEffect="non-scaling-stroke" strokeLinecap="round" pathLength="1" />
              ))}
              <circle r="2.5" opacity="0" fill={`url(#${id}-dot)`} />
            </g>
          ))}
        </svg>
        <div className="eco-hub"><div className="eco-halo" /><div className="eco-glass eco-mark"><Image src="/images/draft.svg" alt="Draftlane" width={72} height={72} /></div></div>
        <ul aria-label="Social platforms">
          {platforms.map(([key, name]) => {
            const { wide, narrow } = anchors[key];
            return <li key={key} data-node={key} className="eco-node" style={{ "--x": wide[0] + "%", "--y": wide[1] + "%", "--mx": narrow[0] + "%", "--my": narrow[1] + "%" } as CSSProperties}>
              <div className="eco-float"><div className="eco-glass eco-tile"><Image src={`/images/social/${key}.svg`} alt="" width={36} height={36} /></div><span>{name}</span></div>
            </li>;
          })}
        </ul>
      </div>
      <p className="eco-caption text-sm font-medium tracking-wide">Write. Refine. Preview.</p>
    </section>
  );
}
