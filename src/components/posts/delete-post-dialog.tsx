'use client';

import { useEffect, useRef } from 'react';

export default function DeletePostDialog({ title, error, onClose, onConfirm }: {
  title: string;
  error: string;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    cancelRef.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
      else document.getElementById('library-search')?.focus();
    };
  }, []);

  return (
    <dialog ref={dialogRef} aria-labelledby="delete-post-title" aria-describedby="delete-post-description"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      className="draftlane-delete-dialog fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-md overflow-y-auto rounded-3xl border border-gray-200 bg-white p-6 text-gray-800 shadow-xl sm:p-8 dark:border-gray-700 dark:bg-dark-primary dark:text-white/90">
      <h2 id="delete-post-title" className="text-2xl font-bold">Delete this post?</h2>
      <p id="delete-post-description" className="mt-3 wrap-anywhere text-sm leading-6 text-gray-500 dark:text-gray-400">
        <span className="font-medium text-gray-800 dark:text-white/90">{title}</span> will be permanently removed from your Library. This cannot be undone.
      </p>
      {error && <p role="alert" className="mt-4 text-sm text-error-600 dark:text-red-300">{error}</p>}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button ref={cancelRef} type="button" onClick={onClose} className="min-h-11 rounded-full border border-gray-200 px-5 py-3 text-sm font-medium hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-white/10">Cancel</button>
        <button type="button" onClick={onConfirm} className="min-h-11 rounded-full bg-error-600 px-5 py-3 text-sm font-medium text-white hover:bg-red-700">Delete post</button>
      </div>
    </dialog>
  );
}
