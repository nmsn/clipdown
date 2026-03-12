# 产品需求文档（PRD）
# 网页转 Markdown 浏览器插件

> **版本**: v1.0  
> **技术栈**: WXT + React + TailwindCSS  
> **目标平台**: Chrome（主）/ Firefox（兼容）

---

## 目录

1. [项目概述](#1-项目概述)
2. [技术架构](#2-技术架构)
3. [项目结构](#3-项目结构)
4. [核心依赖](#4-核心依赖)
5. [功能需求](#5-功能需求)
6. [UI 设计规范](#6-ui-设计规范)
7. [数据流设计](#7-数据流设计)
8. [配置与设置项](#8-配置与设置项)
9. [错误处理](#9-错误处理)
10. [开发阶段规划](#10-开发阶段规划)
11. [附录：关键代码示例](#11-附录关键代码示例)

---

## 1. 项目概述

### 1.1 产品定位

一款浏览器插件，允许用户一键将当前网页的正文内容转换为标准 Markdown 格式，支持预览、复制、下载，并提供丰富的自定义配置。主打**本地处理、无需后端、隐私优先**。

### 1.2 核心价值

- 一键提取网页正文，自动过滤广告/导航/侧边栏等噪声
- 转换结果标准、干净，可直接用于 Obsidian、Notion、Typora 等笔记软件
- 完全本地运行，不上传任何用户数据
- 高度可定制，满足不同工作流需求

### 1.3 目标用户

- 知识工作者：研究人员、产品经理、设计师
- 开发者：需要将文档/博客存档到本地笔记
- 内容创作者：素材收集与整理

---

## 2. 技术架构

### 2.1 整体架构图

```
┌─────────────────────────────────────────────────────┐
│                  Browser Extension                   │
│                                                      │
│  ┌─────────────┐        ┌──────────────────────────┐ │
│  │  Popup UI   │◄──────►│   Background (SW)        │ │
│  │  (React)    │  msgs  │   - 快捷键监听            │ │
│  │             │        │   - 跨 Tab 状态管理       │ │
│  │  - 预览面板 │        └──────────────────────────┘ │
│  │  - 工具栏   │                    ▲                │
│  │  - 设置面板 │                    │                │
│  └─────────────┘                    │                │
│         ▲                           │                │
│         │ messages                  │ messages       │
│         ▼                           ▼                │
│  ┌───────────────────────────────────────────────┐   │
│  │              Content Script                   │   │
│  │         (注入到目标网页)                        │   │
│  │                                               │   │
│  │  1. Readability.js  →  提取正文 DOM            │   │
│  │  2. 图片 URL 处理   →  绝对路径转换            │   │
│  │  3. Turndown.js     →  HTML → Markdown        │   │
│  │  4. 自定义规则      →  格式后处理              │   │
│  └───────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

### 2.2 技术选型说明

| 层级 | 技术 | 说明 |
|------|------|------|
| 扩展框架 | WXT | 现代化 WebExtension 框架，支持 MV3，内置 HMR |
| UI 框架 | React 18 | 组件化 Popup UI |
| 样式 | TailwindCSS v3 | 工具类样式，配合 WXT 构建 |
| 正文提取 | @mozilla/readability | Mozilla 官方正文识别库 |
| HTML→MD | turndown + turndown-plugin-gfm | Markdown 转换 + GFM 扩展 |
| 状态管理 | Zustand | 轻量状态管理，管理设置和转换结果 |
| 存储 | WXT Storage API | 统一封装 `chrome.storage` |
| 代码高亮预览 | react-markdown + highlight.js | Markdown 实时预览渲染 |
| 跨浏览器 | WXT 内置 polyfill | 自动处理 Chrome/Firefox 差异 |

---

## 3. 项目结构

```
web-to-md/
├── wxt.config.ts                 # WXT 主配置
├── tailwind.config.ts            # Tailwind 配置
├── tsconfig.json
├── package.json
│
├── public/
│   └── icon/                    # 插件图标 16/32/48/128px
│
├── assets/
│   └── tailwind.css             # Tailwind 入口
│
├── entrypoints/
│   ├── background.ts            # Background Service Worker
│   ├── content.ts               # Content Script 主入口
│   │
│   └── popup/                   # Popup 页面
│       ├── index.html
│       ├── main.tsx
│       └── App.tsx
│
├── components/                  # React 组件
│   ├── popup/
│   │   ├── Toolbar.tsx          # 顶部工具栏（复制/下载/设置）
│   │   ├── Preview.tsx          # Markdown 预览/源码切换面板
│   │   ├── SourceView.tsx       # 原始 Markdown 文本视图
│   │   ├── StatusBar.tsx        # 底部状态栏（字数/来源）
│   │   └── EmptyState.tsx       # 未提取时的占位界面
│   │
│   └── settings/
│       ├── SettingsPanel.tsx    # 设置面板主容器
│       ├── GeneralSettings.tsx  # 通用设置
│       ├── ConversionSettings.tsx # 转换规则设置
│       └── TemplateSettings.tsx # Frontmatter 模板设置
│
├── lib/
│   ├── extractor.ts             # 正文提取逻辑（Readability 封装）
│   ├── converter.ts             # HTML→Markdown 转换（Turndown 封装）
│   ├── postprocess.ts           # Markdown 后处理（清洗、格式化）
│   ├── template.ts              # Frontmatter 模板引擎
│   └── utils.ts                 # 工具函数
│
├── store/
│   ├── resultStore.ts           # 转换结果状态
│   └── settingsStore.ts         # 设置项状态（持久化）
│
└── types/
    └── index.ts                 # 全局类型定义
```

---

## 4. 核心依赖

```json
{
  "dependencies": {
    "@mozilla/readability": "^0.5.0",
    "turndown": "^7.2.0",
    "turndown-plugin-gfm": "^1.0.2",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "react-markdown": "^9.0.0",
    "rehype-highlight": "^7.0.0",
    "zustand": "^4.5.0"
  },
  "devDependencies": {
    "wxt": "^0.19.0",
    "@types/react": "^18.0.0",
    "@types/turndown": "^5.0.0",
    "@mozilla/readability": "^0.5.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "typescript": "^5.0.0"
  }
}
```

---

## 5. 功能需求

### 5.1 核心功能

#### F1 - 一键提取转换

**触发方式：**
- 点击浏览器工具栏中的插件图标
- 键盘快捷键：`Ctrl+Shift+M`（Mac: `Cmd+Shift+M`）

**处理流程：**
1. Popup 打开后，自动向当前 Tab 的 Content Script 发送 `EXTRACT_CONTENT` 消息
2. Content Script 执行 Readability 提取正文，返回 `{ title, content, url, siteName, excerpt }`
3. Popup 调用 `converter.ts` 将 HTML 转换为 Markdown
4. 应用 Frontmatter 模板（如已配置）
5. 将结果存入 `resultStore`，渲染到 Preview 面板
6. 整个流程应在 **1500ms** 内完成

**提取范围规则（按优先级）：**
1. 若用户已框选文字 → 仅转换选中区域
2. 若页面有 `article` / `[role=main]` / `#content` 等语义标签 → 优先使用
3. 回退到 Readability 自动识别
4. 最终回退：转换 `document.body`（并提示用户结果可能包含噪声）

#### F2 - Markdown 预览

Popup 主面板提供两种视图，通过顶部 Tab 切换：

- **预览视图（默认）**：渲染后的 Markdown，支持代码高亮、表格、任务列表
- **源码视图**：原始 Markdown 文本，等宽字体，支持手动编辑

预览视图需支持：
- `# H1` ~ `###### H6` 标题层级
- `**bold**`、`*italic*`、`~~strikethrough~~`
- `[link](url)` 超链接（点击在新 Tab 打开）
- 代码块（带语言标识和语法高亮）
- 表格（GFM 格式）
- 任务列表 `- [x]`
- 图片（显示为缩略图）
- 引用块 `>`

#### F3 - 复制到剪贴板

- 工具栏"复制"按钮，点击后复制完整 Markdown 文本
- 复制成功后按钮文字变为"已复制 ✓"，1.5s 后恢复
- 支持快捷键 `Ctrl+C`（在源码视图中选中时）

#### F4 - 下载为 .md 文件

- 工具栏"下载"按钮
- 文件名生成规则：`{页面标题（清洗特殊字符）}-{YYYY-MM-DD}.md`
- 若标题为空，使用域名 + 日期
- 示例：`如何学习TypeScript-2024-01-15.md`

#### F5 - 选区转换

- 用户在页面上选中文字后，再打开插件
- Popup 顶部显示提示条："检测到选中内容，已仅转换选区"
- 提供"切换到全文"按钮，可切换回全文模式

#### F6 - 历史记录

- 保存最近 **20** 条转换记录
- 在 Popup 右侧面板（折叠）或设置页面中可查看
- 每条记录保存：`{ title, url, markdown, timestamp, favicon }`
- 支持单条删除和清空全部

---

### 5.2 设置功能

所有设置持久化到 `chrome.storage.sync`（跨设备同步）。

#### S1 - 通用设置

| 设置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `autoExtract` | boolean | `true` | 打开 Popup 时自动提取 |
| `defaultView` | `'preview' \| 'source'` | `'preview'` | 默认显示视图 |
| `saveHistory` | boolean | `true` | 是否保存历史记录 |
| `historyLimit` | number | `20` | 历史记录最大条数 |
| `shortcutEnabled` | boolean | `true` | 是否启用快捷键 |

#### S2 - 转换规则设置

| 设置项 | 类型 | 默认值 | 说明 |
|--------|------|--------|------|
| `headingStyle` | `'atx' \| 'setext'` | `'atx'` | 标题风格（# 或 下划线） |
| `bulletListMarker` | `'-' \| '*' \| '+'` | `'-'` | 无序列表符号 |
| `codeBlockStyle` | `'fenced' \| 'indented'` | `'fenced'` | 代码块风格 |
| `fence` | `'`\`\`' \| '~~~'` | ` '`\`\`'` | 代码围栏符号 |
| `linkStyle` | `'inlined' \| 'referenced'` | `'inlined'` | 链接风格 |
| `imageHandling` | `'url' \| 'skip' \| 'base64'` | `'url'` | 图片处理方式 |
| `includeImages` | boolean | `true` | 是否包含图片 |
| `includeLinks` | boolean | `true` | 是否保留链接 |
| `includeTables` | boolean | `true` | 是否保留表格 |
| `includeCodeBlocks` | boolean | `true` | 是否保留代码块 |
| `filterEmptyLines` | boolean | `true` | 是否过滤多余空行 |
| `addSourceUrl` | boolean | `false` | 是否在末尾追加来源 URL |

#### S3 - Frontmatter 模板设置

- 支持开启 / 关闭 Frontmatter 功能
- 提供可编辑的模板文本框，支持以下变量：

| 变量 | 说明 |
|------|------|
| `{{title}}` | 页面标题 |
| `{{url}}` | 页面 URL |
| `{{date}}` | 当前日期，格式 `YYYY-MM-DD` |
| `{{datetime}}` | 当前日期时间，格式 `YYYY-MM-DD HH:mm` |
| `{{site}}` | 站点名称（来自 og:site_name 或域名） |
| `{{excerpt}}` | 正文摘要（前 150 字） |
| `{{author}}` | 作者（来自 meta author 标签） |

**默认模板：**
```yaml
---
title: "{{title}}"
source: "{{url}}"
date: {{date}}
tags: []
---
```

---

### 5.3 Content Script 职责

Content Script 负责在页面上下文中执行，不操作 UI，只负责数据提取。

**监听的消息类型：**

```typescript
// 提取全文
{ type: 'EXTRACT_CONTENT' }
// 返回：{ success: true, data: ExtractResult } | { success: false, error: string }

// 提取选区
{ type: 'EXTRACT_SELECTION' }
// 返回：{ success: true, data: { html: string } } | { success: false, error: string }

// 获取页面元信息
{ type: 'GET_META' }
// 返回：{ title, url, favicon, author, ogImage }
```

**ExtractResult 类型：**

```typescript
interface ExtractResult {
  title: string;
  content: string;      // 清洗后的 HTML
  url: string;
  siteName: string;
  excerpt: string;
  byline: string;       // 作者信息
  length: number;       // 内容字符数
  favicon: string;
}
```

---

## 6. UI 设计规范

### 6.1 Popup 尺寸

```
宽度：420px（固定）
高度：560px（固定）
```

### 6.2 布局结构

```
┌──────────────────────────────────────┐  ← Header (48px)
│  🔖 插件名  │  [预览] [源码]  │ ⚙️  │
├──────────────────────────────────────┤  ← 提取状态条（动态，32px）
│  ⚡ 正在提取...  /  ✓ 已从 xxx.com 提取  │
├──────────────────────────────────────┤
│                                      │
│         主内容区域（滚动）             │  ← 主区域（flex-1，可滚动）
│         预览 / 源码                   │
│                                      │
├──────────────────────────────────────┤
│  [📋 复制]  [⬇ 下载]  [📚 历史]     │  ← Toolbar (48px)
│           1,234 字 · github.com      │  ← StatusBar (28px)
└──────────────────────────────────────┘
```

### 6.3 颜色规范（TailwindCSS）

```javascript
// tailwind.config.ts 中扩展
colors: {
  primary:   '#6366F1',   // indigo-500：主操作按钮
  success:   '#22C55E',   // green-500：复制成功
  warning:   '#F59E0B',   // amber-500：提示
  error:     '#EF4444',   // red-500：错误
  surface:   '#FFFFFF',   // 背景
  border:    '#E5E7EB',   // gray-200
  muted:     '#6B7280',   // gray-500：次要文字
  codeBlock: '#1E1E1E',   // 代码块背景（VS Code Dark）
}
```

### 6.4 交互状态

- **加载中**：顶部显示 `linear-gradient` 进度条动画，内容区显示骨架屏
- **提取失败**：EmptyState 组件，显示错误原因 + "重试"按钮
- **空选区**：提示"请先在页面上选中内容"
- **不支持的页面**（`chrome://`, `about:`）：显示"此页面不支持提取"

### 6.5 设置面板

- 点击右上角 ⚙️ 图标，设置面板以 **侧滑动画** 覆盖主面板（从右向左）
- 设置面板内部分 Tab：通用 / 转换 / 模板
- 所有设置项修改后**实时生效**，无需手动保存

---

## 7. 数据流设计

### 7.1 主流程（自动提取）

```
[Popup 打开]
    │
    ▼
[检查当前 Tab URL 是否可注入]
    │ 不可注入（chrome://等）
    ├──────────────────────────► [显示 EmptyState: "不支持此页面"]
    │
    │ 可注入
    ▼
[发送 EXTRACT_CONTENT 消息到 Content Script]
    │
    ▼
[Content Script: Readability.parse(document.cloneNode(true))]
    │ 解析失败
    ├──────────────────────────► [返回 error] ──► [显示提取失败 UI]
    │
    │ 解析成功
    ▼
[返回 ExtractResult 给 Popup]
    │
    ▼
[converter.ts: TurndownService.turndown(content)]
    │
    ▼
[postprocess.ts: 清洗空行、格式化代码块等]
    │
    ▼
[template.ts: 注入 Frontmatter（如已启用）]
    │
    ▼
[resultStore.setResult(markdown)]
    │
    ▼
[Preview 组件渲染]
    │
    ▼（如 saveHistory=true）
[historyStore.push(record)]
```

### 7.2 消息通信协议

所有消息使用统一格式：

```typescript
// 请求
interface Message<T = unknown> {
  type: MessageType;
  payload?: T;
}

// 响应
interface MessageResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

type MessageType =
  | 'EXTRACT_CONTENT'
  | 'EXTRACT_SELECTION'
  | 'GET_META'
  | 'PING';  // 用于检测 Content Script 是否已注入
```

---

## 8. 配置与设置项

### 8.1 WXT 配置（wxt.config.ts）

```typescript
import { defineConfig } from 'wxt';

export default defineConfig({
  manifest: {
    name: 'Web to Markdown',
    description: '一键将网页转换为 Markdown',
    version: '1.0.0',
    permissions: [
      'activeTab',
      'storage',
      'scripting',
      'clipboardWrite',
    ],
    commands: {
      'convert-page': {
        suggested_key: { default: 'Ctrl+Shift+M', mac: 'Command+Shift+M' },
        description: '转换当前页面为 Markdown'
      }
    },
    icons: {
      16: 'icon/16.png',
      32: 'icon/32.png',
      48: 'icon/48.png',
      128: 'icon/128.png'
    }
  },
  modules: ['@wxt-dev/module-react'],
});
```

### 8.2 默认设置对象

```typescript
// store/settingsStore.ts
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
  frontmatterTemplate: `---\ntitle: "{{title}}"\nsource: "{{url}}"\ndate: {{date}}\ntags: []\n---\n`,
};
```

---

## 9. 错误处理

### 9.1 错误场景及处理

| 场景 | 错误原因 | 处理方式 |
|------|----------|----------|
| 特权页面 | `chrome://`、`about:` 等 | EmptyState 提示"此类页面无法提取" |
| Content Script 未注入 | 页面尚未加载完 | 使用 `scripting.executeScript` 主动注入后重试 |
| Readability 解析失败 | 页面内容过少或结构异常 | 降级为 `document.body.innerHTML` + 提示用户 |
| 页面超时 | Content Script 3s 内未响应 | 提示"提取超时，请刷新页面重试" |
| 存储空间不足 | `chrome.storage` 超限 | 自动清理最旧历史记录 |
| 剪贴板写入失败 | 权限问题 | toast 提示"复制失败，请手动复制" |

### 9.2 超时处理

```typescript
// 所有向 Content Script 的消息请求统一加 3s 超时
const withTimeout = <T>(promise: Promise<T>, ms = 3000): Promise<T> => {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('REQUEST_TIMEOUT')), ms)
    )
  ]);
};
```

---

## 10. 开发阶段规划

### Phase 1 - MVP（核心可用）

**目标**：完成最小可用产品，核心转换链路跑通。

- [ ] WXT 项目初始化，配置 React + TailwindCSS
- [ ] Content Script：Readability 提取 + Turndown 转换
- [ ] Popup 基础布局：Header + 主内容区 + Toolbar
- [ ] 源码视图展示转换结果
- [ ] 复制到剪贴板功能
- [ ] 下载 .md 文件功能
- [ ] 基础错误处理（特权页面、提取失败）

### Phase 2 - 完整功能

**目标**：补全所有 PRD 中定义的功能。

- [ ] 预览视图（react-markdown + 代码高亮）
- [ ] 预览 / 源码视图切换
- [ ] Zustand 状态管理接入
- [ ] 设置面板（通用 + 转换规则）
- [ ] Frontmatter 模板功能
- [ ] 选区转换
- [ ] 历史记录（存储 + 展示）
- [ ] 快捷键支持
- [ ] 加载状态（骨架屏 + 进度条）

### Phase 3 - 打磨与发布

**目标**：优化体验，准备上架。

- [ ] 动画过渡（设置面板侧滑、复制反馈等）
- [ ] Firefox 兼容性测试
- [ ] 深色模式适配（跟随系统）
- [ ] 图标设计（16/32/48/128px）
- [ ] Chrome Web Store 上架材料（截图、描述）
- [ ] README + 用户文档

---

## 11. 附录：关键代码示例

### 11.1 extractor.ts

```typescript
import { Readability } from '@mozilla/readability';

export interface ExtractResult {
  title: string;
  content: string;
  url: string;
  siteName: string;
  excerpt: string;
  byline: string;
  length: number;
}

export function extractContent(doc: Document): ExtractResult | null {
  const docClone = doc.cloneNode(true) as Document;

  // 预处理：移除已知噪声元素
  const noiseSelectors = [
    'script', 'style', 'noscript', 'iframe',
    '[class*="cookie"]', '[class*="banner"]', '[id*="ad"]',
    '[aria-label="advertisement"]'
  ];
  noiseSelectors.forEach(sel => {
    docClone.querySelectorAll(sel).forEach(el => el.remove());
  });

  const reader = new Readability(docClone, {
    charThreshold: 20,
    keepClasses: false,
  });

  return reader.parse();
}

export function extractSelection(): string | null {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed) return null;

  const range = selection.getRangeAt(0);
  const div = document.createElement('div');
  div.appendChild(range.cloneContents());
  return div.innerHTML;
}
```

### 11.2 converter.ts

```typescript
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';
import type { Settings } from '../types';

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
  }

  // 链接处理规则
  if (!settings.includeLinks) {
    td.addRule('removeLinks', {
      filter: 'a',
      replacement: (content) => content,
    });
  }

  // 将相对 URL 转换为绝对 URL
  td.addRule('absoluteImages', {
    filter: 'img',
    replacement: (_, node) => {
      const img = node as HTMLImageElement;
      const src = img.getAttribute('src');
      const alt = img.getAttribute('alt') || '';
      if (!src || settings.imageHandling === 'skip') return '';
      // src 已被 content script 预处理为绝对路径
      return `![${alt}](${src})`;
    },
  });

  return td;
}

export function convert(html: string, settings: Settings): string {
  const td = createConverter(settings);
  return td.turndown(html);
}
```

### 11.3 postprocess.ts

```typescript
export function postprocess(markdown: string, settings: Settings): string {
  let result = markdown;

  // 过滤多余空行（最多保留 2 个连续空行）
  if (settings.filterEmptyLines) {
    result = result.replace(/\n{3,}/g, '\n\n');
  }

  // 追加来源 URL
  if (settings.addSourceUrl) {
    result = result + `\n\n---\n\n来源: ${settings._currentUrl}`;
  }

  return result.trim();
}
```

### 11.4 template.ts

```typescript
export function applyFrontmatter(
  markdown: string,
  meta: PageMeta,
  template: string
): string {
  const now = new Date();
  const date = now.toISOString().split('T')[0];
  const datetime = now.toISOString().replace('T', ' ').substring(0, 16);

  const result = template
    .replace(/\{\{title\}\}/g, meta.title.replace(/"/g, '\\"'))
    .replace(/\{\{url\}\}/g, meta.url)
    .replace(/\{\{date\}\}/g, date)
    .replace(/\{\{datetime\}\}/g, datetime)
    .replace(/\{\{site\}\}/g, meta.siteName || new URL(meta.url).hostname)
    .replace(/\{\{excerpt\}\}/g, meta.excerpt?.substring(0, 150) || '')
    .replace(/\{\{author\}\}/g, meta.byline || '');

  return result + '\n' + markdown;
}
```

### 11.5 Content Script 消息处理

```typescript
// entrypoints/content.ts
import { defineContentScript } from 'wxt/sandbox';
import { extractContent, extractSelection } from '../lib/extractor';

export default defineContentScript({
  matches: ['<all_urls>'],
  runAt: 'document_idle',

  main() {
    browser.runtime.onMessage.addListener((message, _sender, sendResponse) => {
      switch (message.type) {
        case 'PING':
          sendResponse({ success: true });
          break;

        case 'EXTRACT_CONTENT': {
          const result = extractContent(document);
          if (result) {
            // 将所有图片 src 转为绝对路径
            sendResponse({ success: true, data: result });
          } else {
            sendResponse({ success: false, error: 'PARSE_FAILED' });
          }
          break;
        }

        case 'EXTRACT_SELECTION': {
          const html = extractSelection();
          if (html) {
            sendResponse({ success: true, data: { html } });
          } else {
            sendResponse({ success: false, error: 'NO_SELECTION' });
          }
          break;
        }
      }
      return true; // 保持消息通道异步开放
    });
  }
});
```

---

*文档版本: 1.0 | 最后更新: 2024*
