// src/components/dashboard/ProfileCard.jsx

import { useContext } from "react"

import { ThemeContext } from "../../context/ThemeContext"

function ProfileCard() {
  const { darkMode } =
    useContext(ThemeContext)

  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-6 shadow transition-all duration-300 hover:scale-[1.01] ${darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
        }`}
    >
      {/* Background Gradient */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl"></div>

      {/* Top Section */}
      <div className="relative flex items-center gap-5">
        {/* Profile Image */}
        <div className="relative">
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="creator-profile"
            className="w-24 h-24 rounded-2xl object-cover border-4 border-blue-500"
          />

          {/* Online Status */}
          <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
        </div>

        {/* Profile Info */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold">
            Krishna Awasthi
          </h2>

          <p
            className={`mt-1 ${darkMode
                ? "text-gray-300"
                : "text-gray-500"
              }`}
          >
            Tech Content Creator
          </p>

          <div className="flex gap-2 mt-3 flex-wrap">
            <span className="px-3 py-1 rounded-full text-sm bg-blue-500 text-white">
              React
            </span>

            <span className="px-3 py-1 rounded-full text-sm bg-purple-500 text-white">
              DevOps
            </span>

            <span className="px-3 py-1 rounded-full text-sm bg-green-500 text-white">
              Node.js
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="relative grid grid-cols-3 gap-4 mt-8">
        <div
          className={`rounded-xl p-4 text-center transition-all duration-300 hover:scale-[1.03] ${darkMode
              ? "bg-gray-700"
              : "bg-gray-100"
            }`}
        >
          <h3 className="text-2xl font-bold">
            240K
          </h3>

          <p
            className={`text-sm mt-1 ${darkMode
                ? "text-gray-300"
                : "text-gray-500"
              }`}
          >
            Followers
          </p>
        </div>

        <div
          className={`rounded-xl p-4 text-center transition-all duration-300 hover:scale-[1.03] ${darkMode
              ? "bg-gray-700"
              : "bg-gray-100"
            }`}
        >
          <h3 className="text-2xl font-bold">
            8.5%
          </h3>

          <p
            className={`text-sm mt-1 ${darkMode
                ? "text-gray-300"
                : "text-gray-500"
              }`}
          >
            Engagement
          </p>
        </div>

        <div
          className={`rounded-xl p-4 text-center transition-all duration-300 hover:scale-[1.03] ${darkMode
              ? "bg-gray-700"
              : "bg-gray-100"
            }`}
        >
          <h3 className="text-2xl font-bold">
            $12K
          </h3>

          <p
            className={`text-sm mt-1 ${darkMode
                ? "text-gray-300"
                : "text-gray-500"
              }`}
          >
            Revenue
          </p>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="relative flex gap-3 mt-8">
        <button className="flex-1 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-medium transition-all duration-300">
          View Analytics
        </button>

        <button
          className={`flex-1 py-3 rounded-xl font-medium transition-all duration-300 ${darkMode
              ? "bg-gray-700 hover:bg-gray-600"
              : "bg-gray-200 hover:bg-gray-300"
            }`}
        >
          Edit Profile
        </button>
      </div>
    </div>
  )
}

export default ProfileCard