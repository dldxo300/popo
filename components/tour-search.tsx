/**
 * @file tour-search.tsx
 * @description 관광지 검색 컴포넌트
 *
 * 키워드로 관광지를 검색할 수 있는 컴포넌트입니다.
 * URL 파라미터를 통해 검색 상태를 관리합니다.
 *
 * @dependencies
 * - next/navigation: useRouter, useSearchParams
 * - components/ui/input.tsx: Input 컴포넌트
 * - components/ui/button.tsx: Button 컴포넌트
 * - lucide-react: 아이콘
 */

"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { buildUpdatedSearchParams } from "@/lib/tour/query";

/**
 * 검색 컴포넌트 Props
 */
interface TourSearchProps {
  className?: string;
  placeholder?: string;
}

/**
 * 관광지 검색 컴포넌트
 */
export function TourSearch({ className, placeholder = "관광지명, 주소, 설명 검색..." }: TourSearchProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 현재 검색어
  const currentKeyword = searchParams.get("keyword") || "";

  // 컴포넌트 내부 상태
  const [inputValue, setInputValue] = useState(currentKeyword);
  const [isSearching, setIsSearching] = useState(false);

  console.group("🔎 TourSearch 렌더링");
  console.log("현재 검색어:", currentKeyword);
  console.log("인풋 값:", inputValue);

  // URL 파라미터가 변경되면 인풋 값 동기화
  useEffect(() => {
    setInputValue(currentKeyword);
  }, [currentKeyword]);

  /**
   * 검색 실행 함수
   */
  const performSearch = (keyword: string) => {
    console.log("검색 실행:", keyword);

    if (isSearching) return; // 중복 검색 방지

    setIsSearching(true);

    try {
      const params = buildUpdatedSearchParams(
        new URLSearchParams(searchParams.toString()),
        { keyword }
      );

      const queryString = params.toString();
      const url = queryString ? `/?${queryString}` : "/";

      console.log("검색 URL:", url);
      router.push(url);
    } catch (error) {
      console.error("검색 실행 실패:", error);
    } finally {
      setIsSearching(false);
    }
  };

  /**
   * 검색어 입력 핸들러
   */
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  /**
   * 엔터 키 검색 핸들러
   */
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      performSearch(inputValue);
    }
  };

  /**
   * 검색 버튼 클릭 핸들러
   */
  const handleSearchClick = () => {
    performSearch(inputValue);
  };

  /**
   * 검색어 초기화 핸들러
   */
  const handleClearSearch = () => {
    console.log("검색어 초기화");
    setInputValue("");
    const params = buildUpdatedSearchParams(new URLSearchParams(searchParams.toString()), {
      keyword: "",
    });
    const queryString = params.toString();
    const url = queryString ? `/?${queryString}` : "/";
    router.push(url);
  };

  console.groupEnd();

  return (
    <div className={cn("relative", className)}>
      {/* 검색 입력 영역 */}
      <div className="relative">
        <Input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          disabled={isSearching}
          className={cn(
            "pr-24 pl-4 py-3 text-base border-2 border-gray-200 dark:border-gray-700",
            "focus:border-blue-500 dark:focus:border-blue-400",
            "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100",
            "placeholder:text-gray-500 dark:placeholder:text-gray-400",
            "rounded-xl shadow-sm",
            "transition-all duration-200",
            isSearching && "opacity-75"
          )}
        />

        {/* 검색 버튼 */}
        <Button
          onClick={handleSearchClick}
          disabled={isSearching || !inputValue.trim()}
          size="sm"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-8 px-3 gap-1.5"
        >
          {isSearching ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">검색</span>
        </Button>

        {/* 검색어 초기화 버튼 */}
        {inputValue && !isSearching && (
          <Button
            onClick={handleClearSearch}
            variant="ghost"
            size="sm"
            className="absolute right-16 top-1/2 -translate-y-1/2 h-8 w-8 p-0 hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <X className="w-4 h-4" />
            <span className="sr-only">검색어 초기화</span>
          </Button>
        )}
      </div>

      {/* 검색 상태 표시 */}
      {currentKeyword && (
        <div className="mt-2 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Search className="w-4 h-4" />
          <span>
            "<strong className="text-gray-900 dark:text-gray-100">{currentKeyword}</strong>" 검색 결과
          </span>
        </div>
      )}

      {/* 모바일에서는 간단한 도움말 */}
      <div className="mt-2 text-xs text-gray-500 dark:text-gray-500 md:hidden">
        엔터 키로 검색하거나 검색 버튼을 눌러주세요
      </div>
    </div>
  );
}
