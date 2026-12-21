"use client";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const message =
    error instanceof Error && error.message
      ? error.message
      : "A critical error occurred while rendering the application.";

  return (
    <html lang="id">
      <body className="min-h-screen flex items-center justify-center bg-zinc-950 text-zinc-50 px-6 font-sans">
        <div className="max-w-md w-full text-center space-y-5 p-8 rounded-2xl bg-zinc-900 border border-zinc-800">
          <h1 className="text-2xl font-bold">Application Error</h1>
          <p className="text-sm text-zinc-400">{message}</p>
          <button
            type="button"
            onClick={() => retry()}
            className="px-6 py-2.5 rounded-full text-sm font-semibold bg-cyan-600 hover:bg-cyan-500 text-white transition-colors cursor-pointer"
          >
            Retry
          </button>
        </div>
      </body>
    </html>
  );
}
