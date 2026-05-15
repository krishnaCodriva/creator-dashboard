import { useContext } from "react"
import { ThemeContext } from "../../context/ThemeContext"

function NotificationDropdown() {
  const { darkMode } = useContext(ThemeContext)

  const notifications = [
    "Rahul uploaded a new video",
    "Priya gained 2K followers",
    "Ankit received sponsorship approval",
    "Neha reached 150K followers",
  ]

  return (
    <div
      className={`rounded-2xl p-6 shadow transition-all duration-300 ${darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
        }`}
    >
      <h2 className="text-2xl font-bold mb-5">
        Creator Activity
      </h2>

      <div className="space-y-4">
        {notifications.map((item, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg transition-all duration-300 hover:scale-[1.01] ${darkMode
                ? "hover:bg-gray-700"
                : "hover:bg-gray-100"
              }`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

export default NotificationDropdown