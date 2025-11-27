export interface User {
  id: number
  email: string
  role: "admin" | "user"
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null

  const user = localStorage.getItem("user")
  return user ? JSON.parse(user) : null
}

export function isAdmin(): boolean {
  const user = getUser()
  return user?.role === "admin"
}

export function logout(): void {
  localStorage.removeItem("user")
  window.location.href = "/"
}
