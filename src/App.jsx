import { useState } from "react"

import Sidebar from "./components/dashboard/Sidebar"
import Navbar from "./components/dashboard/Navbar"
import StatsCard from "./components/dashboard/StatsCard"
import ProfileCard from "./components/dashboard/ProfileCard"
import NotificationDropdown from "./components/dashboard/NotificationDropdown"
import UserList from "./components/dashboard/UserList"
import Footer from "./components/dashboard/Footer"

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

    {
      id: 4,
      title: "Subscribers",
      value: "8.2K",
      growth: "+15%",
    },
  ]

  return (
    <div
      className={`min-h-screen flex transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-gray-100 text-black"
      }`}
    >
      <Sidebar darkMode={darkMode} />

      <main className="flex-1 p-6 overflow-hidden">
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-6">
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-6">
          <ProfileCard darkMode={darkMode} />

          <NotificationDropdown
            darkMode={darkMode}
          />
        </div>

        <div className="mt-6">
          <UserList darkMode={darkMode} />
        </div>

        <Footer darkMode={darkMode} />
      </main>
    </div>
  )
}

export default App