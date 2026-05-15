function Button({
  text,
  variant = "primary",
  onClick,
}) {
  const styles = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    secondary:
      "bg-gray-200 hover:bg-gray-300 text-black",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",
  }

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 hover:scale-105 ${styles[variant]}`}
    >
      {text}
    </button>
  )
}

export default Button