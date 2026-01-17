import { QueryClient, QueryClientProvider, QueryCache } from "@tanstack/react-query";
import { ReactNode } from "react";
import { ApiError, NetworkError } from "../../shared/errors/ApiError";

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      // 전역 에러 로깅
      if (error instanceof ApiError) {
        console.error(`[API Error] Status: ${error.status}, Message: ${error.message}`);
      } else if (error instanceof NetworkError) {
        console.error(`[Network Error] ${error.message}`);
      } else {
        console.error(`[Unknown Error]`, error);
      }
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5분간 fresh 상태 유지
      gcTime: 1000 * 60 * 10, // 10분간 캐시 유지
      retry: (failureCount, error) => {
        // 클라이언트 에러(4xx)는 재시도하지 않음
        if (error instanceof ApiError && error.isClientError) {
          return false;
        }
        // 서버 에러(5xx)나 네트워크 에러는 1회 재시도
        return failureCount < 1;
      },
      refetchOnWindowFocus: false, // 창 포커스 시 자동 리페치 비활성화
    },
  },
});

interface QueryProviderProps {
  children: ReactNode;
}

export const QueryProvider = ({ children }: QueryProviderProps) => {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};
