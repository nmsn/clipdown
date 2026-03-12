interface ToolbarProps {
  onCopy: () => void;
  onDownload: () => void;
  copied: boolean;
  disabled: boolean;
}

export default function Toolbar({ onCopy, onDownload, copied, disabled }: ToolbarProps) {
  return (
    <div className="h-12 px-4 flex items-center justify-center gap-3 border-t border-border-default bg-bg-surface shrink-0">
      {/* Copy Button */}
      <button
        onClick={onCopy}
        disabled={disabled}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
          copied
            ? 'bg-action-success text-white'
            : disabled
            ? 'bg-bg-sunken text-text-disabled cursor-not-allowed'
            : 'bg-action-cta-bg text-action-cta-fg hover:opacity-90 active:scale-95'
        }`}
      >
        {copied ? (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            已复制 ✓
          </>
        ) : (
          <>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            复制
          </>
        )}
      </button>

      {/* Download Button */}
      <button
        onClick={onDownload}
        disabled={disabled}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
          disabled
            ? 'bg-bg-sunken text-text-disabled cursor-not-allowed border-transparent'
            : 'bg-bg-elevated text-text-primary border-border-default hover:bg-bg-hover hover:border-border-strong active:scale-95'
        }`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        下载
      </button>
    </div>
  );
}
