import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// Change this to your actual backend URL
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ["Books", "Borrows"],
  endpoints: () => ({}),
});