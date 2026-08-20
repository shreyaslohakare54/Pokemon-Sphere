interface EmptyStateProps {
  title?: string;
  message?: string;
}

const EmptyState = ({title = "No Pokemon found", message = "Try searching for a different Pokemon.",}: EmptyStateProps) => {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm">

      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
        <span className="text-4xl">🔍</span>
      </div>

      <h2 className="mt-6 text-xl font-bold text-gray-900">
        {title}
      </h2>

      <p className="mt-2 text-gray-500">
        {message}
      </p>
    </div>
  );
}

export default EmptyState

