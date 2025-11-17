"use client";

import { useGetBookQuery } from "@/store/api/booksApi";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function BookDetail() {
  const params = useParams();

  const { data: book, isLoading } = useGetBookQuery(params.id as string);

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (!book) return <p>Book not found</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white shadow rounded-lg p-8">
      <h1 className="text-3xl font-bold mb-4">{book.title}</h1>
      <div className="space-y-3 text-lg">
        <p><strong>Author:</strong> {book.author}</p>
        <p><strong>Genre:</strong> {book.genre}</p>
        <p><strong>ISBN:</strong> {book.isbn}</p>
        <p><strong>Description:</strong> {book.description || "—"}</p>
        <p><strong>Copies:</strong> {book.copies}</p>
        <p><strong>Available:</strong> {book.available ? "Yes" : "No"}</p>
      </div>
      <div className="mt-8">
        <Link href="/books" className="text-blue-600 hover:underline">← Back to list</Link>
      </div>
    </div>
  );
}