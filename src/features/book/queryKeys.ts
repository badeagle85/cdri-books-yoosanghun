import { BookSearchParams } from "./types";

export const queryKeys = {
  books: {
    all: ["books"] as const,
    search: (params: BookSearchParams) => ["books", "search", params] as const,
  },
};
