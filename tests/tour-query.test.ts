import { describe, expect, it } from "vitest";
import {
  buildUpdatedSearchParams,
  deriveTourApiRequest,
  type TourQueryState,
} from "@/lib/tour/query";

describe("buildUpdatedSearchParams", () => {
  it("키워드를 유지한 채 지역 코드를 변경한다", () => {
    const baseParams = new URLSearchParams({ keyword: "서울", contentTypeId: "12" });

    const updated = buildUpdatedSearchParams(baseParams, {
      areaCode: "1",
    });

    expect(updated.get("keyword")).toBe("서울");
    expect(updated.get("contentTypeId")).toBe("12");
    expect(updated.get("areaCode")).toBe("1");
  });

  it("빈 값으로 전달된 필터는 제거하고 페이지 번호를 초기화한다", () => {
    const baseParams = new URLSearchParams({
      keyword: "부산",
      contentTypeId: "28",
      pageNo: "3",
    });

    const updated = buildUpdatedSearchParams(baseParams, {
      contentTypeId: "",
    });

    expect(updated.get("contentTypeId")).toBeNull();
    expect(updated.get("pageNo")).toBe("1");
  });

  it("정렬 순서를 변경하면 다른 파라미터는 유지한다", () => {
    const baseParams = new URLSearchParams({ keyword: "제주", areaCode: "39" });

    const updated = buildUpdatedSearchParams(baseParams, {
      arrange: "QA",
    });

    expect(updated.get("keyword")).toBe("제주");
    expect(updated.get("areaCode")).toBe("39");
    expect(updated.get("arrange")).toBe("QA");
  });
});

describe("deriveTourApiRequest", () => {
  it("키워드가 있으면 searchKeyword2 API를 사용한다", () => {
    const state: TourQueryState = {
      keyword: "서울",
      pageNo: 1,
    };

    const result = deriveTourApiRequest(state);

    expect(result.api).toBe("searchKeyword2");
    expect(result.params.keyword).toBe("서울");
    expect(result.params.contentTypeId).toBeUndefined();
  });

  it("키워드가 없으면 areaBasedList2 API를 사용하고 관광 타입 기본값을 적용한다", () => {
    const result = deriveTourApiRequest({ pageNo: 2 });

    expect(result.api).toBe("areaBasedList2");
    expect(result.params.contentTypeId).toBe("12");
    expect(result.params.pageNo).toBe(2);
    expect(result.params.arrange).toBe("C");
  });

  it("전체 타입 선택 시 contentTypeId를 생략한다", () => {
    const result = deriveTourApiRequest({ contentTypeId: "all", pageNo: 1 });

    expect(result.params.contentTypeId).toBeUndefined();
  });

  it("타입을 지정하지 않으면 기본값으로 관광지(12)를 사용한다", () => {
    const result = deriveTourApiRequest({ pageNo: 1 });

    expect(result.params.contentTypeId).toBe("12");
  });

  it("정렬 순서를 그대로 전달한다", () => {
    const result = deriveTourApiRequest({ arrange: "A", pageNo: 1 });

    expect(result.params.arrange).toBe("A");
  });
});

