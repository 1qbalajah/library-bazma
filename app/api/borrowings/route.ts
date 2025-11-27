import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('user_id');
    let query = 'SELECT b.*, bk.title, bk.author FROM borrowings b JOIN books bk ON b.book_id = bk.id';
    let params: any[] = [];

    if (userId) {
      query += ' WHERE b.user_id = $1';
      params = [userId];
    }

    query += ' ORDER BY b.created_at DESC';
    const borrowings = await db.query(query, params);
    return NextResponse.json(borrowings);
  } catch (error) {
    console.error('Error fetching borrowings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { user_id, book_id, borrower_name, borrower_email, borrower_phone, borrow_date, due_date, notes } = await request.json();

    // Update available copies
    await db.query(
      'UPDATE books SET available_copies = available_copies - 1 WHERE id = $1',
      [book_id]
    );

    const result = await db.query(
      `INSERT INTO borrowings (user_id, book_id, borrower_name, borrower_email, borrower_phone, borrow_date, due_date, notes, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'borrowed')
       RETURNING *`,
      [user_id, book_id, borrower_name, borrower_email, borrower_phone, borrow_date, due_date, notes]
    );

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error('Error creating borrowing:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
