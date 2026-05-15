// src/services/useService.js


const API_URL = import.meta.env.VITE_API_URL ||
  "https://cinema-jackal-disclose.ngrok-free.dev/api/v1/profiles"

export const fetchUsers = async () => {
  // Optional fake delay for simulating network latency
  await new Promise((resolve) => setTimeout(resolve, 3000))

  const res = await fetch(API_URL)

  if (!res.ok) {
    throw new Error(`Failed to fetch creators (status: ${res.status})`)
  }

  const data = await res.json()

  console.log("API Response:", data)

  // Return only the data array after skipping the first 6 items
  return Array.isArray(data.data)
    ? data.data.slice(6)
    : []
}




/*
export const fetchUsers = async () => {
  // FAKE DELAY
  await new Promise((resolve) =>
    setTimeout(resolve, 3000)
  )

  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  )

  if (!res.ok) {
    throw new Error(
      "Failed to fetch users"
    )
  }

  return res.json()
}
*/