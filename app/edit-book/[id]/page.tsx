"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetBookQuery, useUpdateBookMutation } from "@/store/api/booksApi";
import BookForm from "@/app/components/bookForm";


export default function EditBookPage() {
   const params = useParams();
  const { data: book, isLoading } = useGetBookQuery(params.id as string);
  const [updateBook] = useUpdateBookMutation();
  const router = useRouter();

  if (isLoading) return <div className="text-center">Loading...</div>;
  if (!book) return <div>Book not found</div>;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmit = async (data: any) => {
    await updateBook({ id: params.id as string, body: data }).unwrap();
    router.push("/books");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Edit Book</h1>
      <BookForm defaultValues={book} onSubmit={onSubmit} />
    </div>
  );
}