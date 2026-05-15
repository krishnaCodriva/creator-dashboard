import Badge from "../ui/Badge"

function ProfileCard({ darkMode }) {
  return (
    <div
      className={`p-6 rounded-2xl shadow hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >
      <div className="flex items-center gap-4">
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="w-20 h-20 rounded-full transition-transform duration-300 hover:scale-110"
        />

        <div>
          <h2 className="text-xl font-bold">
            Krishna Awasthi
          </h2>

          <p
            className={
              darkMode
                ? "text-gray-300"
                : "text-gray-500"
            }
          >
            Frontend Developer
          </p>

          <div className="mt-2 flex gap-2">
            <Badge
              text="Pro Creator"
              type="success"
            />

            <Badge
              text="Verified"
              type="info"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileCard