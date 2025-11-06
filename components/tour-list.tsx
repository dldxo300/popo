/**
 * @file tour-list.tsx
 * @description 관광지 목록 컴포넌트
 *
 * 관광지들을 그리드 형태로 표시하고 페이지네이션을 제공하는 컴포넌트입니다.
 * API로부터 받은 데이터와 메타 정보를 기반으로 렌더링합니다.
 *
 * @dependencies
 * - lib/types/tour.ts: TourItem
 * - components/tour-card.tsx: TourCard
 * - components/common/skeleton.tsx: TourListSkeleton
 * - components/common/error.tsx: NoTourData
 */

import { TourItem } from "@/lib/types/tour";
import { TourCard } from "./tour-card";
import { TourListSkeleton } from "./common/skeleton";
import { NoTourData } from "./common/error";
import { TourPagination } from "./tour-pagination";

interface TourListProps {
  tours: TourItem[];
  totalCount: number;
  pageNo: number;
  rowsPerPage: number;
  loading?: boolean;
  error?: string | Error;
  className?: string;
}

export function TourList({
  tours,
  totalCount,
  pageNo,
  rowsPerPage,
  loading = false,
  error,
  className,
}: TourListProps) {
  console.group("📋 TourList 렌더링");
  console.log("목록 데이터:", {
    renderedCount: tours.length,
    totalCount,
    loading,
    hasError: !!error,
  });

  // 로딩 상태
  if (loading) {
    console.log("로딩 중 - 스켈레톤 표시");
    return <TourListSkeleton className={className} />;
  }

  // 에러 상태
  if (error) {
    console.error("에러 발생:", error);
    return (
      <NoTourData
        title="관광지 정보를 불러올 수 없습니다"
        message="잠시 후 다시 시도해주세요."
        className={className}
      />
    );
  }

  // 데이터 없음
  if (!tours || tours.length === 0) {
    console.log("데이터 없음");
    return (
      <NoTourData
        title="표시할 관광지가 없습니다"
        message="다른 검색 조건으로 시도해보세요."
        className={className}
      />
    );
  }

  // 정상 렌더링
  console.log("관광지 목록 렌더링 시작");
  const totalPages = Math.max(1, Math.ceil(totalCount / rowsPerPage));

  const content = (
    <div className="space-y-8">
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 ${className || ""}`}>
        {tours.map((tour) => (
          <TourCard key={tour.contentid} tour={tour} />
        ))}
      </div>

      {totalPages > 1 && (
        <TourPagination
          totalCount={totalCount}
          currentPage={pageNo}
          rowsPerPage={rowsPerPage}
        />
      )}
    </div>
  );

  console.groupEnd();
  return content;
}
