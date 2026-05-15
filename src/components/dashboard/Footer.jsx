function Footer({ darkMode }) {
  return (
    <footer
      className={`mt-6 p-5 rounded-2xl shadow transition-all duration-300 ${
        darkMode
          ? "bg-gray-800 text-gray-300"
          : "bg-white text-gray-600"
      }`}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-sm">
          © 2026 CreatorHub Dashboard. All rights reserved.
        </p>

        <div className="flex gap-5 text-sm">
          <span className="cursor-pointer hover:text-blue-500 transition-all duration-300">
            Privacy Policy
          </span>

          <span className="cursor-pointer hover:text-blue-500 transition-all duration-300">
            Terms
          </span>

          <span className="cursor-pointer hover:text-blue-500 transition-all duration-300">
            Support
          </span>
        </div>
      </div>
    </footer>
  )
}

export default Footer