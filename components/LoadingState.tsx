export default function LoadingState() {
  return (
    <div className="w-full max-w-5xl mx-auto mt-10 animate-pulse">
      <div className="glass-card p-6 mb-6">
        <div className="flex gap-6">
          {/* Poster skeleton */}
          <div className="shimmer w-44 h-64 rounded-xl shrink-0" />

          {/* Info skeleton */}
          <div className="flex-1 flex flex-col gap-4 pt-2">
            <div className="shimmer h-8 w-3/4 rounded-lg" />
            <div className="shimmer h-4 w-1/3 rounded-lg" />
            <div className="shimmer h-4 w-1/2 rounded-lg" />
            <div className="flex gap-2 mt-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="shimmer h-6 w-20 rounded-full" />
              ))}
            </div>
            <div className="space-y-2 mt-2">
              <div className="shimmer h-3 w-full rounded" />
              <div className="shimmer h-3 w-full rounded" />
              <div className="shimmer h-3 w-4/5 rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Cast skeleton */}
      <div className="glass-card p-6 mb-6">
        <div className="shimmer h-5 w-32 rounded-lg mb-4" />
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="shimmer h-8 w-28 rounded-full" />
          ))}
        </div>
      </div>

      {/* Sentiment skeleton */}
      <div className="glass-card p-6">
        <div className="shimmer h-5 w-48 rounded-lg mb-5" />
        <div className="shimmer h-3 w-full rounded-lg mb-2" />
        <div className="shimmer h-3 w-full rounded-lg mb-6" />
        <div className="shimmer h-3 w-full rounded-full mb-2" />
        <div className="space-y-2 mt-4">
          <div className="shimmer h-3 w-4/5 rounded" />
          <div className="shimmer h-3 w-3/5 rounded" />
          <div className="shimmer h-3 w-2/3 rounded" />
        </div>
      </div>

      {/* Loading text */}
      <div className="text-center mt-8">
        <p className="text-cyan-500/70 text-sm animate-pulse">
          🤖 AI is analyzing audience sentiment...
        </p>
      </div>
    </div>
  );
}
