/**
 * @file tour-card.tsx
 * @description 관광지 카드 컴포넌트
 *
 * 관광지 정보를 카드 형태로 표시하는 컴포넌트입니다.
 * 클릭 시 상세페이지로 이동합니다.
 *
 * @dependencies
 * - lib/types/tour.ts: TourItem, CONTENT_TYPE_MAP
 * - next/link: 페이지 이동
 * - lucide-react: 아이콘
 */

import Link from "next/link";
import Image from "next/image";
import { MapPin, Image as ImageIcon } from "lucide-react";
import { TourItem, CONTENT_TYPE_MAP, type ContentTypeId } from "@/lib/types/tour";
import { cn } from "@/lib/utils";

/**
 * 관광지 카드 컴포넌트 Props
 */
interface TourCardProps {
  tour: TourItem;
  className?: string;
}

/**
 * 관광지 카드 컴포넌트
 */
export function TourCard({ tour, className }: TourCardProps) {
  console.group(`🃏 TourCard 렌더링: ${tour.title}`);
  console.log("관광지 데이터:", {
    contentid: tour.contentid,
    title: tour.title,
    hasImage: !!tour.firstimage,
    contentType: tour.contenttypeid,
  });

  const PLACEHOLDER_IMAGE = "/og-image.png";
  const contentTypeKey = Number.parseInt(tour.contenttypeid, 10) as ContentTypeId;
  const contentTypeName = CONTENT_TYPE_MAP[contentTypeKey] || "기타";
  const imageUrl = tour.firstimage || PLACEHOLDER_IMAGE;

  const card = (
    <Link
      href={`/places/${tour.contentid}`}
      className={cn(
        "group block bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02] hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900",
        className
      )}
    >
      {/* 이미지 영역 */}
      <div className="relative aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 overflow-hidden">
        {imageUrl !== PLACEHOLDER_IMAGE ? (
          <Image
            src={imageUrl}
            alt={tour.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-all duration-300 group-hover:scale-110 group-hover:brightness-110"
            onError={(event) => {
              const target = event.currentTarget;
              if (target.src !== PLACEHOLDER_IMAGE) {
                target.src = PLACEHOLDER_IMAGE;
              }
              console.warn(`이미지 로딩 실패: ${tour.title}`, imageUrl);
            }}
            priority={false}
          />
        ) : (
          // 기본 placeholder
          <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
            <div className="text-center">
              <ImageIcon className="w-16 h-16 mx-auto mb-2 opacity-60" />
              <p className="text-sm font-medium">이미지 없음</p>
            </div>
          </div>
        )}

        {/* 그라데이션 오버레이 (호버 시 더 진하게) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* 콘텐츠 영역 */}
      <div className="p-5 space-y-3">
        {/* 관광 타입 뱃지 */}
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-sm">
            {contentTypeName}
          </span>
        </div>

        {/* 제목 */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 line-clamp-2 min-h-[3.5rem] leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          {tour.title}
        </h3>

        {/* 주소 */}
        <div className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
          <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-gray-400 dark:text-gray-500" />
          <span className="line-clamp-2 leading-relaxed">{tour.addr1}</span>
        </div>

        {/* 개요 (2줄로 제한) */}
        {tour.overview && (
          <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-2 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity duration-200">
            {tour.overview}
          </p>
        )}
      </div>
    </Link>
  );

  console.groupEnd();
  return card;
}
