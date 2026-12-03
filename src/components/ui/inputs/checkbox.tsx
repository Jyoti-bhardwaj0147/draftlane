"use client";

import { CheckIconSm } from "@/icons/icons";
import { cn } from '@/lib/utils';
import * as React from "react";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  checkboxClassName?: string;
  labelClassName?: string;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      label,
      checkboxClassName,
      labelClassName,
      checked,
      defaultChecked,
      onChange,
      ...props
    },
    ref
  ) => {
    const gradientId = React.useId();
    const [internalChecked, setInternalChecked] = React.useState(
      defaultChecked || false
    );

    const isControlled = checked !== undefined;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalChecked(e.target.checked);
      }
      onChange?.(e);
    };

    return (
      <label
        className={cn(
          'relative flex cursor-pointer select-none items-center space-x-3',
          props.disabled && 'cursor-not-allowed opacity-70',
          className
        )}
      >
        <input
          type="checkbox"
          className="peer sr-only"
          ref={ref}
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={handleChange}
          disabled={props.disabled}
          {...props}
        />

        <div
          className={cn(
            'relative isolate flex size-4 shrink-0 items-center justify-center rounded border transition-colors duration-200 motion-reduce:transition-none',
            'before:pointer-events-none before:absolute before:-inset-px before:-z-10 before:rounded-[inherit] before:bg-linear-135 before:from-[#4E6EFF] before:to-[#FF58D5] before:opacity-0 before:transition-opacity before:duration-200 motion-reduce:before:transition-none',
            'peer-checked:border-transparent peer-checked:before:opacity-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary-500',
            'border-transparent bg-white dark:bg-transparent',
            props.disabled && 'opacity-50',
            checkboxClassName
          )}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="pointer-events-none absolute -inset-px size-4">
            <defs>
              <linearGradient id={gradientId} x2="100%" y2="100%">
                <stop stopColor="#4E6EFF" />
                <stop offset="100%" stopColor="#FF58D5" />
              </linearGradient>
            </defs>
            <rect x=".5" y=".5" width="15" height="15" rx="3.5" stroke={`url(#${gradientId})`} />
          </svg>
          {(isControlled ? checked : internalChecked) && <CheckIconSm />}
        </div>

        {label && (
          <span
            className={cn(
              'block text-sm text-gray-700 dark:text-gray-400',
              labelClassName
            )}
          >
            {label}
          </span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";

export { Checkbox };

