"use client";
import React from "react";
import Image from "next/image";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import HeroLogos from '../hero-logos';

export function HeroScrollDemo() {
  return (
    <>
   
    <div className="flex flex-col overflow-hidden relative  z-30">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black/80 dark:text-white">
              Unleash the power of <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                Draftlane
              </span>
            </h1>
          </>
        }
      >
        <div className="z-30 rounded-[32px] border border-white/30 dark:border-white/10 bg-white/20">
          <Image
            src="/images/app/overview.png"
            alt="Draftlane Overview showing saved post counts, recent edits, and upcoming plans"
            className="w-full rounded-2xl block dark:hidden"
            width={1440}
            height={1000}
          />
          <Image
            src="/images/app/overview-dark.png"
            alt="Draftlane Overview in dark mode"
            className="w-full rounded-2xl hidden dark:block"
            width={1440}
            height={1000}
          />
        </div>
      </ContainerScroll>
      <div className="relative xl:-mt-28">
        <HeroLogos />
      </div>
    </div>   

     </>
  );
}
