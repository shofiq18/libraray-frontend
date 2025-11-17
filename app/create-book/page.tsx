"use client";

import { useRouter } from "next/navigation";
import { useAddBookMutation } from "@/store/api/booksApi";
import BookForm from "../components/bookForm";


export default function CreateBookPage() {
  const [addBook] = useAddBookMutation();
  const router = useRouter();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onSubmit = async (data: any) => {
    await addBook(data).unwrap();
    router.push("/books");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Add New Book</h1>
      <BookForm onSubmit={onSubmit} />
    </div>
  );
}