/**
 * @file skeleton.tsx
 * @description 로딩 중일 때 표시할 스켈레톤 UI 컴포넌트들
 *
 * 이 컴포넌트들은 데이터 로딩 중에 실제 콘텐츠의 형태를 미리 보여줌으로써
 * 사용자 경험을 향상시킵니다.
 */

import { cn } from "@/lib/utils";

/**
 * 기본 스켈레톤 컴포넌트
 */
interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-gray-200 dark:bg-gray-700",
        className
      )}
    />
  );
}

/**
 * 관광지 카드 스켈레톤
 */
interface TourCardSkeletonProps {
  className?: string;
}

export function TourCardSkeleton({ className }: TourCardSkeletonProps) {
  return (
    <div className={cn("border rounded-lg p-4 space-y-3", className)}>
      {/* 이미지 영역 */}
      <Skeleton className="w-full h-48 rounded-md" />

      {/* 제목 */}
      <Skeleton className="h-6 w-3/4" />

      {/* 주소 */}
      <Skeleton className="h-4 w-full" />

      {/* 타입 뱃지 */}
      <Skeleton className="h-5 w-16 rounded-full" />

      {/* 설명 */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}

/**
 * 관광지 목록 스켈레톤 (그리드 형태)
 */
interface TourListSkeletonProps {
  count?: number;
  className?: string;
}

export function TourListSkeleton({ count = 6, className }: TourListSkeletonProps) {
  return (
    <div className={cn(
      "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
      className
    )}>
      {Array.from({ length: count }).map((_, index) => (
        <TourCardSkeleton key={index} />
      ))}
    </div>
  );
}

/**
 * 관광지 상세 페이지 스켈레톤
 */
interface TourDetailSkeletonProps {
  className?: string;
}

export function TourDetailSkeleton({ className }: TourDetailSkeletonProps) {
  return (
    <div className={cn("space-y-6", className)}>
      {/* 헤더 영역 */}
      <div className="space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-4 w-full max-w-md" />
      </div>

      {/* 이미지 갤러리 */}
      <Skeleton className="w-full h-64 rounded-lg" />

      {/* 정보 섹션들 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Skeleton className="h-6 w-32" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>

        <div className="space-y-4">
          <Skeleton className="h-6 w-32" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </div>

      {/* 지도 영역 */}
      <Skeleton className="w-full h-64 rounded-lg" />
    </div>
  );
}

/**
 * 검색 결과 스켈레톤
 */
interface SearchSkeletonProps {
  className?: string;
}

export function SearchSkeleton({ className }: SearchSkeletonProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {/* 검색창 */}
      <Skeleton className="h-12 w-full rounded-lg" />

      {/* 필터 영역 */}
      <div className="flex gap-4">
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
        <Skeleton className="h-10 w-32" />
      </div>

      {/* 결과 목록 */}
      <TourListSkeleton count={8} />
    </div>
  );
}
