function NotificationDropdown({
  darkMode,
}) {
  const notifications = [
    "New subscriber joined",
    "Your post reached 10K views",
    "New message received",
    "New collaboration request",
  ]

  return (
    <div
      className={`p-5 rounded-2xl shadow hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-xl font-bold mb-4">
        Notifications
      </h2>

      <ul className="space-y-3">
        {notifications.map((item) => (
          <li
            key={item}
            className={`border-b pb-3 cursor-pointer hover:px-3 hover:rounded-lg transition-all duration-300 ${
              darkMode
                ? "hover:bg-gray-700 border-gray-700"
                : "hover:bg-gray-100 border-gray-200"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default NotificationDropdown