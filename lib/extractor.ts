import { Readability } from '@mozilla/readability';
import type { ExtractResult } from '../types';

// 噪声选择器
const NOISE_SELECTORS = [
  'script',
  'style',
  'noscript',
  'iframe',
  '[class*="cookie"]',
  '[class*="banner"]',
  '[id*="ad"]',
  '[aria-label="advertisement"]',
  '.sidebar',
  '.navigation',
  '.nav',
  '.header',
  '.footer',
  '.comment',
  '.comments',
  '.advertisement',
  '.ad',
  '.ads',
];

/**
 * 提取页面正文内容
 */
export function extractContent(doc: Document): ExtractResult | null {
  // 克隆文档以避免修改原始 DOM
  const docClone = doc.cloneNode(true) as Document;

  // 移除噪声元素
  NOISE_SELECTORS.forEach((sel) => {
    docClone.querySelectorAll(sel).forEach((el) => el.remove());
  });

  // 使用 Readability 提取正文
  const reader = new Readability(docClone, {
    charThreshold: 20,
    keepClasses: false,
  });

  const result = reader.parse();

  if (!result) {
    return null;
  }

  // 将图片 src 转换为绝对路径
  const tempDiv = doc.createElement('div');
  tempDiv.innerHTML = result.content;
  tempDiv.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src');
    if (src && !src.startsWith('data:')) {
      try {
        const absoluteUrl = new URL(src, doc.location?.href).href;
        img.setAttribute('src', absoluteUrl);
      } catch {
        // URL 解析失败，保持原样
      }
    }
  });

  // 将链接 href 转换为绝对路径
  tempDiv.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href');
    if (href && !href.startsWith('#') && !href.startsWith('javascript:')) {
      try {
        const absoluteUrl = new URL(href, doc.location?.href).href;
        a.setAttribute('href', absoluteUrl);
      } catch {
        // URL 解析失败，保持原样
      }
    }
  });

  // 获取 favicon
  let favicon = '';
  const faviconLink = doc.querySelector('link[rel*="icon"]');
  if (faviconLink) {
    favicon = faviconLink.getAttribute('href') || '';
    if (favicon && !favicon.startsWith('data:') && !favicon.startsWith('http')) {
      try {
        favicon = new URL(favicon, doc.location?.href).href;
      } catch {
        favicon = '';
      }
    }
  }

  return {
    title: result.title || '',
    content: tempDiv.innerHTML,
    url: doc.location?.href || '',
    siteName: result.siteName || '',
    excerpt: result.excerpt || '',
    byline: result.byline || '',
    length: result.length || 0,
    favicon,
  };
}

/**
 * 提取选中的文本内容
 */
export function extractSelection(): string | null {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed) {
    return null;
  }

  try {
    const range = selection.getRangeAt(0);
    const div = document.createElement('div');
    div.appendChild(range.cloneContents());
    
    // 将图片 src 转换为绝对路径
    div.querySelectorAll('img').forEach((img) => {
      const src = img.getAttribute('src');
      if (src && !src.startsWith('data:')) {
        try {
          const absoluteUrl = new URL(src, window.location.href).href;
          img.setAttribute('src', absoluteUrl);
        } catch {
          // URL 解析失败，保持原样
        }
      }
    });

    return div.innerHTML;
  } catch {
    return null;
  }
}

/**
 * 获取页面元信息
 */
export function getPageMeta() {
  const title = document.title || '';
  const url = window.location.href;
  
  // 获取 site name
  const siteNameMeta = document.querySelector('meta[property="og:site_name"]');
  const siteName = siteNameMeta?.getAttribute('content') || 
    document.querySelector('meta[name="application-name"]')?.getAttribute('content') ||
    '';

  // 获取 description/excerpt
  const descriptionMeta = document.querySelector('meta[name="description"]') ||
    document.querySelector('meta[property="og:description"]');
  const excerpt = descriptionMeta?.getAttribute('content') || '';

  // 获取 author
  const authorMeta = document.querySelector('meta[name="author"]') ||
    document.querySelector('meta[property="article:author"]');
  const byline = authorMeta?.getAttribute('content') || '';

  // 获取 favicon
  let favicon = '';
  const faviconLink = document.querySelector('link[rel*="icon"]');
  if (faviconLink) {
    favicon = faviconLink.getAttribute('href') || '';
    if (favicon && !favicon.startsWith('data:') && !favicon.startsWith('http')) {
      try {
        favicon = new URL(favicon, url).href;
      } catch {
        favicon = '';
      }
    }
  }

  return {
    title,
    url,
    siteName,
    excerpt,
    byline,
    favicon,
  };
}
