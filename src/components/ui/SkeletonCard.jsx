// src/components/ui/SkeletonCard.jsx

function SkeletonCard({ darkMode }) {
  return (
    <div
      className={`p-4 rounded-xl animate-pulse transition-all duration-3000 ${
        darkMode
          ? "bg-gray-700"
          : "bg-gray-200"
      }`}
    >
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-xl bg-gray-400"></div>

        {/* Text */}
        <div className="flex-1">
          <div className="h-4 w-40 rounded bg-gray-400 mb-3"></div>

          <div className="h-3 w-28 rounded bg-gray-400"></div>
        </div>

        {/* Badge */}
        <div className="h-8 w-20 rounded bg-gray-400"></div>
      </div>
    </div>
  )
}

export default SkeletonCard