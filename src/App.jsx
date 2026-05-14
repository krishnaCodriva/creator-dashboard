import { useState } from "react"

import Badge from "./components/ui/Badge"
import Sidebar from "./components/dashboard/Sidebar"
import Navbar from "./components/dashboard/Navbar"
import StatsCard from "./components/dashboard/StatsCard"
import ProfileCard from "./components/dashboard/ProfileCard"
import NotificationDropdown from "./components/dashboard/NotificationDropdown"

function App() {
  const [darkMode, setDarkMode] =
    useState(false)

  const stats = [
    {
      id: 1,
      title: "Followers",
      value: "24K",
      growth: "+12%",
    },

    {
      id: 2,
      title: "Views",
      value: "180K",
      growth: "+20%",
    },

    {
      id: 3,
      title: "Revenue",
      value: "$12K",
      growth: "+8%",
    },
  ]

  return (
    <div
      className={`flex min-h-screen ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <Sidebar />

      <main className="flex-1 p-6 flex flex-col">
        
        <div className="flex-1">
          
          <Navbar
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          <div className="flex gap-4 mt-4">
            <Badge
              text="Success"
              color="green"
            />

            <Badge
              text="Error"
              color="red"
            />

            <Badge
              text="Info"
              color="blue"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
            {stats.map((item) => (
              <StatsCard
                key={item.id}
                title={item.title}
                value={item.value}
                growth={item.growth}
                darkMode={darkMode}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
            <ProfileCard
              darkMode={darkMode}
            />

            <NotificationDropdown
              darkMode={darkMode}
            />
          </div>

        </div>

        <footer
          className={`mt-10 p-4 rounded-xl text-center ${
            darkMode
              ? "bg-gray-800 text-gray-300"
              : "bg-white text-gray-600"
          }`}
        >
          © 2026 Krishna Dashboard. All rights reserved.
        </footer>

      </main>
    </div>
  )
}

export default App