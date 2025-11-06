export type TourArrangeOption = "C" | "D" | "A" | "B";

export interface TourQueryState {
  keyword?: string;
  areaCode?: string;
  contentTypeId?: string;
  arrange?: TourArrangeOption | "";
  pageNo?: number;
}

export interface TourApiRequest {
  api: "areaBasedList2" | "searchKeyword2";
  params: Record<string, string | number>;
}

const PAGE_DEFAULT = 1;
const ROWS_DEFAULT = 20;
const DEFAULT_CONTENT_TYPE = "12";
const DEFAULT_ARRANGE: TourArrangeOption = "C"; // 최신순 (modifiedtime 내림차순)

/**
 * URLSearchParams를 기반으로 새로운 검색 상태를 생성합니다.
 */
export function buildUpdatedSearchParams(
  baseParams: URLSearchParams,
  updates: Partial<TourQueryState>
): URLSearchParams {
  const nextParams = new URLSearchParams(baseParams.toString());
  let shouldResetPage = false;

  const applyParam = (key: string, value: string | undefined) => {
    const trimmed = value?.trim();

    if (!trimmed) {
      if (nextParams.has(key)) {
        nextParams.delete(key);
        shouldResetPage = key !== "pageNo";
      }
      return;
    }

    const current = nextParams.get(key);
    if (current !== trimmed) {
      nextParams.set(key, trimmed);
      if (key !== "pageNo") {
        shouldResetPage = true;
      }
    }
  };

  if (updates.keyword !== undefined) {
    applyParam("keyword", updates.keyword);
  }

  if (updates.areaCode !== undefined) {
    applyParam("areaCode", updates.areaCode);
  }

  if (updates.contentTypeId !== undefined) {
    applyParam("contentTypeId", updates.contentTypeId);
  }

  if (updates.arrange !== undefined) {
    applyParam("arrange", updates.arrange ?? "");
  }

  if (updates.pageNo !== undefined) {
    const pageValue = Math.max(PAGE_DEFAULT, updates.pageNo);
    applyParam("pageNo", pageValue.toString());
    shouldResetPage = false; // 명시적으로 페이지가 설정된 경우 초기화하지 않음
  }

  if (shouldResetPage) {
    nextParams.set("pageNo", PAGE_DEFAULT.toString());
  } else if (!nextParams.get("pageNo")) {
    nextParams.set("pageNo", PAGE_DEFAULT.toString());
  }

  return nextParams;
}

/**
 * URLSearchParams를 상태 객체로 변환합니다.
 */
export function parseTourQueryState(params: URLSearchParams): TourQueryState {
  const pageNo = Number(params.get("pageNo") || PAGE_DEFAULT);

  return {
    keyword: params.get("keyword") || undefined,
    areaCode: params.get("areaCode") || undefined,
    contentTypeId: params.has("contentTypeId") ? params.get("contentTypeId") || "" : undefined,
    arrange: (params.get("arrange") as TourArrangeOption | "") || undefined,
    pageNo: Number.isFinite(pageNo) && pageNo > 0 ? pageNo : PAGE_DEFAULT,
  };
}

/**
 * 관광지 목록 API 호출에 필요한 정보를 구성합니다.
 */
export function deriveTourApiRequest(state: TourQueryState): TourApiRequest {
  const keyword = state.keyword?.trim();
  const contentTypeRaw = state.contentTypeId?.trim();
  const isAllContentType = contentTypeRaw === "all";
  const contentType = !isAllContentType ? contentTypeRaw : undefined;
  const areaCode = state.areaCode?.trim();
  const arrange = state.arrange && state.arrange !== "" ? state.arrange : DEFAULT_ARRANGE;
  const pageNo = state.pageNo ?? PAGE_DEFAULT;

  const params: Record<string, string | number> = {
    numOfRows: ROWS_DEFAULT,
    pageNo,
    arrange,
  };

  if (areaCode) {
    params.areaCode = areaCode;
  }

  if (keyword) {
    params.keyword = keyword;
  }

  if (contentType) {
    params.contentTypeId = contentType;
  }

  if (!keyword && !contentType && !isAllContentType) {
    params.contentTypeId = DEFAULT_CONTENT_TYPE;
  }

  const api: TourApiRequest["api"] = keyword ? "searchKeyword2" : "areaBasedList2";

  return { api, params };
}

