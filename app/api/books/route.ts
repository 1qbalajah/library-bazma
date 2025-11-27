import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const books = await db.query('SELECT * FROM books ORDER BY created_at DESC');
    return NextResponse.json(books);
  } catch (error) {
    console.error('Error fetching books:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, author, description, isbn, category, publisher, year_published, total_copies, cover_image_url } = await request.json();

    const result = await db.query(
      `INSERT INTO books (title, author, description, isbn, category, publisher, year_published, total_copies, available_copies, cover_image_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [title, author, description, isbn, category, publisher, year_published, total_copies, total_copies, cover_image_url]
    );

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating book:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
