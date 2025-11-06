/**
 * @file page.tsx
 * @description My Trip 홈페이지 - 관광지 목록 표시
 *
 * 이 페이지는 사용자가 전국의 관광지를 검색하고 목록으로 확인할 수 있는
 * 메인 페이지입니다.
 *
 * @dependencies
 * - 관광지 목록 API (areaBasedList2)
 * - TourList 컴포넌트
 * - TourCard 컴포넌트
 */

import { TourList } from "@/components/tour-list";
import { APIError } from "@/components/common/error";
import { TourFilters } from "@/components/tour-filters";
import { TourSearch } from "@/components/tour-search";
import { TourItem, AreaCodeItem } from "@/lib/types/tour";
import {
  deriveTourApiRequest,
  parseTourQueryState,
  type TourQueryState,
} from "@/lib/tour/query";

interface TourListResult {
  items: TourItem[];
  totalCount: number;
  pageNo: number;
  rowsPerPage: number;
}

/**
 * API 호출에 사용할 베이스 URL을 계산합니다.
 */
function getBaseUrl() {
  const envUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.BASE_URL;

  if (envUrl) {
    const normalizedUrl = envUrl.startsWith("http://") || envUrl.startsWith("https://")
      ? envUrl
      : `https://${envUrl}`;

    return normalizedUrl.endsWith("/") ? normalizedUrl : `${normalizedUrl}/`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  const protocol = process.env.NODE_ENV === "production" ? "https" : "http";
  const host = process.env.HOST || "localhost";
  const port = process.env.PORT || "3000";

  return `${protocol}://${host}:${port}`;
}

/**
 * 지역코드 목록을 가져오는 함수
 */
async function fetchAreaCodes(): Promise<AreaCodeItem[]> {
  console.group("🌍 지역코드 API 호출");
  console.log("areaCode2 API 호출 시작");

  try {
    const params = new URLSearchParams({
      api: "areaCode2",
      numOfRows: "20", // 시/도 개수 (현재 17개)
      pageNo: "1",
    });

    const apiUrl = `/api/tour?${params}`;
    const requestUrl = new URL(apiUrl, getBaseUrl());
    console.log("API URL:", requestUrl.toString());

    const response = await fetch(requestUrl.toString(), {
      cache: 'force-cache', // 지역코드는 잘 변하지 않으므로 캐싱
    });

    if (!response.ok) {
      throw new Error(`API 호출 실패: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // API 응답 구조 검증
    if (!data.response?.body?.items?.item) {
      console.warn("API 응답에 유효한 지역코드 데이터가 없음:", data);
      return [];
    }

    // 단일 아이템인 경우 배열로 변환
    const items = Array.isArray(data.response.body.items.item)
      ? data.response.body.items.item
      : [data.response.body.items.item];

    console.log(`✅ 지역코드 ${items.length}개 조회 성공`);
    console.groupEnd();

    return items as AreaCodeItem[];
  } catch (error) {
    console.error("❌ 지역코드 조회 실패:", error);
    console.groupEnd();
    throw error;
  }
}

/**
 * 관광지 목록을 가져오는 함수 (필터 및 검색 지원)
 */
async function fetchTours(query: TourQueryState): Promise<TourListResult> {
  console.group("📡 관광지 목록 API 호출");
  console.log("검색 상태:", query);

  try {
    const { api, params } = deriveTourApiRequest(query);
    const searchParams = new URLSearchParams({ api });

    for (const [key, value] of Object.entries(params)) {
      searchParams.set(key, String(value));
    }

    const apiUrl = `/api/tour?${searchParams}`;
    const requestUrl = new URL(apiUrl, getBaseUrl());
    console.log("API URL:", requestUrl.toString());

    const response = await fetch(requestUrl.toString(), {
      cache: 'no-store', // 최신 데이터 확보
    });

    if (!response.ok) {
      throw new Error(`API 호출 실패: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    // API 응답 구조 검증
    if (!data.response?.body?.items?.item) {
      console.warn("API 응답에 유효한 데이터가 없음:", data);
      return {
        items: [],
        totalCount: 0,
        pageNo: query.pageNo ?? 1,
        rowsPerPage: 20,
      };
    }

    // 단일 아이템인 경우 배열로 변환
    const items = Array.isArray(data.response.body.items.item)
      ? data.response.body.items.item
      : [data.response.body.items.item];

    const totalCount = Number(data.response.body.totalCount || items.length);
    const pageNo = Number(data.response.body.pageNo || query.pageNo || 1);
    const rowsPerPage = Number(data.response.body.numOfRows || 20);

    console.log(`✅ 관광지 ${items.length}개 조회 성공 (API: ${api})`);
    console.log("총 개수:", totalCount, "현재 페이지:", pageNo);
    console.groupEnd();

    return {
      items: items as TourItem[],
      totalCount,
      pageNo,
      rowsPerPage,
    };
  } catch (error) {
    console.error("❌ 관광지 목록 조회 실패:", error);
    console.groupEnd();
    throw error;
  }
}

/**
 * 홈페이지 컴포넌트
 */
export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  console.group("🏠 HomePage 렌더링");

  try {
    // URLSearchParams 객체 생성
    const params = await searchParams;
    const urlSearchParams = new URLSearchParams();

    // params를 URLSearchParams로 변환
    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        const stringValue = Array.isArray(value) ? value[0] : value;
        if (stringValue) {
          urlSearchParams.set(key, stringValue);
        }
      }
    });

    console.log("URL 파라미터:", Object.fromEntries(urlSearchParams.entries()));

    // 병렬로 데이터 조회
    const queryState = parseTourQueryState(urlSearchParams);

    const [tourResult, areaCodes] = await Promise.all([
      fetchTours(queryState),
      fetchAreaCodes(),
    ]);

    // 현재 적용된 필터/검색 상태 확인
    const hasFilters = urlSearchParams.get("areaCode") ||
                      urlSearchParams.get("contentTypeId") ||
                      urlSearchParams.get("keyword");

    console.log("페이지 렌더링 완료");
    console.groupEnd();

    return (
      <main className="min-h-[calc(100vh-80px)] py-8">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          {/* 페이지 헤더 */}
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              한국 관광지
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              전국의 아름다운 관광지를 탐색해보세요
            </p>
          </div>

          {/* 검색 영역 */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <TourSearch />
          </div>

          {/* 필터 영역 */}
          <TourFilters areaCodes={areaCodes} totalCount={tourResult.totalCount} />

          {/* 결과 요약 (필터/검색 적용 시) */}
          {hasFilters && (
            <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-2 text-blue-800 dark:text-blue-200">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="font-medium">
                  {tourResult.totalCount}개의 관광지를 찾았습니다
                </span>
              </div>
              {urlSearchParams.get("keyword") && (
                <div className="text-sm text-blue-600 dark:text-blue-300">
                  검색어: "{urlSearchParams.get("keyword")}"
                </div>
              )}
            </div>
          )}

          {/* 관광지 목록 */}
          <TourList
            tours={tourResult.items}
            pageNo={tourResult.pageNo}
            rowsPerPage={tourResult.rowsPerPage}
            totalCount={tourResult.totalCount}
          />
        </div>
      </main>
    );
  } catch (error) {
    console.error("❌ 홈페이지 렌더링 실패:", error);
    console.groupEnd();

    return (
      <main className="min-h-[calc(100vh-80px)] py-8">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          {/* 페이지 헤더 */}
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              한국 관광지
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              전국의 아름다운 관광지를 탐색해보세요
            </p>
          </div>

          {/* 검색 영역 (에러 시에도 표시) */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <TourSearch />
          </div>

          {/* 에러 표시 */}
          <APIError error={error} />
        </div>
      </main>
    );
  }
}
