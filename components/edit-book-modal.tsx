"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface EditBookModalProps {
  book: {
    id: number
    title: string
    author: string
    isbn: string
    category: string
    publisher: string
    year_published: number
    description: string
    total_copies: number
    cover_image_url: string
  }
  onClose: () => void
  onBookUpdated: () => void
}

const GENRES = ["Horror", "Comedy", "Fantasy", "Action", "Romance"]

export function EditBookModal({ book, onClose, onBookUpdated }: EditBookModalProps) {
  const [formData, setFormData] = useState(book)
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")
  const [imagePreview, setImagePreview] = useState<string>(book.cover_image_url)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const uploadFormData = new FormData()
      uploadFormData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: uploadFormData,
      })

      if (!response.ok) {
        throw new Error("Upload failed")
      }

      const data = await response.json()
      setFormData({ ...formData, cover_image_url: data.url })
      setImagePreview(data.url)
    } catch (err) {
      setError("Failed to upload image")
      console.error(err)
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await fetch(`/api/books/${book.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to update book")
      }

      onBookUpdated()
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-foreground">Edit Book</h3>
            <button type="button" onClick={onClose} className="text-muted-foreground hover:text-foreground text-2xl">
              ×
            </button>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground">Cover Image</label>
            <div className="flex gap-4 items-start">
              {imagePreview && (
                <img
                  src={imagePreview || "/placeholder.svg"}
                  alt="Preview"
                  className="w-24 h-32 object-cover rounded-md border border-border"
                />
              )}
              <div className="flex-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="w-full px-3 py-2 rounded-md bg-secondary/20 border border-border text-foreground cursor-pointer"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {uploading ? "Uploading..." : "Upload a new cover image or leave as is"}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              placeholder="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="bg-secondary/20 border-border"
            />
            <Input
              placeholder="Author"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              required
              className="bg-secondary/20 border-border"
            />
            <Input
              placeholder="ISBN"
              value={formData.isbn}
              onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
              className="bg-secondary/20 border-border"
            />
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
              className="px-3 py-2 rounded-md bg-secondary/20 border border-border text-foreground"
            >
              <option value="">Select Category</option>
              {GENRES.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
            <Input
              placeholder="Publisher"
              value={formData.publisher}
              onChange={(e) => setFormData({ ...formData, publisher: e.target.value })}
              className="bg-secondary/20 border-border"
            />
            <Input
              type="number"
              placeholder="Year Published"
              value={formData.year_published}
              onChange={(e) => setFormData({ ...formData, year_published: Number.parseInt(e.target.value) })}
              className="bg-secondary/20 border-border"
            />
            <Input
              type="number"
              placeholder="Total Copies"
              value={formData.total_copies}
              onChange={(e) => setFormData({ ...formData, total_copies: Number.parseInt(e.target.value) })}
              min="1"
              required
              className="bg-secondary/20 border-border"
            />
          </div>

          <textarea
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-2 rounded-md bg-secondary/20 border border-border text-foreground placeholder:text-muted-foreground min-h-[100px]"
          />

          {error && (
            <div className="p-3 rounded-md bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-2 justify-end pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 bg-transparent"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading || uploading}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {loading ? "Updating..." : "Update Book"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
