"use client";

import Button from "@/ui/Button";
import { AlertCircleIcon } from "@/ui/icons";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-5 px-6 bg-gradient-to-b from-white to-zinc-50">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 border border-red-100">
        <AlertCircleIcon width={28} height={28} strokeWidth={1.5} className="text-red-500" />
      </div>
      <div className="text-center">
        <h1 className="text-lg font-semibold text-zinc-900">
          Something went wrong
        </h1>
        <p className="max-w-sm mt-2 text-sm text-zinc-500 leading-relaxed">
          {error.message || "An unexpected error occurred. Please try again."}
        </p>
      </div>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
