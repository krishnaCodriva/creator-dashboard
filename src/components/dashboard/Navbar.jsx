import Button from "../ui/Button"

function Navbar({
  darkMode,
  setDarkMode,
}) {
  return (
    <nav
      className={`flex items-center justify-between p-5 rounded-2xl shadow ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >
      <div>
        <h2 className="text-2xl font-bold">
          Creator Dashboard
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Manage your content & audience
        </p>
      </div>

      <div className="flex gap-3">
        <Button
          text={
            darkMode
              ? "Light Mode"
              : "Dark Mode"
          }
          variant="secondary"
          onClick={() =>
            setDarkMode(!darkMode)
          }
        />

        <Button
          text="Logout"
          variant="danger"
        />
      </div>
    </nav>
  )
}

export default Navbar