import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-2xl font-bold">
            Library
          </Link>
          <div className="flex space-x-8">
            <Link href="/books" className="hover:text-blue-200">All Books</Link>
            <Link href="/create-book" className="hover:text-blue-200">Add Book</Link>
            <Link href="/borrow-summary" className="hover:text-blue-200">Borrow Summary</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}