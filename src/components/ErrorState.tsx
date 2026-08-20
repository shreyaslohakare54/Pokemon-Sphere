interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

const ErrorState = ({message = "Something went wrong.", onRetry,}: ErrorStateProps) => {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm">

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
        <span className="text-3xl">⚠️</span>
      </div>

      <h2 className="mt-5 text-xl font-bold text-gray-900">
        Something went wrong
      </h2>

      <p className="mt-2 text-gray-500">
        {message}
      </p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-6 rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-gray-800"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorState
