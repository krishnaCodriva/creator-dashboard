

import {
  useMemo,
  useState,
} from "react"

import useUsers from "../../hooks/useUsers"
import useDebounce from "../../hooks/useDebounce"

function UserList({ darkMode }) {
  const { users, loading, error } =
    useUsers()

  const [search, setSearch] =
    useState("")

  const debouncedSearch =
    useDebounce(search, 500)

  // SAFE ARRAY
  const safeUsers = Array.isArray(
    users
  )
    ? users
    : []

  // FILTER
  const filteredUsers = useMemo(() => {
    return safeUsers.filter((user) => {
      const creatorName =
        (
          user.full_name ||
          user.username ||
          ""
        ).toLowerCase()

      return creatorName.includes(
        debouncedSearch.toLowerCase()
      )
    })
  }, [safeUsers, debouncedSearch])

  // LOADING
  if (loading) {
    return (
      <div className="p-6">
        Loading creators...
      </div>
    )
  }

  // ERROR
  if (error) {
    return (
      <div className="p-6 text-red-500">
        {error}
      </div>
    )
  }

  return (
    <div
      className={`p-6 rounded-2xl shadow ${darkMode
        ? "bg-gray-800 text-white"
        : "bg-white text-black"
        }`}
    >
      {/* Header */}
      <h2 className="text-2xl font-bold mb-5">
        Top Creators
      </h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search creators..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        className={`w-full p-3 rounded-xl border mb-5 ${darkMode
          ? "bg-gray-700 border-gray-600"
          : "bg-gray-100 border-gray-300"
          }`}
      />

      {/* Creators */}
      <div className="space-y-4">
        {filteredUsers
          .slice(0, 5)
          .map((user, index) => (
            <div
              key={user.id}
              className={`flex items-center justify-between p-4 rounded-xl ${darkMode
                ? "bg-gray-700"
                : "bg-gray-100"
                }`}
            >
              {/* LEFT */}
              <div className="flex items-center gap-4">
                <img
                  src={
                    user.avatar_url ||
                    `https://i.pravatar.cc/150?img=${index + 10
                    }`
                  }
                  alt={
                    user.username
                  }
                  className="w-14 h-14 rounded-xl"
                />

                <div>
                  <h3 className="font-semibold">
                    {user.full_name ||
                      user.username}
                  </h3>

                  <p className="text-sm opacity-70">
                    @{user.username}
                  </p>

                  <p className="text-xs mt-1">
                    Followers:{" "}
                    {user.followers_count ||
                      0}
                  </p>

                  <p className="text-xs">
                    Likes:{" "}
                    {user.likes_count ||
                      0}
                  </p>
                </div>
              </div>

              {/* RIGHT */}
              <button className="px-3 py-1 rounded-lg bg-green-500 text-white">
                Active
              </button>
            </div>
          ))}
      </div>
    </div>
  )
}

export default UserList
