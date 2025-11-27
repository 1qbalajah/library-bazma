"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { EditBookModal } from "./edit-book-modal"

interface Book {
  id: number
  title: string
  author: string
  isbn: string
  category: string
  total_copies: number
  available_copies: number
  cover_image_url?: string
  publisher?: string
  year_published?: number
  description?: string
}

interface BookListProps {
  books: Book[]
  onBooksUpdated: () => void
  loading: boolean
}

export function BookList({ books, onBooksUpdated, loading }: BookListProps) {
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [editingBook, setEditingBook] = useState<Book | null>(null)

  const handleDelete = async (bookId: number) => {
    if (!confirm("Are you sure you want to delete this book?")) return

    setDeletingId(bookId)
    try {
      const response = await fetch(`/api/books/${bookId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        onBooksUpdated()
      }
    } catch (error) {
      console.error("Error deleting book:", error)
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) {
    return (
      <Card className="p-12 text-center bg-card border-border">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-2"></div>
        <p className="text-muted-foreground">Loading books...</p>
      </Card>
    )
  }

  return (
    <>
      <Card className="overflow-hidden bg-card border-border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-secondary/10 border-b border-border">
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Cover</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Title</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Author</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Copies</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Available</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-muted-foreground">
                    No books found. Add your first book!
                  </td>
                </tr>
              ) : (
                books.map((book) => (
                  <tr key={book.id} className="border-b border-border hover:bg-secondary/5 transition-colors">
                    <td className="px-6 py-4">
                      {book.cover_image_url ? (
                        <img
                          src={book.cover_image_url || "/placeholder.svg"}
                          alt={book.title}
                          className="w-10 h-14 object-cover rounded border border-border"
                        />
                      ) : (
                        <div className="w-10 h-14 bg-secondary/20 rounded border border-border flex items-center justify-center text-xs text-muted-foreground">
                          No img
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground font-medium">{book.title}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{book.author}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{book.category}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{book.total_copies}</td>
                    <td className="px-6 py-4">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300">
                        {book.available_copies}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right flex gap-2 justify-end">
                      <Button
                        onClick={() => setEditingBook(book)}
                        variant="ghost"
                        className="text-primary hover:text-primary/80 hover:bg-primary/10"
                      >
                        Edit
                      </Button>
                      <Button
                        onClick={() => handleDelete(book.id)}
                        disabled={deletingId === book.id}
                        variant="ghost"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {editingBook && (
        <EditBookModal
          book={editingBook}
          onClose={() => setEditingBook(null)}
          onBookUpdated={() => {
            setEditingBook(null)
            onBooksUpdated()
          }}
        />
      )}
    </>
  )
}
