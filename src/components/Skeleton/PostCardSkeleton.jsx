export default function PostCardSkeleton() {
  return (
    <article className="post-card bg-white p-6 rounded-2xl shadow mb-6 animate-pulse">
      {/* Header skeleton */}
      <header className="post-header flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Avatar skeleton */}
          <div className="w-12 h-12 rounded-full bg-gray-200"></div>
          <div className="post-meta">
            {/* Name skeleton */}
            <div className="h-4 w-24 bg-gray-200 rounded mb-2"></div>
            {/* Time skeleton */}
            <div className="h-3 w-16 bg-gray-200 rounded"></div>
          </div>
        </div>
        {/* Menu button skeleton */}
        <div className="w-6 h-6 bg-gray-200 rounded"></div>
      </header>

      {/* Post content skeleton */}
      <figure className="post-info mt-4">
        {/* Caption skeleton */}
        <div className="h-4 w-3/4 bg-gray-200 rounded mb-3"></div>
        {/* Image skeleton */}
        <div className="w-full h-64 bg-gray-200 rounded-lg"></div>
      </figure>

      {/* Reactions skeleton */}
      <div className="reactions flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          <div className="flex">
            <div className="w-5 h-5 bg-gray-200 rounded-full"></div>
            <div className="w-5 h-5 bg-gray-200 rounded-full -ml-1"></div>
          </div>
          <div className="h-3 w-16 bg-gray-200 rounded"></div>
        </div>
        <div className="h-3 w-20 bg-gray-200 rounded"></div>
      </div>

      {/* Action buttons skeleton */}
      <div className="action-btns flex items-center justify-around mt-4 border-t pt-3">
        <div className="h-4 w-14 bg-gray-200 rounded"></div>
        <div className="h-4 w-20 bg-gray-200 rounded"></div>
        <div className="h-4 w-14 bg-gray-200 rounded"></div>
      </div>

      {/* Comments skeleton */}
      <div className="mt-4 space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-200"></div>
          <div className="flex-1">
            <div className="h-3 w-20 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 w-full bg-gray-200 rounded"></div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-200"></div>
          <div className="flex-1">
            <div className="h-3 w-24 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 w-3/4 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    </article>
  )
}
