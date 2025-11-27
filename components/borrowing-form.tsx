'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Book {
  id: number;
  title: string;
  author: string;
}

interface BorrowingFormProps {
  book: Book;
  onBack: () => void;
  onClose: () => void;
}

export function BorrowingForm({ book, onBack, onClose }: BorrowingFormProps) {
  const [formData, setFormData] = useState({
    borrower_name: '',
    borrower_email: '',
    borrower_phone: '',
    borrow_date: new Date().toISOString().split('T')[0],
    due_date: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Create a temporary user if not logged in
      const response = await fetch('/api/borrowings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: 1, // Default to user ID 1 for guests
          book_id: book.id,
          ...formData
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit borrowing request');
      }

      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const minDueDate = new Date(formData.borrow_date);
  minDueDate.setDate(minDueDate.getDate() + 1);

  if (success) {
    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-amber-900 mb-2">Borrowing Submitted!</h3>
        <p className="text-amber-700 mb-6">Your borrowing request has been submitted. Thank you!</p>
        <p className="text-sm text-amber-600">Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="flex items-center mb-6">
        <button
          onClick={onBack}
          className="text-amber-700 hover:text-amber-900 mr-4"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-2xl font-bold text-amber-900">Borrow: {book.title}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="Full Name *"
            value={formData.borrower_name}
            onChange={(e) => setFormData({ ...formData, borrower_name: e.target.value })}
            required
            className="bg-amber-50 border-amber-200"
          />
          <Input
            type="email"
            placeholder="Email *"
            value={formData.borrower_email}
            onChange={(e) => setFormData({ ...formData, borrower_email: e.target.value })}
            required
            className="bg-amber-50 border-amber-200"
          />
        </div>

        <Input
          type="tel"
          placeholder="Phone Number"
          value={formData.borrower_phone}
          onChange={(e) => setFormData({ ...formData, borrower_phone: e.target.value })}
          className="bg-amber-50 border-amber-200"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-amber-200">
          <div>
            <label className="block text-sm font-medium text-amber-900 mb-2">
              Borrow Date *
            </label>
            <Input
              type="date"
              value={formData.borrow_date}
              onChange={(e) => setFormData({ ...formData, borrow_date: e.target.value })}
              required
              className="bg-amber-50 border-amber-200"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-amber-900 mb-2">
              Return Date *
            </label>
            <Input
              type="date"
              value={formData.due_date}
              onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
              required
              min={minDueDate.toISOString().split('T')[0]}
              className="bg-amber-50 border-amber-200"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-amber-900 mb-2">
            Additional Notes
          </label>
          <textarea
            placeholder="Any special requests or notes..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full p-2 rounded-md bg-amber-50 border border-amber-200 text-amber-900 placeholder:text-amber-600 min-h-[80px]"
          />
        </div>

        {error && (
          <div className="p-3 rounded-md bg-red-50 text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-3 pt-6 border-t border-amber-200">
          <Button
            type="button"
            onClick={onBack}
            variant="outline"
            className="flex-1 border-amber-300 text-amber-900"
          >
            Back
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="flex-1 bg-amber-700 hover:bg-amber-800 text-white"
          >
            {loading ? 'Submitting...' : 'Submit Borrow Request'}
          </Button>
        </div>
      </form>
    </div>
  );
}
