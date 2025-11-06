/**
 * 한국관광공사 API 라우트 핸들러
 *
 * 이 라우트는 한국관광공사의 공공 API를 프록시하여 클라이언트에서 직접 호출할 수 있도록 합니다.
 * 지원하는 API: areaCode2, areaBasedList2, searchKeyword2, detailCommon2, detailIntro2, detailImage2
 *
 * @dependencies
 * - 한국관광공사 API 키 (NEXT_PUBLIC_TOUR_API_KEY 환경변수)
 * - Base URL: https://apis.data.go.kr/B551011/KorService2
 */

import { NextRequest, NextResponse } from 'next/server';

// API 설정
const TOUR_API_BASE_URL = 'https://apis.data.go.kr/B551011/KorService2';
const TOUR_API_KEY = process.env.NEXT_PUBLIC_TOUR_API_KEY || process.env.TOUR_API_KEY;

// 공통 파라미터
const COMMON_PARAMS = {
  serviceKey: TOUR_API_KEY,
  MobileOS: 'ETC',
  MobileApp: 'MyTrip',
  _type: 'json',
};

// API 엔드포인트 매핑
const API_ENDPOINTS = {
  areaCode2: '/areaCode2',          // 지역코드 조회
  areaBasedList2: '/areaBasedList2', // 지역 기반 관광정보 조회
  searchKeyword2: '/searchKeyword2', // 키워드 검색
  detailCommon2: '/detailCommon2',  // 공통 정보
  detailIntro2: '/detailIntro2',    // 소개 정보
  detailImage2: '/detailImage2',    // 이미지 목록
} as const;

type SupportedAPI = keyof typeof API_ENDPOINTS;

/**
 * GET /api/tour?api={apiName}&{params}
 *
 * 쿼리 파라미터:
 * - api: 사용할 API 이름 (areaCode2, areaBasedList2, searchKeyword2, detailCommon2, detailIntro2, detailImage2)
 * - 기타 파라미터: 각 API에 맞는 파라미터들
 */
export async function GET(request: NextRequest) {
  console.group('🗺️ Tour API Request');

  try {
    const { searchParams } = new URL(request.url);
    const apiName = searchParams.get('api') as SupportedAPI;

    // API 이름 검증
    if (!apiName || !API_ENDPOINTS[apiName]) {
      console.error('❌ Invalid API name:', apiName);
      return NextResponse.json(
        { error: 'Invalid API name. Supported APIs: ' + Object.keys(API_ENDPOINTS).join(', ') },
        { status: 400 }
      );
    }

    // API 키 검증
    if (!TOUR_API_KEY) {
      console.error('❌ TOUR_API_KEY not configured');
      return NextResponse.json(
        { error: 'Tour API key not configured' },
        { status: 500 }
      );
    }

    // API별 추가 파라미터 설정
    const apiParams = getAPIParams(apiName, searchParams);

    // 최종 파라미터 구성
    const finalParams = new URLSearchParams({
      ...COMMON_PARAMS,
      ...apiParams,
    });

    // API URL 구성
    const apiUrl = `${TOUR_API_BASE_URL}${API_ENDPOINTS[apiName]}?${finalParams}`;

    console.log('📡 Calling Tour API:', apiName);
    console.log('🔗 URL:', apiUrl.replace(TOUR_API_KEY, '[API_KEY]')); // 로깅 시 키 숨김

    // API 호출
    const response = await fetch(apiUrl, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'MyTrip/1.0',
      },
      // 캐싱 설정 (선택사항)
      next: { revalidate: 3600 }, // 1시간 캐싱
    });

    if (!response.ok) {
      console.error('❌ Tour API Error:', response.status, response.statusText);
      return NextResponse.json(
        { error: `Tour API Error: ${response.status} ${response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();

    // 응답 검증
    if (data.response?.header?.resultCode !== '0000') {
      console.error('❌ Tour API Response Error:', data.response?.header);
      return NextResponse.json(
        { error: 'Tour API Response Error', details: data.response?.header },
        { status: 502 }
      );
    }

    console.log('✅ Tour API Success:', apiName);
    console.log('📊 Items returned:', data.response?.body?.items?.item?.length || 0);

    console.groupEnd();
    return NextResponse.json(data);

  } catch (error) {
    console.error('💥 Tour API Handler Error:', error);
    console.groupEnd();

    return NextResponse.json(
      { error: 'Internal Server Error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}

/**
 * API별로 필요한 파라미터들을 구성합니다.
 */
function getAPIParams(apiName: SupportedAPI, searchParams: URLSearchParams) {
  const params: Record<string, string> = {};

  // 공통 파라미터들 추출
  for (const [key, value] of searchParams.entries()) {
    if (key !== 'api') { // api 파라미터 제외
      params[key] = value;
    }
  }

  // API별 기본값 설정
  switch (apiName) {
    case 'areaBasedList2':
    case 'searchKeyword2':
      // 목록 조회 API들은 기본적으로 20개씩 가져옴
      if (!params.numOfRows) params.numOfRows = '20';
      if (!params.pageNo) params.pageNo = '1';
      break;

    case 'detailCommon2':
    case 'detailIntro2':
    case 'detailImage2':
      // 상세 조회 API들은 contentId가 필수
      if (!params.contentId) {
        throw new Error(`${apiName} requires contentId parameter`);
      }
      break;
  }

  return params;
}
