interface StatusBarProps {
  charCount: number;
  sourceUrl?: string;
}

export default function StatusBar({ charCount, sourceUrl }: StatusBarProps) {
  // 从 URL 中提取域名
  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return '';
    }
  };

  return (
    <footer className="h-7 px-4 flex items-center justify-between border-t border-border-subtle bg-bg-surface text-xs text-text-tertiary shrink-0">
      <span>{charCount.toLocaleString()} 字</span>
      {sourceUrl && (
        <span className="truncate max-w-[200px]">{getDomain(sourceUrl)}</span>
      )}
    </footer>
  );
}
