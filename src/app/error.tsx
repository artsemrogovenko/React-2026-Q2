'use client';
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      data-testid="error-component"
      className="p-4 bg-red-50 border border-red-200 rounded min-h-[360px]"
    >
      <p>Error</p>
      {error.message && <p className="text-red-600 ">{error.message}</p>}
      <button
        data-testid="reset-error"
        onClick={reset}
        className="ml-2 px-2 py-1 bg-red-100 hover:bg-red-200 rounded"
      >
        ОК
      </button>
    </div>
  );
}
