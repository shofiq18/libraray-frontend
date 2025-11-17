"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetBookQuery } from "@/store/api/booksApi";
import { useBorrowBookMutation } from "@/store/api/borrowsApi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

const schema = z.object({
  quantity: z.coerce.number().min(1),
  dueDate: z.string().min(1),
});

export default function BorrowPage() {
  const params = useParams();
  const id = params.bookId as string;

  const { data: book } = useGetBookQuery(id as string);
  const [borrowBook, { isLoading }] = useBorrowBookMutation();
  const router = useRouter();

  console.log("id", book)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmit = async (data: any) => {
    if (data.quantity > (book?.copies || 0)) {
      toast.error("Not enough copies available");
      return;
    }
    await borrowBook({ book: id, ...data });
    router.push("/borrow-summary");
  };

  if (!book) return <p>Loading...</p>;

  return (
    <div className="max-w-md mx-auto bg-white p-8 shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Borrow: {book.title}</h1>
      <p className="mb-4">Available copies: {book.copies}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label>Quantity</label>
          <input type="number" {...register("quantity")} min="1" max={book.copies} className="w-full border px-3 py-2 rounded" />
          {errors.quantity && <p className="text-red-600 text-sm">Required</p>}
        </div>
        <div>
          <label>Due Date</label>
          <input type="date" {...register("dueDate")} className="w-full border px-3 py-2 rounded" />
          {errors.dueDate && <p className="text-red-600 text-sm">Required</p>}
        </div>
        <button
          type="submit"
          disabled={isLoading || book.copies === 0}
          className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 disabled:bg-gray-400"
        >
          {isLoading ? "Processing..." : "Borrow Book"}
        </button>
      </form>
    </div>
  );
}