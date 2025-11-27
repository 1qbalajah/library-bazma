"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AddBookModal } from "./add-book-modal"
import { BookList } from "./book-list"
import { BorrowingReport } from "./borrowing-report"

interface Book {
  id: number
  title: string
  author: string
  isbn: string
  category: string
  total_copies: number
  available_copies: number
  cover_image_url: string
}

export function AdminDashboard() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [activeTab, setActiveTab] = useState("books")

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      const response = await fetch("/api/books")
      const data = await response.json()
      setBooks(data)
    } catch (error) {
      console.error("Error fetching books:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleBookAdded = () => {
    fetchBooks()
    setShowAddModal(false)
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all">
          <p className="text-sm text-muted-foreground font-medium">Total Books</p>
          <p className="text-3xl font-semibold text-primary mt-2">{books.length}</p>
        </Card>
        <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all">
          <p className="text-sm text-muted-foreground font-medium">Total Copies</p>
          <p className="text-3xl font-semibold text-primary mt-2">
            {books.reduce((sum, book) => sum + book.total_copies, 0)}
          </p>
        </Card>
        <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all">
          <p className="text-sm text-muted-foreground font-medium">Available</p>
          <p className="text-3xl font-semibold text-primary mt-2">
            {books.reduce((sum, book) => sum + book.available_copies, 0)}
          </p>
        </Card>
      </div>

      <div className="border-b border-border flex gap-8">
        <button
          onClick={() => setActiveTab("books")}
          className={`py-3 px-4 font-medium transition-all duration-200 ${
            activeTab === "books"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Books Management
        </button>
        <button
          onClick={() => setActiveTab("report")}
          className={`py-3 px-4 font-medium transition-all duration-200 ${
            activeTab === "report"
              ? "text-primary border-b-2 border-primary"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Borrowing Report
        </button>
      </div>

      {/* Books Management Tab */}
      {activeTab === "books" && (
        <>
          {/* Add Book Button */}
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-foreground">Books Management</h2>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Add New Book
            </Button>
          </div>

          {/* Add Book Modal */}
          {showAddModal && <AddBookModal onClose={() => setShowAddModal(false)} onBookAdded={handleBookAdded} />}

          {/* Books List */}
          <BookList books={books} onBooksUpdated={fetchBooks} loading={loading} />
        </>
      )}

      {activeTab === "report" && <BorrowingReport />}
    </div>
  )
}
