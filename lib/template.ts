import type { PageMeta } from '../types';

/**
 * 应用 Frontmatter 模板
 */
export function applyFrontmatter(
  markdown: string,
  meta: PageMeta,
  template: string
): string {
  const now = new Date();
  const date = now.toISOString().split('T')[0];
  const datetime = now.toISOString().replace('T', ' ').substring(0, 16);

  // 获取站点名称，优先使用 siteName，否则使用域名
  const site = meta.siteName || (() => {
    try {
      return new URL(meta.url).hostname;
    } catch {
      return '';
    }
  })();

  // 替换模板变量
  let result = template
    .replace(/\{\{title\}\}/g, escapeString(meta.title))
    .replace(/\{\{url\}\}/g, meta.url)
    .replace(/\{\{date\}\}/g, date)
    .replace(/\{\{datetime\}\}/g, datetime)
    .replace(/\{\{site\}\}/g, escapeString(site))
    .replace(/\{\{excerpt\}\}/g, escapeString(meta.excerpt?.substring(0, 150) || ''))
    .replace(/\{\{author\}\}/g, escapeString(meta.byline || ''));

  return result + '\n' + markdown;
}

/**
 * 转义字符串中的特殊字符
 */
function escapeString(str: string): string {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n');
}

/**
 * 验证模板是否有效
 */
export function validateTemplate(template: string): { valid: boolean; error?: string } {
  if (!template.trim()) {
    return { valid: false, error: '模板不能为空' };
  }

  // 检查是否包含有效的 frontmatter 格式
  if (!template.startsWith('---')) {
    return { valid: false, error: '模板必须以 --- 开头' };
  }

  // 检查结束分隔符
  const lines = template.split('\n');
  let foundEnd = false;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      foundEnd = true;
      break;
    }
  }

  if (!foundEnd) {
    return { valid: false, error: '模板必须以 --- 结束' };
  }

  return { valid: true };
}
