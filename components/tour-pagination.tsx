/**
 * @file tour-pagination.tsx
 * @description 관광지 목록 페이지네이션 컴포넌트
 *
 * 검색 파라미터를 유지한 채 페이지 이동을 처리합니다.
 * URLSearchParams를 기반으로 안전하게 페이지 번호를 업데이트합니다.
 */

"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { buildUpdatedSearchParams } from "@/lib/tour/query";

interface TourPaginationProps {
  totalCount: number;
  currentPage: number;
  rowsPerPage: number;
}

export function TourPagination({ totalCount, currentPage, rowsPerPage }: TourPaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const totalPages = Math.max(1, Math.ceil(totalCount / rowsPerPage));

  console.group("🧭 TourPagination 렌더링");
  console.log("현재 페이지:", currentPage, "총 페이지:", totalPages);

  const pages = useMemo(() => {
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + 4);
    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
  }, [currentPage, totalPages]);

  const goToPage = (page: number) => {
    console.log("페이지 이동 요청:", page);
    const updatedParams = buildUpdatedSearchParams(new URLSearchParams(searchParams.toString()), {
      pageNo: page,
    });
    const queryString = updatedParams.toString();
    const url = queryString ? `/?${queryString}` : "/";
    router.push(url);
  };

  console.groupEnd();

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-sm text-gray-600 dark:text-gray-400">
        총 <span className="font-semibold text-gray-900 dark:text-gray-100">{totalCount}</span>건 /
        페이지 <span className="font-semibold text-gray-900 dark:text-gray-100">{currentPage}</span>/{totalPages}
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => goToPage(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
        >
          이전
        </Button>

        {pages.map((page) => (
          <Button
            key={page}
            variant={page === currentPage ? "default" : "outline"}
            size="sm"
            onClick={() => goToPage(page)}
          >
            {page}
          </Button>
        ))}

        <Button
          variant="outline"
          size="sm"
          onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
        >
          다음
        </Button>
      </div>
    </div>
  );
}

