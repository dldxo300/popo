/**
 * @file loading.tsx
 * @description 로딩 상태를 표시하는 컴포넌트들
 *
 * 이 컴포넌트들은 API 호출 중이거나 데이터 로딩 중일 때 사용자에게
 * 시각적 피드백을 제공합니다.
 */

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * 기본 로딩 스피너 컴포넌트
 */
interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingSpinner({ size = "md", className }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };

  return (
    <Loader2
      className={cn(
        "animate-spin text-gray-500",
        sizeClasses[size],
        className
      )}
    />
  );
}

/**
 * 페이지 전체 로딩 컴포넌트
 */
interface LoadingPageProps {
  message?: string;
  className?: string;
}

export function LoadingPage({ message = "로딩 중...", className }: LoadingPageProps) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center min-h-[200px] gap-4",
      className
    )}>
      <LoadingSpinner size="lg" />
      <p className="text-gray-600 dark:text-gray-400">{message}</p>
    </div>
  );
}

/**
 * 버튼 내 로딩 상태 컴포넌트
 */
interface LoadingButtonProps {
  loading: boolean;
  children: React.ReactNode;
  className?: string;
}

export function LoadingButton({ loading, children, className }: LoadingButtonProps) {
  return (
    <div className={cn("relative", className)}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 rounded">
          <LoadingSpinner size="sm" />
        </div>
      )}
      <div className={cn(loading && "opacity-0")}>
        {children}
      </div>
    </div>
  );
}

/**
 * 인라인 로딩 텍스트 컴포넌트
 */
interface LoadingTextProps {
  text?: string;
  className?: string;
}

export function LoadingText({ text = "로딩 중...", className }: LoadingTextProps) {
  return (
    <div className={cn("flex items-center gap-2 text-gray-600 dark:text-gray-400", className)}>
      <LoadingSpinner size="sm" />
      <span>{text}</span>
    </div>
  );
}
