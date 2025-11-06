/**
 * @file tour.ts
 * @description 한국관광공사 API 관련 타입 정의
 *
 * 이 파일은 My Trip 프로젝트에서 사용하는 관광지 관련 타입들을 정의합니다.
 * 한국관광공사 공공 API의 응답 구조를 기반으로 합니다.
 */

// =====================================================
// 기본 타입 정의
// =====================================================

/** 관광 콘텐츠 타입 ID */
export type ContentTypeId =
  | 12  // 관광지
  | 14  // 문화시설
  | 15  // 축제/행사
  | 25  // 여행코스
  | 28  // 레포츠
  | 32  // 숙박
  | 38  // 쇼핑
  | 39; // 음식점

/** 관광 콘텐츠 타입 이름 */
export type ContentTypeName =
  | '관광지'
  | '문화시설'
  | '축제/행사'
  | '여행코스'
  | '레포츠'
  | '숙박'
  | '쇼핑'
  | '음식점';

/** 지역 코드 */
export type AreaCode =
  | 1   // 서울
  | 2   // 인천
  | 3   // 대전
  | 4   // 대구
  | 5   // 광주
  | 6   // 부산
  | 7   // 울산
  | 8   // 세종특별자치시
  | 31  // 경기도
  | 32  // 강원도
  | 33  // 충청북도
  | 34  // 충청남도
  | 35  // 경상북도
  | 36  // 경상남도
  | 37  // 전라북도
  | 38  // 전라남도
  | 39; // 제주도

/** 지역 이름 */
export type AreaName =
  | '서울'
  | '인천'
  | '대전'
  | '대구'
  | '광주'
  | '부산'
  | '울산'
  | '세종특별자치시'
  | '경기도'
  | '강원도'
  | '충청북도'
  | '충청남도'
  | '경상북도'
  | '경상남도'
  | '전라북도'
  | '전라남도'
  | '제주도';

// =====================================================
// API 응답 타입
// =====================================================

/** API 응답 헤더 */
export interface APIResponseHeader {
  resultCode: string;
  resultMsg: string;
}

/** API 응답 바디 */
export interface APIResponseBody<T> {
  items: {
    item: T | T[];
  };
  numOfRows: number;
  pageNo: number;
  totalCount: number;
}

/** API 응답 전체 구조 */
export interface APIResponse<T> {
  response: {
    header: APIResponseHeader;
    body: APIResponseBody<T>;
  };
}

// =====================================================
// 관광지 목록 타입 (areaBasedList2, searchKeyword2)
// =====================================================

/** 관광지 목록 아이템 */
export interface TourItem {
  addr1: string;           // 주소
  addr2?: string;          // 상세주소
  areacode: string;        // 지역코드
  contentid: string;       // 콘텐츠ID
  contenttypeid: string;   // 콘텐츠타입ID
  title: string;           // 제목
  mapx: string;            // 경도 (KATEC 좌표계)
  mapy: string;            // 위도 (KATEC 좌표계)
  firstimage?: string;     // 대표이미지1
  firstimage2?: string;    // 대표이미지2
  overview?: string;       // 개요 (간단 설명)
  tel?: string;            // 전화번호
  cat1?: string;           // 대분류
  cat2?: string;           // 중분류
  cat3?: string;           // 소분류
  modifiedtime: string;    // 수정일
}

/** 지역코드 아이템 */
export interface AreaCodeItem {
  code: string;      // 지역코드
  name: string;      // 지역명
  rnum: number;      // 일련번호
}

// =====================================================
// 상세정보 타입 (detailCommon2)
// =====================================================

/** 관광지 상세정보 */
export interface TourDetail {
  contentid: string;
  contenttypeid: string;
  title: string;
  addr1: string;
  addr2?: string;
  zipcode?: string;
  tel?: string;
  homepage?: string;
  overview?: string;      // 개요 (긴 설명)
  firstimage?: string;
  firstimage2?: string;
  mapx: string;           // 경도
  mapy: string;           // 위도
}

// =====================================================
// 소개정보 타입 (detailIntro2)
// =====================================================

/** 관광지 소개정보 기본 구조 */
export interface TourIntroBase {
  contentid: string;
  contenttypeid: string;
}

/** 관광지 소개정보 (타입별로 필드가 다름) */
export interface TourIntro extends TourIntroBase {
  // 공통 필드들
  usetime?: string;        // 이용시간
  restdate?: string;       // 휴무일
  infocenter?: string;     // 문의처
  parking?: string;        // 주차 가능
  chkpet?: string;         // 반려동물 동반
  chkbabycarriage?: string; // 유모차 대여

  // 관광지(12) 관련
  chkcreditcard?: string;   // 신용카드 가능
  expguide?: string;        // 체험안내
  accomcount?: string;      // 수용인원

  // 문화시설(14) 관련
  usefee?: string;          // 이용요금
  spendtime?: string;       // 관람소요시간
  discountinfo?: string;    // 할인정보

  // 축제/행사(15) 관련
  eventstartdate?: string;  // 행사시작일
  eventenddate?: string;    // 행사종료일
  playtime?: string;        // 공연시간
  eventplace?: string;      // 행사장소

  // 숙박(32) 관련
  checkintime?: string;     // 입실시간
  checkouttime?: string;    // 퇴실시간
  roomcount?: string;       // 객실수
  reservationurl?: string;  // 예약안내 홈페이지

  // 음식점(39) 관련
  firstmenu?: string;       // 대표메뉴
  treatmenu?: string;       // 취급메뉴
  smoking?: string;         // 금연/흡연
  packing?: string;         // 포장가능

  // 기타 타입별 필드들...
  [key: string]: string | undefined;
}

// =====================================================
// 이미지 타입 (detailImage2)
// =====================================================

/** 관광지 이미지 정보 */
export interface TourImage {
  contentid: string;
  originimgurl?: string;     // 원본이미지
  serialnum?: string;        // 일련번호
  smallimageurl?: string;    // 썸네일이미지
  cpyrhtDivCd?: string;      // 저작권구분코드
  imgname?: string;          // 이미지명
}

// =====================================================
// 애플리케이션 내부 타입
// =====================================================

/** 관광지 카드에 표시할 정보 */
export interface TourCardData {
  contentid: string;
  title: string;
  addr1: string;
  contenttypeid: ContentTypeId;
  firstimage?: string;
  overview?: string;
}

/** 필터 옵션들 */
export interface TourFilters {
  areaCode?: string;        // 지역코드
  sigunguCode?: string;     // 시군구코드
  contentTypeId?: ContentTypeId;
  keyword?: string;
}

/** API 요청 파라미터 */
export interface TourAPIParams {
  areaCode?: string;
  sigunguCode?: string;
  contentTypeId?: ContentTypeId;
  keyword?: string;
  numOfRows?: number;
  pageNo?: number;
}

/** 지도 좌표 (WGS84 변환 후) */
export interface MapCoordinate {
  lat: number;  // 위도
  lng: number;  // 경도
}

/** 관광지 위치 정보 */
export interface TourLocation extends MapCoordinate {
  contentid: string;
  title: string;
}

// =====================================================
// 유틸리티 타입들
// =====================================================

/** 콘텐츠 타입 ID를 이름으로 변환하는 맵 */
export const CONTENT_TYPE_MAP: Record<ContentTypeId, ContentTypeName> = {
  12: '관광지',
  14: '문화시설',
  15: '축제/행사',
  25: '여행코스',
  28: '레포츠',
  32: '숙박',
  38: '쇼핑',
  39: '음식점',
} as const;

/** 지역 코드를 이름으로 변환하는 맵 */
export const AREA_CODE_MAP: Record<AreaCode, AreaName> = {
  1: '서울',
  2: '인천',
  3: '대전',
  4: '대구',
  5: '광주',
  6: '부산',
  7: '울산',
  8: '세종특별자치시',
  31: '경기도',
  32: '강원도',
  33: '충청북도',
  34: '충청남도',
  35: '경상북도',
  36: '경상남도',
  37: '전라북도',
  38: '전라남도',
  39: '제주도',
} as const;
