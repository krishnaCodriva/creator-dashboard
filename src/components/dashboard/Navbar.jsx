import { useContext } from "react"

import Button from "../ui/Button"

import { ThemeContext } from "../../context/ThemeContext"

function Navbar() {
  const { darkMode, setDarkMode } =
    useContext(ThemeContext)

  return (
    <nav
      className={`flex items-center justify-between p-5 rounded-2xl shadow transition-all duration-300 ${darkMode
        ? "bg-gray-800 text-white"
        : "bg-white text-black"
        }`}
    >
      {/* Left */}
      <div>
        <h2 className="text-2xl font-bold">
          Creator Dashboard
        </h2>

        <p
          className={`text-sm mt-1 ${darkMode
            ? "text-gray-300"
            : "text-gray-500"
            }`}
        >
          Manage creators, analytics & content
        </p>
      </div>

      {/* Right */}
      <div className="flex gap-3">
        <Button
          text={
            darkMode
              ? "Light Mode"
              : "Dark Mode"
          }
          variant="secondary"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        />

        <Button
          text="Logout"
          variant="danger"
        />
      </div>
    </nav>
  )
}

export default Navbar