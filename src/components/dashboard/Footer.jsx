// src/components/dashboard/Sidebar.jsx

import {
  Home,
  Users,
  BarChart3,
  Settings,
  Bell,
  FileText,
} from "lucide-react"

import { useContext } from "react"

import { ThemeContext } from "../../context/ThemeContext"

function Sidebar() {
  const { darkMode } =
    useContext(ThemeContext)

  const menuItems = [
    {
      id: 1,
      name: "Dashboard",
      icon: <Home size={20} />,
    },

    {
      id: 2,
      name: "Creators",
      icon: <Users size={20} />,
    },

    {
      id: 3,
      name: "Analytics",
      icon: <BarChart3 size={20} />,
    },

    {
      id: 4,
      name: "Blogs",
      icon: <FileText size={20} />,
    },

    {
      id: 5,
      name: "Notifications",
      icon: <Bell size={20} />,
    },

    {
      id: 6,
      name: "Settings",
      icon: <Settings size={20} />,
    },
  ]

  return (
    <aside
      className={`fixed left-0 top-0 h-screen w-64 z-50 p-5 border-r transition-all duration-300 ${darkMode
          ? "bg-gray-800 border-gray-700 text-white"
          : "bg-white border-gray-200 text-black"
        }`}
    >
      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold">
          CreatorHub
        </h1>

        <p
          className={`text-sm mt-1 ${darkMode
              ? "text-gray-300"
              : "text-gray-500"
            }`}
        >
          Creator Management Platform
        </p>
      </div>

      {/* Menu */}
      <div className="space-y-2">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-300 hover:translate-x-1 ${darkMode
                ? "hover:bg-gray-700"
                : "hover:bg-gray-100"
              }`}
          >
            {item.icon}

            <span className="font-medium">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div
        className={`absolute bottom-5 left-5 right-5 p-4 rounded-2xl ${darkMode
            ? "bg-gray-700"
            : "bg-gray-100"
          }`}
      >
        <h3 className="font-semibold">
          Upgrade Plan
        </h3>

        <p
          className={`text-sm mt-1 ${darkMode
              ? "text-gray-300"
              : "text-gray-500"
            }`}
        >
          Unlock advanced creator
          analytics & premium tools.
        </p>

        <button className="w-full mt-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white transition-all duration-300">
          Upgrade Now
        </button>
      </div>
    </aside>
  )
}

export default Sidebar