import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';
import type { Settings } from '../types';

/**
 * 创建 Markdown 转换器
 */
export function createConverter(settings: Settings): TurndownService {
  const td = new TurndownService({
    headingStyle: settings.headingStyle,
    bulletListMarker: settings.bulletListMarker,
    codeBlockStyle: settings.codeBlockStyle,
    fence: settings.fence,
    linkStyle: settings.linkStyle,
  });

  // GFM 插件：支持表格、任务列表、删除线
  td.use(gfm);

  // 图片处理规则
  if (!settings.includeImages) {
    td.addRule('removeImages', {
      filter: 'img',
      replacement: () => '',
    });
  } else {
    // 保留图片，但处理 URL
    td.addRule('images', {
      filter: 'img',
      replacement: (_content, node) => {
        const img = node as HTMLImageElement;
        const src = img.getAttribute('src') || '';
        const alt = img.getAttribute('alt') || '';
        
        if (!src || settings.imageHandling === 'skip') {
          return '';
        }
        
        return `![${alt}](${src})`;
      },
    });
  }

  // 链接处理规则
  if (!settings.includeLinks) {
    td.addRule('removeLinks', {
      filter: 'a',
      replacement: (content) => content,
    });
  }

  // 代码块处理
  if (!settings.includeCodeBlocks) {
    td.addRule('removeCodeBlocks', {
      filter: ['pre', 'code'],
      replacement: (content) => content,
    });
  }

  // 表格处理
  if (!settings.includeTables) {
    td.addRule('removeTables', {
      filter: ['table', 'thead', 'tbody', 'tr', 'th', 'td'],
      replacement: (content) => content,
    });
  }

  return td;
}

/**
 * 将 HTML 转换为 Markdown
 */
export function convert(html: string, settings: Settings): string {
  const td = createConverter(settings);
  try {
    return td.turndown(html);
  } catch (error) {
    console.error('Markdown conversion error:', error);
    return '';
  }
}
