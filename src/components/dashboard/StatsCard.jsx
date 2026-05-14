function StatsCard({
  title,
  value,
  growth,
  darkMode,
}) {
  return (
    <div
      className={`p-6 rounded-2xl shadow transition-all duration-300 cursor-pointer transform hover:-translate-y-2 hover:scale-105 hover:shadow-2xl ${
        darkMode
          ? "bg-gray-800 text-white hover:bg-gray-700"
          : "bg-white text-black hover:bg-gray-50"
      }`}
    >
      <h3
        className={`text-sm font-medium ${
          darkMode
            ? "text-gray-300"
            : "text-gray-500"
        }`}
      >
        {title}
      </h3>

      <h1 className="text-4xl font-bold mt-3">
        {value}
      </h1>

      <p className="text-green-500 mt-3 font-semibold">
        {growth}
      </p>
    </div>
  )
}

export default StatsCard