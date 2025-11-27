"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { BookGrid } from "@/components/book-grid"
import { logout, getUser } from "@/lib/session"
import { useTheme } from "@/components/theme-provider"

interface Book {
  id: number
  title: string
  author: string
  description: string
  category: string
  total_copies: number
  available_copies: number
  cover_image_url: string
}

const GENRES = ["Horror", "Comedy", "Fantasy", "Action", "Romance"]

export default function HomePage() {
  const [books, setBooks] = useState<Book[]>([])
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setUser(getUser())
    fetchBooks()
  }, [])

  useEffect(() => {
    let filtered = books.filter(
      (book) =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    if (selectedGenre) {
      filtered = filtered.filter((book) => book.category === selectedGenre)
    }

    setFilteredBooks(filtered)
  }, [searchQuery, selectedGenre, books])

  const fetchBooks = async () => {
    try {
      const response = await fetch("/api/books")
      const data = await response.json()
      setBooks(data)
      setFilteredBooks(data)
    } catch (error) {
      console.error("Error fetching books:", error)
    } finally {
      setLoading(false)
    }
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Header */}
      <header className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-primary">E-Libaz</h1>
              <p className="text-sm text-muted-foreground">Discover Your Next Great Read</p>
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
              {user ? (
                <>
                  <span className="text-sm text-muted-foreground">{user.email}</span>
                  <Button
                    onClick={logout}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <a href="/auth">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Login</Button>
                </a>
              )}
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative mb-6">
            <Input
              type="text"
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-4 pr-12 py-3 bg-secondary/30 border-border text-foreground placeholder:text-muted-foreground w-full"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/60">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Genre Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedGenre("")}
              className={`px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
                selectedGenre === ""
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary/40 text-foreground hover:bg-secondary/60 border border-border"
              }`}
            >
              All Genres
            </button>
            {GENRES.map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
                  selectedGenre === genre
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary/40 text-foreground hover:bg-secondary/60 border border-border"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Results Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground">
            {selectedGenre ? `${selectedGenre} Books (${filteredBooks.length})` : `All Books (${books.length})`}
          </h2>
        </div>

        {/* Books Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading books...</p>
            </div>
          </div>
        ) : filteredBooks.length === 0 ? (
          <Card className="p-12 text-center bg-card/50 border-border">
            <p className="text-muted-foreground">No books found</p>
          </Card>
        ) : (
          <BookGrid books={filteredBooks} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-card/30 border-t border-border mt-16 py-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>E-Libaz - Your Digital Library</p>
        </div>
      </footer>
    </div>
  )
}
