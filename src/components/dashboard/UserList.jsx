import Badge from "../ui/Badge"

function UserList({ darkMode }) {
  const users = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Editor",
      status: "Active",
    },

    {
      id: 2,
      name: "Ankit Verma",
      role: "Designer",
      status: "Pending",
    },

    {
      id: 3,
      name: "Priya Singh",
      role: "Manager",
      status: "Blocked",
    },
  ]

  return (
    <div
      className={`p-6 rounded-2xl shadow transition-all duration-300 ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-2xl font-bold mb-5">
        Team Members
      </h2>

      <div className="space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 cursor-pointer hover:scale-[1.02] ${
              darkMode
                ? "hover:bg-gray-700"
                : "hover:bg-gray-100"
            }`}
          >
            <div>
              <h3 className="font-semibold">
                {user.name}
              </h3>

              <p
                className={
                  darkMode
                    ? "text-gray-300"
                    : "text-gray-500"
                }
              >
                {user.role}
              </p>
            </div>

            <Badge
              text={user.status}
              type={
                user.status === "Active"
                  ? "success"
                  : user.status === "Pending"
                  ? "warning"
                  : "error"
              }
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserList