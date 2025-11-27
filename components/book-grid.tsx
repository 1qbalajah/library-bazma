"use client"

import { useState } from "react"
import { BookModal } from "./book-modal"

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

interface BookGridProps {
  books: Book[]
}

export function BookGrid({ books }: BookGridProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {books.map((book) => (
          <div key={book.id} onClick={() => setSelectedBook(book)} className="cursor-pointer group">
            <div className="space-y-3">
              {/* Book Cover */}
              <div className="relative overflow-hidden rounded-lg border-2 border-border hover:border-primary/50 transition-all duration-300">
                <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                  <img
                    src={book.cover_image_url || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = "/abstract-book-cover.png"
                    }}
                  />
                </div>
              </div>

              {/* Book Info */}
              <div className="space-y-2">
                <div>
                  <h3 className="font-semibold text-foreground line-clamp-2 text-sm group-hover:text-primary transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{book.author}</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-border">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {book.category}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground bg-secondary/40 px-2 py-1 rounded-full">
                      Stock: {book.total_copies}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full transition-all ${
                        book.available_copies > 0
                          ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300"
                          : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300"
                      }`}
                    >
                      {book.available_copies > 0 ? `${book.available_copies} Available` : "Not available"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Book Detail Modal */}
      {selectedBook && <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />}
    </>
  )
}
