import Button from "../ui/Button"

function Navbar({
  darkMode,
  setDarkMode,
}) {
  return (
    <nav
      className={`flex items-center justify-between shadow p-5 rounded-xl ${
        darkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-black"
      }`}
    >
      <h2 className="text-2xl font-bold">
        Dashboard
      </h2>

      <div className="flex gap-4">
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