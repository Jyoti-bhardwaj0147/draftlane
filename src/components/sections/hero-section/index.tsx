import HeroBackdrop from './hero-backdrop';
import GhostFibers from '@/components/GhostFibers';
import Image from 'next/image';
import Link from 'next/link';
import { Subheading } from './subheading';
import { HeroScrollDemo } from './hero-image';

export default function HeroSection() {
  return (
    <section className="pt-16 relative isolate overflow-hidden bg-[#faf9fc] dark:bg-[#171F2E]">
      {/* <HeroBackdrop /> */}
      <div style={{ width: '100%', height: '600px', position: 'absolute',inset: 0, zIndex: -1, overflow: 'hidden', pointerEvents: 'none' }}>
  <GhostFibers
  dpr={2}
    glowColor="#7c3aed"
    layers={3}
    twist={1.2}
    threads={72}
    fiberStyle="dots"
    depthOfField={0.85}
    hoverEffect="focus"
    intro
    mouseInteraction
    lineColor="#4c1d95"
    secondaryColor="#a78bfa"
    gradient="depth"
    waves={1}
    volume={0.7}
    spread={1}
    scale={1}
    rotation={18}
    perspective={0.65}
    density={1}
    thickness={1}
    tips={0}
    foldGlow={1}
    speed={0.5}
    flow={0.4}
    rollSpeed={0.15}
    focusDepth={0}
    particles={0.5}
    sparkle={0.5}
    glow={0.8}
    brightness={1}
    vignette={0.3}
    grain={0.06}
    mouseStrength={1}
    pulseOnClick
    lightMode
/>
</div>
      <div className="max-w-[120rem] mx-auto relative">
        <div className="wrapper">
          <div className="max-w-[800px] mx-auto">
            <div className="text-center pb-16">
              <Subheading text="A clearer path from idea to post" />

              <h1 className="text-gray-700 mx-auto font-bold mb-4 text-4xl sm:text-[50px] dark:text-white/90 sm:leading-[64px] max-w-[700px]">
                Your next great post starts here.
              </h1>
              <p className="max-w-[537px] text-center mx-auto dark:text-gray-400 text-gray-500 text-base">
                Write social captions, organize your drafts, and plan post dates.
                A free browser-based portfolio demo with local saving and no account required.
              </p>

              <div className="mt-9 flex sm:flex-row flex-col gap-3 relative z-30 items-center justify-center">
                <Link
                  href="/editor"
                  className="bg-primary-500 transition h-12 inline-flex items-center gradient-btn justify-center hover:bg-primary-600 px-6 py-3 rounded-full text-white text-sm"
                >
                  Start writing
                </Link>

                <Link href="#features" className="inline-flex h-12 items-center justify-center rounded-full border border-gray-200 bg-white px-6 py-3 text-sm text-gray-700 dark:border-white/10 dark:bg-white/10 dark:text-white/90">Explore features</Link>
              </div>
            </div>
          </div>
          <div className="max-w-[1440px] mx-auto relative">
            <HeroScrollDemo />
            <div className="absolute hidden lg:block z-10 -top-20 -translate-y-20 left-1/2 -translate-x-1/2">
              <svg
                width="1300"
                height="1001"
                viewBox="0 0 1300 1001"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.7" filter="url(#filter0_f_9279_7148)">
                  <circle cx="800" cy="500.03" r="300" fill="#4E6EFF" />
                </g>
                <g opacity="0.3" filter="url(#filter1_f_9279_7148)">
                  <circle cx="500" cy="500.03" r="300" fill="#FF58D5" />
                </g>
                <defs>
                  <filter
                    id="filter0_f_9279_7148"
                    x="300"
                    y="0.029541"
                    width="1000"
                    height="1000"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="100"
                      result="effect1_foregroundBlur_9279_7148"
                    />
                  </filter>
                  <filter
                    id="filter1_f_9279_7148"
                    x="0"
                    y="0.029541"
                    width="1000"
                    height="1000"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="BackgroundImageFix"
                      result="shape"
                    />
                    <feGaussianBlur
                      stdDeviation="100"
                      result="effect1_foregroundBlur_9279_7148"
                    />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        <div className="max-[1100px]:hidden z-10 absolute w-full h-full top-0 left-0">
          <span className="absolute top-14 left-16 floating-1 flex w-32 flex-col items-center gap-2 text-center text-sm font-medium text-primary-600 dark:text-primary-300">
            <Image src="/images/app/post-editor-animated.svg" alt="" width={80} height={80} className="size-20 rounded-[18px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_10px_10px_-5px_rgba(0,0,0,0.04)]" />
            <span>Post Editor</span>
          </span>
          <span className="absolute left-[145px] top-[298px] floating-2 max-[1240px]:left-[80px] flex w-32 flex-col items-center gap-2 text-center text-sm font-medium text-primary-600 dark:text-primary-300">
            <Image src="/images/app/library-animated.svg" alt="" width={80} height={80} className="size-20 rounded-[18px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_10px_10px_-5px_rgba(0,0,0,0.04)]" />
            <span>Library</span>
          </span>
          <span className="absolute right-16 top-[108px] floating-3 flex w-32 flex-col items-center gap-2 text-center text-sm font-medium text-primary-600 dark:text-primary-300">
            <Image src="/images/app/calendar-animated.svg" alt="" width={80} height={80} className="size-20 rounded-[18px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_10px_10px_-5px_rgba(0,0,0,0.04)]" />
            <span>Calendar</span>
          </span>
          <span className="absolute top-[316px] right-[200px] floating-4 max-[1240px]:right-[80px] max-[1350px]:right-[150px] max-[1500px]:right-[200px] flex w-32 flex-col items-center gap-2 text-center text-sm font-medium text-primary-600 dark:text-primary-300">
            <Image src="/images/app/ai-overview-animated.svg" alt="" width={80} height={80} className="size-20 rounded-[18px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_10px_10px_-5px_rgba(0,0,0,0.04)]" />
            <span>AI Overview</span>
          </span>
        </div>
      </div>
      <div className="hero-glow-bg pointer-events-none w-full h-167.5 absolute z-10 bottom-0"></div>
    </section>
  );
}
