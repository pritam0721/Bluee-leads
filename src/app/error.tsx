"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function Error({ error, unstable_retry }: ErrorProps) {
  useEffect(() => {
    console.error("Route error", { digest: error.digest });
  }, [error]);

  return (
    <main className="min-h-dvh flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-bold text-gray-900">Something went wrong</h1>
      <p className="mt-3 text-gray-600">
        Please try again. If the problem continues, return home and try later.
      </p>
      <button className="btn-primary mt-6" onClick={unstable_retry}>
        Try again
      </button>
    </main>
  );
}
