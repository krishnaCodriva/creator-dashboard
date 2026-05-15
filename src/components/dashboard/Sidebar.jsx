import { useContext } from "react"

import { ThemeContext } from "../../context/ThemeContext"

function Sidebar() {
  const { darkMode } =
    useContext(ThemeContext)

  const menuItems = [
    "Dashboard",
    "Creators",
    "Analytics",
    "Messages",
    "Settings",
  ]

  return (
    <aside
      className={`w-[250px] min-h-screen p-6 transition-all duration-300 ${darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
        }`}
    >
      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-blue-500">
          CreatorHub
        </h1>

        <p
          className={`text-sm mt-2 ${darkMode
              ? "text-gray-300"
              : "text-gray-500"
            }`}
        >
          Creator Management Platform
        </p>
      </div>

      {/* Menu */}
      <nav className="space-y-3">
        {menuItems.map((item) => (
          <div
            key={item}
            className={`p-3 rounded-xl cursor-pointer transition-all duration-300 hover:translate-x-1 ${darkMode
                ? "hover:bg-gray-700"
                : "hover:bg-gray-100"
              }`}
          >
            {item}
          </div>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar