
"use client";

import { useGetBorrowSummaryQuery } from "@/store/api/borrowsApi";


export default function BorrowSummaryPage() {
  const { data: summary = [] , isLoading } = useGetBorrowSummaryQuery();
  
  console.log("boorrrow", summary)

  if (isLoading) return <p className="text-center">Loading summary...</p>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Borrow Summary</h1>

      {summary.length === 0 ? (
        <p className="text-center text-gray-500">No books borrowed yet.</p>
      ) : (
        <div className="bg-white shadow overflow-hidden rounded-lg">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Book Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ISBN</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Borrowed</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {summary.map((item) => (
                <tr key={item.isbn}>
                  <td className="px-6 py-4">{item.book?.title}</td>
                  <td className="px-6 py-4">{item.book?.isbn}</td>
                  <td className="px-6 py-4 font-semibold">{item.totalQuantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}