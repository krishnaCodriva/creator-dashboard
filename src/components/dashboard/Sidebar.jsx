function Sidebar({ darkMode }) {
  const menuItems = [
    "Dashboard",
    "Analytics",
    "Content",
    "Users",
    "Messages",
    "Settings",
  ]

  return (
    <aside
      className={`w-64 min-h-screen p-6 hidden md:block ${
        darkMode
          ? "bg-black text-white"
          : "bg-white text-black"
      }`}
    >
      <h1 className="text-3xl font-bold mb-10">
        CreatorHub
      </h1>

      <ul className="space-y-4">
        {menuItems.map((item) => (
          <li
            key={item}
            className={`p-3 rounded-xl cursor-pointer transition-all duration-300 hover:translate-x-2 ${
              darkMode
                ? "hover:bg-gray-800"
                : "hover:bg-gray-100"
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar