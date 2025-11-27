'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BorrowingForm } from './borrowing-form';

interface Book {
  id: number;
  title: string;
  author: string;
  description: string;
  category: string;
  total_copies: number;
  available_copies: number;
  cover_image_url: string;
}

interface BookModalProps {
  book: Book;
  onClose: () => void;
}

export function BookModal({ book, onClose }: BookModalProps) {
  const [showBorrowForm, setShowBorrowForm] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white border-amber-100">
        {!showBorrowForm ? (
          <div className="p-8">
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-amber-900">{book.title}</h2>
                <p className="text-amber-700 mt-1">by {book.author}</p>
              </div>
              <button
                onClick={onClose}
                className="text-amber-700 hover:text-amber-900 text-3xl font-light"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Book Cover */}
              <div className="md:col-span-1">
                <div className="rounded-lg overflow-hidden bg-gradient-to-br from-amber-100 to-orange-100 h-80">
                  <img
                    src={book.cover_image_url || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = '/abstract-book-cover.png';
                    }}
                  />
                </div>
              </div>

              {/* Book Details */}
              <div className="md:col-span-2 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-amber-700 mb-1">Category</label>
                  <p className="text-amber-900">{book.category}</p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-amber-700 mb-1">Description</label>
                  <p className="text-amber-900 leading-relaxed">{book.description || 'No description available'}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-amber-100">
                  <div>
                    <label className="block text-xs font-semibold text-amber-700 mb-1">Total Copies</label>
                    <p className="text-lg font-semibold text-amber-900">{book.total_copies}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-amber-700 mb-1">Available</label>
                    <p className={`text-lg font-semibold ${
                      book.available_copies > 0 ? 'text-green-700' : 'text-red-700'
                    }`}>
                      {book.available_copies}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-6 border-t border-amber-100">
                  <Button
                    onClick={onClose}
                    variant="outline"
                    className="flex-1 border-amber-300 text-amber-900"
                  >
                    Close
                  </Button>
                  {book.available_copies > 0 && (
                    <Button
                      onClick={() => setShowBorrowForm(true)}
                      className="flex-1 bg-amber-700 hover:bg-amber-800 text-white"
                    >
                      Borrow This Book
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <BorrowingForm book={book} onBack={() => setShowBorrowForm(false)} onClose={onClose} />
        )}
      </Card>
    </div>
  );
}
