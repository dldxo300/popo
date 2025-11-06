/**
 * @file error.tsx
 * @description 에러 상태를 표시하는 컴포넌트들
 *
 * 이 컴포넌트들은 API 호출 실패, 네트워크 문제, 404 등 다양한 에러 상황에서
 * 사용자에게 적절한 피드백을 제공합니다.
 */

import { AlertTriangle, RefreshCw, WifiOff } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * 기본 에러 컴포넌트
 */
interface ErrorDisplayProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryText?: string;
  className?: string;
  icon?: React.ReactNode;
}

export function ErrorDisplay({
  title = "오류가 발생했습니다",
  message,
  onRetry,
  retryText = "다시 시도",
  className,
  icon,
}: ErrorDisplayProps) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center min-h-[200px] gap-4 text-center p-6",
      className
    )}>
      <div className="text-red-500">
        {icon || <AlertTriangle className="w-12 h-12" />}
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-md">
          {message}
        </p>
      </div>
      {onRetry && (
        <Button onClick={onRetry} variant="outline" className="gap-2">
          <RefreshCw className="w-4 h-4" />
          {retryText}
        </Button>
      )}
    </div>
  );
}

/**
 * API 에러 컴포넌트
 */
interface APIErrorProps {
  error?: string | Error;
  onRetry?: () => void;
  className?: string;
}

export function APIError({ error, onRetry, className }: APIErrorProps) {
  const getErrorMessage = (error: string | Error | undefined) => {
    if (!error) return "알 수 없는 오류가 발생했습니다.";

    if (typeof error === 'string') return error;

    // Error 객체인 경우
    if (error.message?.includes('fetch')) {
      return "네트워크 연결을 확인해주세요.";
    }
    if (error.message?.includes('timeout')) {
      return "요청 시간이 초과되었습니다.";
    }

    return error.message || "API 호출 중 오류가 발생했습니다.";
  };

  return (
    <ErrorDisplay
      title="데이터를 불러올 수 없습니다"
      message={getErrorMessage(error)}
      onRetry={onRetry}
      className={className}
    />
  );
}

/**
 * 네트워크 에러 컴포넌트
 */
interface NetworkErrorProps {
  onRetry?: () => void;
  className?: string;
}

export function NetworkError({ onRetry, className }: NetworkErrorProps) {
  return (
    <ErrorDisplay
      title="네트워크 연결 오류"
      message="인터넷 연결을 확인하고 다시 시도해주세요."
      onRetry={onRetry}
      retryText="연결 재시도"
      icon={<WifiOff className="w-12 h-12" />}
      className={className}
    />
  );
}

/**
 * 404 에러 컴포넌트
 */
interface NotFoundProps {
  title?: string;
  message?: string;
  showHomeButton?: boolean;
  className?: string;
}

export function NotFound({
  title = "페이지를 찾을 수 없습니다",
  message = "요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.",
  showHomeButton = true,
  className,
}: NotFoundProps) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center min-h-[400px] gap-6 text-center p-6",
      className
    )}>
      <div className="text-gray-400">
        <AlertTriangle className="w-16 h-16" />
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          404
        </h1>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-md">
          {message}
        </p>
      </div>
      {showHomeButton && (
        <Button asChild>
          <Link href="/">홈으로 돌아가기</Link>
        </Button>
      )}
    </div>
  );
}

/**
 * 관광지 데이터 없음 컴포넌트
 */
interface NoDataProps {
  title?: string;
  message?: string;
  className?: string;
}

export function NoTourData({
  title = "관광지 정보를 찾을 수 없습니다",
  message = "선택하신 조건에 맞는 관광지가 없습니다. 다른 조건으로 검색해보세요.",
  className,
}: NoDataProps) {
  return (
    <div className={cn(
      "flex flex-col items-center justify-center min-h-[200px] gap-4 text-center p-6",
      className
    )}>
      <div className="text-gray-400">
        <AlertTriangle className="w-12 h-12" />
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 max-w-md">
          {message}
        </p>
      </div>
    </div>
  );
}
