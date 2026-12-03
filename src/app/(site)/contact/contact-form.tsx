'use client';

import { type PropsWithChildren, useState } from 'react';

export default function ContactForm({ children }: PropsWithChildren) {
  const [validated, setValidated] = useState(false);

  return (
    <form
      onInput={(event) => {
        const field = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
          field.setCustomValidity('');
        }
        setValidated(false);
      }}
      onSubmit={(event) => {
        event.preventDefault();
        for (const field of event.currentTarget.elements) {
          if (field instanceof HTMLTextAreaElement && !field.value.trim()) {
            field.setCustomValidity('Please enter a message.');
            field.reportValidity();
            return;
          }
        }
        setValidated(true);
      }}
    >
      {children}
      <p role="status" className="text-sm text-gray-600 dark:text-gray-400">
        {validated && 'Your details are valid. Message delivery is unavailable in this demo.'}
      </p>
    </form>
  );
}
