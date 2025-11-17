// store/api/booksApi.ts
import { api } from "./api";

export interface Book {
  _id: string;
  title: string;
  author: string;
  genre: "Fiction" | "Non-Fiction" | "Science" | "History" | "Biography" | "Fantasy";
  isbn: string;
  description?: string;
  copies: number;
  available: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Define the full response shape from backend
interface BooksApiResponse {
  success: boolean;
  message: string;
  data: Book[];
}

export const booksApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getBooks: builder.query<Book[], void>({
      query: () => "/books",
      providesTags: ["Books"],
      // THIS LINE IS THE MAGIC – extracts .data automatically
      transformResponse: (response: BooksApiResponse) => response.data,
    }),

    getBook: builder.query<Book, string>({
      query: (id) => `/books/${id}`,
      providesTags: (result, error, id) => [{ type: "Books", id }],
      // Also handle single book response if wrapped
      transformResponse: (response: { data: Book }) => response.data,
    }),

    addBook: builder.mutation<Book, Partial<Book>>({
      query: (body) => ({
        url: "/books",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Books"],
    }),

    updateBook: builder.mutation<Book, { id: string; body: Partial<Book> }>({
      query: ({ id, body }) => ({
        url: `/books/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "Books", id }, "Books"],
    }),

    deleteBook: builder.mutation<void, string>({
      query: (id) => ({
        url: `/books/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Books"],
    }),
  }),
});

export const {
  useGetBooksQuery,
  useGetBookQuery,
  useAddBookMutation,
  useUpdateBookMutation,
  useDeleteBookMutation,
} = booksApi;