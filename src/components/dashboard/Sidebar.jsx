function Sidebar() {
  const menuItems = [
    "Dashboard",
    "Analytics",
    "Content",
    "Messages",
    "Settings",
  ]

  return (
    <aside className="w-64 min-h-screen bg-black text-white p-5">
      <h1 className="text-2xl font-bold mb-10">
        CreatorHub
      </h1>

      <ul className="space-y-4">
        {menuItems.map((item) => (
          <li
            key={item}
            className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer transition"
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  )
}

export default Sidebar