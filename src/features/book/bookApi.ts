import { BookSearchParams, BookSearchResponse } from "./types";
import { ApiError, NetworkError } from "../../shared/errors/ApiError";

const KAKAO_API_KEY = process.env.REACT_APP_KAKAO_API_KEY;
const BASE_URL = process.env.REACT_APP_KAKAO_API_URL;

export const searchBooks = async (params: BookSearchParams): Promise<BookSearchResponse> => {
  const searchParams = new URLSearchParams();
  searchParams.append("query", params.query);

  if (params.sort) searchParams.append("sort", params.sort);
  if (params.page) searchParams.append("page", params.page.toString());
  if (params.size) searchParams.append("size", params.size.toString());
  if (params.target) searchParams.append("target", params.target);

  try {
    const response = await fetch(`${BASE_URL}?${searchParams.toString()}`, {
      headers: {
        Authorization: `KakaoAK ${KAKAO_API_KEY}`,
      },
    });

    if (!response.ok) {
      throw new ApiError(response.status);
    }

    return response.json();
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error instanceof TypeError) {
      throw new NetworkError();
    }
    throw error;
  }
};
