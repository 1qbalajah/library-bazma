'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';

interface Borrowing {
  id: number;
  borrower_name: string;
  borrower_email: string;
  borrower_phone: string;
  title: string;
  author: string;
  borrow_date: string;
  due_date: string;
  status: string;
  notes: string;
}

export function BorrowingReport() {
  const [borrowings, setBorrowings] = useState<Borrowing[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchBorrowings();
  }, []);

  const fetchBorrowings = async () => {
    try {
      const response = await fetch('/api/borrowings');
      const data = await response.json();
      setBorrowings(data);
    } catch (error) {
      console.error('Error fetching borrowings:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredBorrowings = filter === 'all' 
    ? borrowings 
    : borrowings.filter(b => b.status === filter);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'borrowed':
        return 'bg-blue-100 text-blue-800';
      case 'returned':
        return 'bg-green-100 text-green-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-amber-900">Borrowing Report</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-amber-700 text-white'
                : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('borrowed')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'borrowed'
                ? 'bg-amber-700 text-white'
                : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
            }`}
          >
            Borrowed
          </button>
          <button
            onClick={() => setFilter('returned')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'returned'
                ? 'bg-amber-700 text-white'
                : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
            }`}
          >
            Returned
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-700 mx-auto mb-4"></div>
          <p className="text-amber-700">Loading borrowings...</p>
        </div>
      ) : filteredBorrowings.length === 0 ? (
        <Card className="p-12 text-center bg-white/80 border-amber-100">
          <p className="text-amber-700">No borrowing records found</p>
        </Card>
      ) : (
        <Card className="overflow-hidden bg-white/80 border-amber-100">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-amber-50 border-b border-amber-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Borrower Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Phone</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Book Title</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Author</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Borrow Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Due Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-amber-900">Notes</th>
                </tr>
              </thead>
              <tbody>
                {filteredBorrowings.map((borrowing) => (
                  <tr key={borrowing.id} className="border-b border-amber-100 hover:bg-amber-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm text-amber-900">{borrowing.borrower_name}</td>
                    <td className="px-6 py-4 text-sm text-amber-700">{borrowing.borrower_email}</td>
                    <td className="px-6 py-4 text-sm text-amber-700">{borrowing.borrower_phone}</td>
                    <td className="px-6 py-4 text-sm font-medium text-amber-900">{borrowing.title}</td>
                    <td className="px-6 py-4 text-sm text-amber-700">{borrowing.author}</td>
                    <td className="px-6 py-4 text-sm text-amber-700">
                      {new Date(borrowing.borrow_date).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-6 py-4 text-sm text-amber-700">
                      {new Date(borrowing.due_date).toLocaleDateString('id-ID')}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(borrowing.status)}`}>
                        {borrowing.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-amber-700">{borrowing.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
