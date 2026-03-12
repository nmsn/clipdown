import type { Settings } from '../types';

/**
 * Markdown 后处理
 */
export function postprocess(
  markdown: string,
  settings: Settings,
  currentUrl?: string
): string {
  let result = markdown;

  // 过滤多余空行（最多保留 2 个连续空行）
  if (settings.filterEmptyLines) {
    result = result.replace(/\n{3,}/g, '\n\n');
  }

  // 清理行尾空格
  result = result.split('\n').map((line) => line.trimEnd()).join('\n');

  // 追加来源 URL
  if (settings.addSourceUrl && currentUrl) {
    result = result + `\n\n---\n\n来源: ${currentUrl}`;
  }

  return result.trim();
}

/**
 * 清理文件名中的非法字符
 */
export function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[<>:"/\\|?*]/g, '') // 移除非法字符
    .replace(/\s+/g, ' ')          // 合并空格
    .trim()
    .substring(0, 100);            // 限制长度
}

/**
 * 生成下载文件名
 */
export function generateFilename(title: string): string {
  const date = new Date().toISOString().split('T')[0];
  const cleanTitle = sanitizeFilename(title) || 'untitled';
  return `${cleanTitle}-${date}.md`;
}
