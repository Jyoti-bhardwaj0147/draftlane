import GlowGradient from '@/assets/pricing/glow';
import type { TBILLING_PLAN } from '@/components/sections/pricing/data';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { type PropsWithChildren, useId, useLayoutEffect, useRef } from 'react';

type Props = {
  plan: TBILLING_PLAN;
  billingPeriod: keyof TBILLING_PLAN['pricing'];
};

export function PricingCard({ plan, billingPeriod }: Props) {
  const gradientId = useId();
  return (
    <div className="relative">
      <div
        className={`bg-white dark:bg-dark-primary rounded-[20px] shadow-one relative z-10 h-full dark:shadow-none dark:border-1 dark:border-gray-300/10 after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:p-[3px] after:content-['']
          after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:p-[3px] after:content-['']
                after:bg-linear-135 after:from-[#4E6EFF] after:to-[#FF58D5]
                after:[-webkit-mask-image:linear-gradient(#fff_0_0),linear-gradient(#fff_0_0)] after:[-webkit-mask-clip:content-box,border-box] after:[-webkit-mask-composite:xor]
                after:[mask-image:linear-gradient(#fff_0_0),linear-gradient(#fff_0_0)] after:[mask-clip:content-box,border-box] after:[mask-composite:exclude]
                after:transition-opacity after:duration-200 after:ease-[ease] hover:after:opacity-100 motion-reduce:after:transition-none ${
          plan.popular ? 'border-2 border-transparent after:opacity-100' : 'after:opacity-0'
        }`}
      >
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap gap-2 items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-400">
              {plan.name}
            </h2>
            {plan.popular && (
              <span className="px-2 py-1 text-xs font-medium rounded-full dark:bg-primary-500/15 bg-primary-50 text-primary-500">
                Popular
              </span>
            )}
          </div>
          <p className="flex flex-wrap gap-y-1 items-baseline mt-4">
            <span className="text-3xl sm:text-4xl font-semibold text-gray-800 dark:text-white/90">
              {plan.pricing.monthly.formattedPrice === plan.pricing.yearly.formattedPrice
                ? plan.pricing[billingPeriod].formattedPrice
                : <RollingPrice plan={plan} billingPeriod={billingPeriod} />}
            </span>

            {!!plan.pricing[billingPeriod].amount && (
              <span className="ml-1 text-sm text-gray-500 dark:text-gray-400">
                {billingPeriod === 'yearly' ? 'Per year' : 'Per month'}
              </span>
            )}
          </p>
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
            {plan.description}
          </p>

          {plan.name === 'Agency' ? (
            <ContactSalesLink>{plan.cta}</ContactSalesLink>
          ) : (
            <Link
              href={plan.name === 'Free' ? '/editor' : '/contact'}
              className={cn(
                'block w-full px-4 py-3.5 mt-7 text-sm font-medium text-center rounded-full transition',
                {
                  'dark:bg-dark-primary dark:text-white/90 dark:hover:bg-gray-800 dark:border-gray-800 text-gray-800 bg-white border border-gray-200 hover:bg-gray-50':
                    plan.name.includes('Free'),
                  'gradient-btn text-white': plan.popular,
                  'dark:hover:bg-primary-500 dark:bg-white/[0.03] hover:bg-gray-900 text-white bg-gray-700':
                    !plan.popular && !plan.name.includes('Free'),
                }
              )}
            >
              {plan.cta}
            </Link>
          )}
        </div>
        <div className="px-6 sm:px-8 pb-7">
          {plan.popular && (
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="24" y2="24">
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
                  stroke={plan.popular ? `url(#${gradientId})` : 'currentColor'}
                />

                <p className="ml-2 text-sm text-gray-800 dark:text-white/90">
                  {label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {plan.popular && (
        <GlowGradient className="absolute -left-full -translate-x-20 top-0 max-lg:hidden" />
      )}
    </div>
  );
}

function RollingPrice({ plan, billingPeriod }: Props) {
  const monthly = plan.pricing.monthly.formattedPrice;
  const yearly = plan.pricing.yearly.formattedPrice;
  const columns = Math.max(monthly.length, yearly.length);
  const isYearly = billingPeriod === 'yearly';
  const monthlyDigits = monthly.slice(1).padStart(columns - 1);
  const yearlyDigits = yearly.slice(1).padStart(columns - 1);

  return (
    <>
      <span className="sr-only">{plan.pricing[billingPeriod].formattedPrice}</span>
      <span aria-hidden="true" className="inline-flex items-baseline lining-nums">
        <span>{monthly[0]}</span>
        {Array.from(monthlyDigits, (digit, index) => {
          const annualDigit = yearlyDigits[index];
          const currentDigit = isYearly ? annualDigit : digit;
          return (
            <DigitReel key={index} digit={currentDigit} />
          );
        })}
      </span>
    </>
  );
}

const reelDigits = [...'01234567890123456789'];

function DigitReel({ digit }: { digit: string }) {
  const value = Number(digit);
  const slot = useRef<HTMLSpanElement>(null);
  const reel = useRef<HTMLSpanElement>(null);
  const position = useRef(value);

  useLayoutEffect(() => {
    const element = reel.current;
    if (!element || position.current === value ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      position.current = value;
      return;
    }

    const start = position.current;
    const end = value < start ? value + 10 : value;
    const container = slot.current!;
    container.dataset.rolling = 'true';
    const animation = element.animate(
      [{ transform: `translateY(-${start}lh)` }, { transform: `translateY(-${end}lh)` }],
      { duration: 1000, easing: 'ease', fill: 'forwards' }
    );
    animation.onfinish = () => { delete container.dataset.rolling; };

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
      <span className="group-data-[rolling]/digit:invisible">{digit.trim() || '\u200b'}</span>
      <span className="invisible absolute inset-0 overflow-hidden group-data-[rolling]/digit:visible">
        <span ref={reel} className="block">
          {reelDigits.map((numeral, index) => (
            <span key={index} className="flex h-[1lh] justify-center">{numeral}</span>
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
      className="block w-full px-8 py-3.5 mt-7 text-sm font-medium text-center rounded-full transition dark:hover:bg-primary-500 dark:bg-white/[0.03] hover:bg-gray-900 text-white bg-gray-700"
    >
      {children}
    </Link>
  );
}
