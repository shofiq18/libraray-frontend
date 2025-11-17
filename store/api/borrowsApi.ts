import { api } from "./api";
import { toast } from "sonner";

export interface BorrowPayload {
  bookId: string;
  quantity: number;
  dueDate: string;
}

export interface BorrowSummary {
  isbn: string;
  book:{
 title: string;
  isbn: string;
  }
 
  totalQuantity: number;
}
interface BooksApiResponse {
  success: boolean;
  message: string;
  data: BorrowSummary[];
}

export const borrowsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    borrowBook: builder.mutation<void, BorrowPayload>({
      query: (body) => ({
        url: "/borrow",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Books", "Borrows"],
      onQueryStarted: async (arg, { queryFulfilled }) => {
        try {
          await queryFulfilled;
          toast.success("Book borrowed successfully!");
        } catch {
          toast.error("Failed to borrow book");
        }
      },
    }),
    getBorrowSummary: builder.query<BorrowSummary[], void>({
      query: () => "/borrow",
      providesTags: ["Borrows"],
       // THIS LINE IS THE MAGIC – extracts .data automatically
      transformResponse: (response: BooksApiResponse) => response.data,
    }),
  }),
});

export const { useBorrowBookMutation, useGetBorrowSummaryQuery } = borrowsApi;