// app/books/page.tsx
"use client";

import Link from "next/link";
import { useGetBooksQuery, useDeleteBookMutation } from "@/store/api/booksApi";
import { useState } from "react";
import { toast } from "sonner";

export default function BooksPage() {
  const {
    data: books = [],    // Now this is Book[] directly – no .data needed!
    isLoading,
    isError,
  } = useGetBooksQuery();

  const [deleteBook] = useDeleteBookMutation();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    await deleteBook(id);
    toast.success("Book deleted!");
    setDeleteId(null);
  };

  if (isLoading) return <div className="text-center py-20">Loading books...</div>;
  if (isError) return <div className="text-center py-20 text-red-600">Failed to load books</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">All Books ({books.length})</h1>
        <Link href="/create-book" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          + Add New Book
        </Link>
      </div>

      <div className="bg-white shadow overflow-hidden rounded-lg">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Author</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Genre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ISBN</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Copies</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {books.map((book) => (
              <tr key={book._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 font-medium">{book.title}</td>
                <td className="px-6 py-4 text-gray-600">{book.author}</td>
                <td className="px-6 py-4">{book.genre}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{book.isbn}</td>
                <td className="px-6 py-4 text-center">{book.copies}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${book.available ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {book.available ? "Available" : "Out of Stock"}
                  </span>
                </td>
                <td className="px-6 py-4 space-x-3">
                  <Link href={`/books/${book._id}`} className="text-indigo-600 hover:underline">View</Link>
                  <Link href={`/edit-book/${book._id}`} className="text-green-600 hover:underline">Edit</Link>
                  <button onClick={() => setDeleteId(book._id)} className="text-red-600 hover:underline">Delete</button>
                  {book.available && book.copies > 0 && (
                    <Link href={`/borrow/${book._id}`} className="text-purple-600 hover:underline">Borrow</Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {books.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            No books found. Add your first book!
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl">
            <p className="text-lg mb-6">Delete this book permanently?</p>
            <div className="flex justify-end gap-4">
              <button onClick={() => setDeleteId(null)} className="px-5 py-2 bg-gray-300 rounded hover:bg-gray-400">
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteId)} className="px-5 py-2 bg-red-600 text-white rounded hover:bg-red-700">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}