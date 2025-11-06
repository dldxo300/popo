/**
 * @file tour-filters.tsx
 * @description 관광지 필터 컴포넌트
 *
 * 지역과 관광 타입으로 관광지를 필터링할 수 있는 컴포넌트입니다.
 * URL 파라미터를 통해 필터 상태를 관리합니다.
 *
 * @dependencies
 * - lib/types/tour.ts: AreaCodeItem, CONTENT_TYPE_MAP
 * - lib/tour/query.ts: buildUpdatedSearchParams
 * - lucide-react: 아이콘
 */

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { MapPin, Filter, RotateCcw, ArrowDownUp } from "lucide-react";
import { AreaCodeItem, CONTENT_TYPE_MAP } from "@/lib/types/tour";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  buildUpdatedSearchParams,
  type TourArrangeOption,
  type TourQueryState,
} from "@/lib/tour/query";

/**
 * 관광 타입 옵션들
 */
const CONTENT_TYPE_OPTIONS = [
  { value: "all", label: "전체" },
  { value: "12", label: CONTENT_TYPE_MAP[12] },
  { value: "14", label: CONTENT_TYPE_MAP[14] },
  { value: "15", label: CONTENT_TYPE_MAP[15] },
  { value: "25", label: CONTENT_TYPE_MAP[25] },
  { value: "28", label: CONTENT_TYPE_MAP[28] },
  { value: "32", label: CONTENT_TYPE_MAP[32] },
  { value: "38", label: CONTENT_TYPE_MAP[38] },
  { value: "39", label: CONTENT_TYPE_MAP[39] },
] as const;

/**
 * 필터 컴포넌트 Props
 */
interface TourFiltersProps {
  areaCodes: AreaCodeItem[];
  totalCount?: number;
  className?: string;
}

/**
 * 관광지 필터 컴포넌트
 */
export function TourFilters({ areaCodes, totalCount = 0, className }: TourFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  console.group("🔍 TourFilters 렌더링");
  console.log("현재 URL 파라미터:", Object.fromEntries(searchParams.entries()));

  // 현재 선택된 필터 값들
  const currentAreaCode = searchParams.get("areaCode") || "";
  const currentContentTypeId = searchParams.get("contentTypeId") || "12";
  const currentArrange = searchParams.get("arrange") || "C";

  // 필터가 적용되었는지 확인
  const hasActiveFilters =
    searchParams.has("areaCode") || searchParams.has("contentTypeId") || searchParams.has("keyword");

  console.log("활성 필터:", {
    areaCode: currentAreaCode,
    contentTypeId: currentContentTypeId,
    arrange: currentArrange,
    hasActiveFilters,
  });

  const navigateWithUpdates = (updates: Partial<TourQueryState>) => {
    const nextParams = buildUpdatedSearchParams(new URLSearchParams(searchParams.toString()), updates);
    const queryString = nextParams.toString();
    const url = queryString ? `/?${queryString}` : "/";
    console.log("이동할 URL:", url);
    router.push(url);
  };

  /**
   * 필터 변경 핸들러
   */
  const handleResetFilters = () => {
    console.log("필터 초기화");
    navigateWithUpdates({
      areaCode: "",
      contentTypeId: "",
      arrange: "C",
      pageNo: 1,
    });
  };

  console.groupEnd();

  return (
    <div className={cn(
      "bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm",
      className
    )}>
      {/* 필터 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            필터
          </h3>
          {hasActiveFilters && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              필터 적용됨
            </span>
          )}
        </div>

        {/* 필터 초기화 버튼 */}
        {hasActiveFilters && (
          <Button
            onClick={handleResetFilters}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            초기화
          </Button>
        )}
      </div>

      {/* 필터 컨트롤 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 지역 필터 */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            <MapPin className="w-4 h-4" />
            지역
          </label>
          <select
            value={currentAreaCode}
            onChange={(e) => navigateWithUpdates({ areaCode: e.target.value })}
            className={cn(
              "w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg",
              "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100",
              "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
              "transition-colors duration-200"
            )}
          >
            <option value="">전체</option>
            {areaCodes.map((area) => (
              <option key={area.code} value={area.code}>
                {area.name}
              </option>
            ))}
          </select>
        </div>

        {/* 관광 타입 필터 */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            <Filter className="w-4 h-4" />
            관광 타입
          </label>
          <select
            value={currentContentTypeId}
            onChange={(e) => navigateWithUpdates({ contentTypeId: e.target.value })}
            className={cn(
              "w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg",
              "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100",
              "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
              "transition-colors duration-200"
            )}
          >
            {CONTENT_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* 정렬 옵션 */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            <ArrowDownUp className="w-4 h-4" />
            정렬
          </label>
          <select
            value={currentArrange}
            onChange={(e) => navigateWithUpdates({ arrange: e.target.value as TourArrangeOption })}
            className={cn(
              "w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg",
              "bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100",
              "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500",
              "transition-colors duration-200"
            )}
          >
            <option value="C">최신순</option>
            <option value="A">이름순</option>
          </select>
        </div>
      </div>

      {/* 모바일에서는 필터 요약 표시 */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 md:hidden">
        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>
            {currentAreaCode && areaCodes.find(a => a.code === currentAreaCode)?.name}
            {currentAreaCode && currentContentTypeId && " · "}
            {currentContentTypeId && CONTENT_TYPE_OPTIONS.find(t => t.value === currentContentTypeId)?.label}
            {!currentAreaCode && !currentContentTypeId && "모든 관광지"}
          </span>
          <span className="text-xs text-blue-600 dark:text-blue-300">총 {totalCount}개</span>
        </div>
      </div>
    </div>
  );
}
