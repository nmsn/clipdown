interface EmptyStateProps {
  error?: string | null;
  onRetry?: () => void;
  onExtract?: () => void;
}

const ERROR_MESSAGES: Record<string, string> = {
  PRIVILEGED_PAGE: '此类页面无法提取',
  NO_ACTIVE_TAB: '没有活动的标签页',
  EXTRACT_FAILED: '提取失败，请重试',
  PARSE_FAILED: '页面解析失败',
  TIMEOUT: '提取超时，请刷新页面重试',
  REQUEST_TIMEOUT: '请求超时',
  NO_SELECTION: '请先在页面上选中内容',
};

export default function EmptyState({ error, onRetry, onExtract }: EmptyStateProps) {
  const errorMessage = error ? ERROR_MESSAGES[error] || error : null;

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center">
      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl bg-accent-muted flex items-center justify-center mb-4">
        {error ? (
          <svg className="w-8 h-8 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        ) : (
          <svg className="w-8 h-8 text-accent-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        )}
      </div>

      {/* Title */}
      <h3 className="font-display text-lg font-medium text-text-primary mb-2">
        {error ? '提取失败' : '准备就绪'}
      </h3>

      {/* Description */}
      <p className="text-sm text-text-tertiary mb-6 max-w-[280px]">
        {errorMessage || '点击下方按钮提取当前页面的 Markdown 内容'}
      </p>

      {/* Action Button */}
      {error ? (
        onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center gap-2 px-5 py-2.5 bg-action-cta-bg text-action-cta-fg rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            重试
          </button>
        )
      ) : (
        onExtract && (
          <button
            onClick={onExtract}
            className="flex items-center gap-2 px-5 py-2.5 bg-action-cta-bg text-action-cta-fg rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            提取内容
          </button>
        )
      )}
    </div>
  );
}
