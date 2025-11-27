"use client"

import { useState, useEffect } from "react"
import { AuthGuard } from "@/components/auth-guard"
import { AdminDashboard } from "@/components/admin-dashboard"
import { logout } from "@/lib/session"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"

export default function AdminPage() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <AuthGuard requiredRole="admin">
      <div className="min-h-screen bg-background transition-colors duration-300">
        {/* Header */}
        <header className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-40 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-primary">E-Libaz Admin</h1>
              <p className="text-sm text-muted-foreground">Manage your library</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg border border-foreground/50 hover:border-foreground/80 hover:bg-secondary/10 transition-all duration-300 opacity-50 hover:opacity-100"
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.536l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.121-10.607a1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM7 11a1 1 0 100-2 1 1 0 000 2zm-4.536.464a1 1 0 001.414 0l.707-.707a1 1 0 00-1.414-1.414l-.707.707a1 1 0 000 1.414zM3 13.464V15a2 2 0 104 0v-1.536a1 1 0 10-2 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </button>
              <Button
                onClick={logout}
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Logout
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8">
          <AdminDashboard />
        </main>
      </div>
    </AuthGuard>
  )
}
