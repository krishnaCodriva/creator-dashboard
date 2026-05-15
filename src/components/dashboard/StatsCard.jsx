import { useContext } from "react"
import { ThemeContext } from "../../context/ThemeContext"

function StatsCard({ title, value, growth }) {
  const { darkMode } = useContext(ThemeContext)

  return (
    <div
      className={`rounded-2xl p-6 shadow transition-all duration-3000  hover:scale-[1.02] ${darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
        }`}
    >
      <p className="text-sm opacity-70">{title}</p>

      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>

      <p className="text-green-500 mt-2 font-medium">
        {growth}
      </p>
    </div>
  )
}

export default StatsCard