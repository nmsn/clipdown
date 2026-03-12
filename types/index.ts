// Message Types
export type MessageType =
  | 'EXTRACT_CONTENT'
  | 'EXTRACT_SELECTION'
  | 'GET_META'
  | 'PING';

export interface Message<T = unknown> {
  type: MessageType;
  payload?: T;
}

export interface MessageResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

// Extract Result
export interface ExtractResult {
  title: string;
  content: string;      // 清洗后的 HTML
  url: string;
  siteName: string;
  excerpt: string;
  byline: string;       // 作者信息
  length: number;       // 内容字符数
  favicon: string;
}

// Page Meta
export interface PageMeta {
  title: string;
  url: string;
  siteName: string;
  excerpt: string;
  byline: string;
}

// Settings
export interface Settings {
  // 通用
  autoExtract: boolean;
  defaultView: 'preview' | 'source';
  saveHistory: boolean;
  historyLimit: number;
  shortcutEnabled: boolean;

  // 转换
  headingStyle: 'atx' | 'setext';
  bulletListMarker: '-' | '*' | '+';
  codeBlockStyle: 'fenced' | 'indented';
  fence: '```' | '~~~';
  linkStyle: 'inlined' | 'referenced';
  imageHandling: 'url' | 'skip' | 'base64';
  includeImages: boolean;
  includeLinks: boolean;
  includeTables: boolean;
  includeCodeBlocks: boolean;
  filterEmptyLines: boolean;
  addSourceUrl: boolean;

  // Frontmatter
  frontmatterEnabled: boolean;
  frontmatterTemplate: string;
}

// History Record
export interface HistoryRecord {
  id: string;
  title: string;
  url: string;
  markdown: string;
  timestamp: number;
  favicon: string;
}

// View Mode
export type ViewMode = 'preview' | 'source';

// App State
export interface ResultState {
  markdown: string;
  rawHtml: string;
  meta: PageMeta | null;
  isLoading: boolean;
  error: string | null;
  viewMode: ViewMode;
  isSelection: boolean;
}

// Default Settings
export const DEFAULT_SETTINGS: Settings = {
  // 通用
  autoExtract: true,
  defaultView: 'preview',
  saveHistory: true,
  historyLimit: 20,
  shortcutEnabled: true,

  // 转换
  headingStyle: 'atx',
  bulletListMarker: '-',
  codeBlockStyle: 'fenced',
  fence: '```',
  linkStyle: 'inlined',
  imageHandling: 'url',
  includeImages: true,
  includeLinks: true,
  includeTables: true,
  includeCodeBlocks: true,
  filterEmptyLines: true,
  addSourceUrl: false,

  // Frontmatter
  frontmatterEnabled: false,
  frontmatterTemplate: `---
title: "{{title}}"
source: "{{url}}"
date: {{date}}
tags: []
---
`,
};
