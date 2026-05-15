// src/hooks/useUsers.js

import { useEffect, useState } from "react"
import { fetchUsers } from "../services/useService"

export default function useUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function loadUsers() {
      try {
        setLoading(true)
        const data = await fetchUsers()
        setUsers(data)
      } catch (err) {
        console.error("Error fetching users:", err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadUsers()
  }, [])

  return { users, loading, error }
}