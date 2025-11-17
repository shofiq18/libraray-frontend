// app/components/BookForm.tsx
"use client";

import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

const genres = [
  "Fiction",
  "Non-Fiction",
  "Science",
  "History",
  "Biography",
  "Fantasy",
] as const;

const bookSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author is required"),
  genre: z.enum(genres).refine((val) => val !== undefined, {
    message: "Please select a genre",
  }),
  isbn: z.string().min(1, "ISBN is required"),
  description: z.string().optional(),
  copies: z.coerce
    .number({ message: "Must be a number" })
    .min(0, "Copies must be 0 or more"),
});

type BookFormData = z.infer<typeof bookSchema>;

interface Props {
  defaultValues?: Partial<BookFormData>;
  onSubmit: (data: BookFormData) => Promise<void>;
}

export default function BookForm({ defaultValues, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookFormData>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      title: "",
      author: "",
      genre: "" as unknown as typeof genres[number],
      isbn: "",
      description: "",
      copies: 0,
      ...defaultValues,
    },
  });

  const onValidSubmit: SubmitHandler<BookFormData> = async (data) => {
    try {
      await onSubmit(data);
      toast.success(defaultValues ? "Book updated successfully!" : "Book added successfully!");
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      toast.error("Failed to save book");
    }
  };

  return (
    <form onSubmit={handleSubmit(onValidSubmit)} className="space-y-6 bg-white p-8 shadow-lg rounded-xl">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
          <input
            {...register("title")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g. The Great Gatsby"
          />
          {errors.title && <p className="text-red-600 text-sm mt-1">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Author</label>
          <input
            {...register("author")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g. F. Scott Fitzgerald"
          />
          {errors.author && <p className="text-red-600 text-sm mt-1">{errors.author.message}</p>}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Genre</label>
          <select
            {...register("genre")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select genre...</option>
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          {errors.genre && <p className="text-red-600 text-sm mt-1">{errors.genre.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">ISBN</label>
          <input
            {...register("isbn")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="978-3-16-148410-0"
          />
          {errors.isbn && <p className="text-red-600 text-sm mt-1">{errors.isbn.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Description (Optional)</label>
        <textarea
          {...register("description")}
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="A brief description of the book..."
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Total Copies</label>
          <input
            type="number"
            {...register("copies")}
            min="0"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.copies && <p className="text-red-600 text-sm mt-1">{errors.copies.message}</p>}
        </div>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-linear-to-r from-blue-600 to-blue-700 text-white font-bold py-3 px-6 rounded-lg hover:from-blue-700 hover:to-blue-800 transition duration-200 shadow-lg disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : defaultValues ? "Update Book" : "Add New Book"}
        </button>
      </div>
    </form>
  );
}