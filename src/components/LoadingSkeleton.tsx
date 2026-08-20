const LoadingSkeleton = () => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 20 }).map((_, index) => (
        <div
          key={index}
          className="relative overflow-hidden rounded-3xl border border-gray-200/70 bg-white p-5 shadow-sm"
        >

          <div
            className="absolute inset-0 -translate-x-full animate-[shimmer_1.8s_infinite] bg-linear-to-r from-transparent via-white/60 to-transparent"
            style={{ animationDelay: `${index * 80}ms`, }}
          />

          <div className="h-4 w-14 rounded-full bg-gray-200" />

          <div className="mt-4 flex justify-center">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-gray-100">
              <div className="h-32 w-32 rounded-full bg-gray-200" />
            </div>
          </div>

          <div className="mx-auto mt-5 h-6 w-32 rounded-full bg-gray-200" />

          <div className="mt-4 flex justify-center gap-2">
            <div className="h-7 w-20 rounded-full bg-gray-200" />
            <div className="h-7 w-20 rounded-full bg-gray-200" />
          </div>

          <div className="mt-5 flex justify-center gap-3">
            <div className="h-3 w-16 rounded-full bg-gray-100" />
            <div className="h-3 w-16 rounded-full bg-gray-100" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;