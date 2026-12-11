import GlowGradient from "@/assets/pricing/glow";
import type { TBILLING_PLAN } from "@/components/sections/pricing/data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { type PropsWithChildren, useId, useLayoutEffect, useRef } from "react";
import PixelCard from "@/components/PixelCard";

type Props = {
  plan: TBILLING_PLAN;
  billingPeriod: keyof TBILLING_PLAN["pricing"];
};

export function PricingCard({ plan, billingPeriod }: Props) {
  const gradientId = useId();
  return (
    <div className="relative h-full">
      <PixelCard
        className="rounded-[24px] dark:!bg-gray-600/5 dark:!border dark:!border-gray-300/10"
        noFocus={false}
        colors={["#18181b", "#52525b", "#a1a1aa"]}
        glowColor="#71717a"
        shape="square"
        origin="center"
        gap={5}
        pixelSize={2}
        speed={35}
        revealDuration={600}
        spotlight={0.5}
        glow={0.5}
        opacity={0.35}
        fade={0.7}
        trigger="hover"
        radius={24}
        clickPulse
        intro={false}
        theme="light"
      >
        <div
          className={`bg-transparent rounded-[20px] shadow-one relative z-10 flex h-full flex-col dark:shadow-none dark:border dark:border-gray-300/10 after:pointer-events-none  ${
                  plan.popular
                    ? "border-2 border-transparent after:opacity-100"
                    : "after:opacity-0 "
                }`}
        >
          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap gap-2 items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-400">
                {plan.name}
              </h2>
              {plan.popular && (
                <span className="px-2 py-1 text-xs font-medium rounded-full dark:bg-primary-500/15 bg-primary-50 text-primary-500 shadow-lg dark:shadow-sm">
                  Popular
                </span>
              )}
            </div>
            <p className="flex flex-wrap gap-y-1 items-baseline mt-4">
              <span className="text-3xl sm:text-4xl font-semibold text-gray-800 dark:text-white/90">
                {plan.pricing.monthly.formattedPrice ===
                plan.pricing.yearly.formattedPrice ? (
                  plan.pricing[billingPeriod].formattedPrice
                ) : (
                  <RollingPrice plan={plan} billingPeriod={billingPeriod} />
                )}
              </span>

              {!!plan.pricing[billingPeriod].amount && (
                <span className="ml-1 text-sm text-gray-500 dark:text-gray-400">
                  {billingPeriod === "yearly" ? "Per year" : "Per month"}
                </span>
              )}
            </p>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              {plan.description}
            </p>

            {plan.name === "Agency" ? (
              <ContactSalesLink>{plan.cta}</ContactSalesLink>
            ) : (
              <Link
                href={plan.name === "Free" ? "/editor" : "/contact"}
                className={cn(
                  "block w-full px-4 py-3.5 mt-7 text-sm font-medium text-center rounded-full transition",
                  {
                    "dark:bg-dark-primary dark:text-white/90 dark:hover:bg-gray-800 dark:border-gray-800 text-gray-800 bg-white border border-gray-200 hover:bg-gray-50":
                      plan.name.includes("Free"),
                    "gradient-btn text-white": plan.popular,
                    "dark:hover:bg-primary-500 dark:bg-gray-700 hover:bg-gray-900 text-white bg-gray-700":
                      !plan.popular && !plan.name.includes("Free"),
                  },
                )}
              >
                {plan.cta}
              </Link>
            )}
          </div>
          <div className=" px-6 sm:px-8 pb-7">
            {plan.popular && (
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                  <linearGradient
                    id={gradientId}
                    gradientUnits="userSpaceOnUse"
                    x1="0"
                    y1="0"
                    x2="24"
                    y2="24"
                  >
                    <stop stopColor="#4E6EFF" />
                    <stop offset="1" stopColor="#FF58D5" />
                  </linearGradient>
                </defs>
              </svg>
            )}
            <ul className="space-y-3">
              {plan.features.map(({ label, Icon }) => (
                <li key={label} className="flex items-start">
                  <Icon
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-gray-500 dark:text-gray-400"
                    stroke={
                      plan.popular ? `url(#${gradientId})` : "currentColor"
                    }
                  />

                  <p className="ml-2 text-sm text-gray-800 dark:text-white/90">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PixelCard>

      {plan.popular && (
        <GlowGradient className="absolute -left-full -translate-x-20 top-0 max-lg:hidden -z-10" />
      )}
    </div>
  );
}

function RollingPrice({ plan, billingPeriod }: Props) {
  const monthly = plan.pricing.monthly.formattedPrice;
  const yearly = plan.pricing.yearly.formattedPrice;
  const columns = Math.max(monthly.length, yearly.length);
  const isYearly = billingPeriod === "yearly";
  const monthlyDigits = monthly.slice(1).padStart(columns - 1);
  const yearlyDigits = yearly.slice(1).padStart(columns - 1);

  return (
    <>
      <span className="sr-only">
        {plan.pricing[billingPeriod].formattedPrice}
      </span>
      <span
        aria-hidden="true"
        className="inline-flex items-baseline lining-nums"
      >
        <span>{monthly[0]}</span>
        {Array.from(monthlyDigits, (digit, index) => {
          const annualDigit = yearlyDigits[index];
          const currentDigit = isYearly ? annualDigit : digit;
          return <DigitReel key={index} digit={currentDigit} />;
        })}
      </span>
    </>
  );
}

const reelDigits = [..."01234567890123456789"];

function DigitReel({ digit }: { digit: string }) {
  const value = Number(digit);
  const slot = useRef<HTMLSpanElement>(null);
  const reel = useRef<HTMLSpanElement>(null);
  const position = useRef(value);

  useLayoutEffect(() => {
    const element = reel.current;
    if (
      !element ||
      position.current === value ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      position.current = value;
      return;
    }

    const start = position.current;
    const end = value < start ? value + 10 : value;
    const container = slot.current!;
    container.dataset.rolling = "true";
    const animation = element.animate(
      [
        { transform: `translateY(-${start}lh)` },
        { transform: `translateY(-${end}lh)` },
      ],
      { duration: 1000, easing: "ease", fill: "forwards" },
    );
    animation.onfinish = () => {
      delete container.dataset.rolling;
    };

    return () => {
      // Resume a rapid toggle from the visible fractional digit.
      const progress = animation.effect?.getComputedTiming().progress ?? 1;
      position.current = (start + (end - start) * progress) % 10;
      animation.onfinish = null;
      delete container.dataset.rolling;
      animation.cancel();
    };
  }, [value]);

  return (
    <span ref={slot} className="group/digit relative">
      <span className="group-data-[rolling]/digit:invisible">
        {digit.trim() || "\u200b"}
      </span>
      <span className="invisible absolute inset-0 overflow-hidden group-data-[rolling]/digit:visible">
        <span ref={reel} className="block">
          {reelDigits.map((numeral, index) => (
            <span key={index} className="flex h-[1lh] justify-center">
              {numeral}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

function ContactSalesLink({ children }: PropsWithChildren) {
  return (
    <Link
      href="/contact"
      className="block w-full px-8 py-3.5 mt-7 text-sm font-medium text-center rounded-full transition dark:hover:bg-primary-500 dark:bg-gray-700 hover:bg-gray-900 text-white bg-gray-700"
    >
      {children}
    </Link>
  );
}
