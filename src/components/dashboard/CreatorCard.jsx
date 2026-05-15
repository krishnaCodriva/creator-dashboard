// src/components/dashboard/CreatorCard.jsx

import {
  useContext,
  memo,
} from "react"

import Badge from "../ui/Badge"

import { ThemeContext } from "../../context/ThemeContext"

function CreatorCard({ creator }) {
  const { darkMode } =
    useContext(ThemeContext)

  return (
    <div
      className={`p-5 rounded-2xl shadow transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl cursor-pointer border ${darkMode
          ? "bg-gray-800 border-gray-700 text-white"
          : "bg-white border-gray-200 text-black"
        }`}
    >
      {/* Top */}
      <div className="flex items-center gap-4">
        <img
          src={creator.image}
          alt={creator.name}
          className="w-16 h-16 rounded-2xl object-cover"
        />

        <div>
          <h2 className="text-lg font-bold">
            {creator.name}
          </h2>

          <p
            className={`text-sm ${darkMode
                ? "text-gray-300"
                : "text-gray-500"
              }`}
          >
            @{creator.username}
          </p>
        </div>
      </div>

      {/* Status */}
      <div className="mt-4">
        <Badge
          text={creator.status}
          type="success"
        />
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mt-5">
        {/* Followers */}
        <div
          className={`p-3 rounded-xl ${darkMode
              ? "bg-gray-700"
              : "bg-gray-100"
            }`}
        >
          <p className="text-sm opacity-70">
            Followers
          </p>

          <h3 className="text-xl font-bold mt-1">
            {creator.followers}
          </h3>
        </div>

        {/* Blogs */}
        <div
          className={`p-3 rounded-xl ${darkMode
              ? "bg-gray-700"
              : "bg-gray-100"
            }`}
        >
          <p className="text-sm opacity-70">
            Blogs
          </p>

          <h3 className="text-xl font-bold mt-1">
            {creator.blogs}
          </h3>
        </div>

        {/* Likes */}
        <div
          className={`p-3 rounded-xl ${darkMode
              ? "bg-gray-700"
              : "bg-gray-100"
            }`}
        >
          <p className="text-sm opacity-70">
            Likes
          </p>

          <h3 className="text-xl font-bold mt-1">
            {creator.likes}
          </h3>
        </div>

        {/* Dislikes */}
        <div
          className={`p-3 rounded-xl ${darkMode
              ? "bg-gray-700"
              : "bg-gray-100"
            }`}
        >
          <p className="text-sm opacity-70">
            Dislikes
          </p>

          <h3 className="text-xl font-bold mt-1">
            {creator.dislikes}
          </h3>
        </div>
      </div>

      {/* Bottom */}
      <div
        className={`mt-5 p-3 rounded-xl flex items-center justify-between ${darkMode
            ? "bg-gray-700"
            : "bg-gray-100"
          }`}
      >
        <div>
          <p className="text-sm opacity-70">
            Revenue
          </p>

          <h3 className="font-bold">
            {creator.revenue}
          </h3>
        </div>

        <div>
          <p className="text-sm opacity-70">
            Engagement
          </p>

          <h3 className="font-bold">
            {creator.engagement}
          </h3>
        </div>
      </div>
    </div>
  )
}

export default memo(CreatorCard)