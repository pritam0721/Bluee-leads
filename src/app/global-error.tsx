"use client";

import { useEffect } from "react";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  unstable_retry: () => void;
};

export default function GlobalError({ error, unstable_retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Global application error", { digest: error.digest });
  }, [error]);

  return (
    <html lang="en">
      <body>
        <main className="min-h-dvh flex flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl font-bold">Something went wrong</h1>
          <p className="mt-3">
            Please try again. If the problem continues, return home and try later.
          </p>
          <button className="btn-primary mt-6" onClick={unstable_retry}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
