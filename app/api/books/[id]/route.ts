import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const bookId = Number.parseInt(params.id)

    await db.query("DELETE FROM books WHERE id = $1", [bookId])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting book:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const bookId = Number.parseInt(params.id)
    const { title, author, description, isbn, category, publisher, year_published, total_copies, cover_image_url } =
      await request.json()

    const result = await db.query(
      `UPDATE books SET 
        title = $1, author = $2, description = $3, isbn = $4, category = $5, 
        publisher = $6, year_published = $7, total_copies = $8, cover_image_url = $9,
        updated_at = CURRENT_TIMESTAMP
       WHERE id = $10
       RETURNING *`,
      [title, author, description, isbn, category, publisher, year_published, total_copies, cover_image_url, bookId],
    )

    return NextResponse.json(result[0], { status: 200 })
  } catch (error) {
    console.error("Error updating book:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
