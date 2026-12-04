'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      data-nav-surface="dark"
      className="min-h-[72vh] flex items-center justify-center bg-[#090909] text-white px-6"
    >
      <div className="max-w-md text-center space-y-4">
        <h1 className="font-display text-2xl font-semibold">
          Something went wrong while loading this page.
        </h1>
        <p className="text-sm text-white/65">
          Please reload to continue browsing AutomateZero.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF9B7D] to-[#FF879B] px-6 py-2.5 text-sm font-semibold text-[#090909] cursor-pointer"
        >
          Reload Page
        </button>
      </div>
    </div>
  );
}
