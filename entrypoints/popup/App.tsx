import { useEffect, useState, useCallback } from 'react';
import { useResultStore } from '../../store/resultStore';
import { useSettingsStore } from '../../store/settingsStore';
import { isPrivilegedUrl, withTimeout } from '../../lib/utils';
import { convert } from '../../lib/converter';
import { postprocess } from '../../lib/postprocess';
import { applyFrontmatter } from '../../lib/template';
import type { Message, MessageResponse, ExtractResult } from '../../types';
import Header from '../../components/popup/Header';
import StatusBar from '../../components/popup/StatusBar';
import Toolbar from '../../components/popup/Toolbar';
import Preview from '../../components/popup/Preview';
import SourceView from '../../components/popup/SourceView';
import EmptyState from '../../components/popup/EmptyState';
import SettingsPanel from '../../components/settings/SettingsPanel';

export default function App() {
  const {
    markdown,
    meta,
    isLoading,
    error,
    viewMode,
    isSelection,
    setMarkdown,
    setMeta,
    setLoading,
    setError,
    setViewMode,
    setIsSelection,
    reset,
  } = useResultStore();

  const { settings, addHistory } = useSettingsStore();
  const [showSettings, setShowSettings] = useState(false);
  const [copied, setCopied] = useState(false);

  // 发送消息到 Content Script
  const sendMessage = useCallback(async <T,>(message: Message): Promise<MessageResponse<T>> => {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    
    if (!tab?.id) {
      return { success: false, error: 'NO_ACTIVE_TAB' };
    }

    try {
      const response = await withTimeout(
        browser.tabs.sendMessage(tab.id, message) as Promise<MessageResponse<T>>,
        5000
      );
      return response;
    } catch (err) {
      return { success: false, error: err instanceof Error ? err.message : 'TIMEOUT' };
    }
  }, []);

  // 提取页面内容
  const extractContent = useCallback(async (selectionOnly = false) => {
    reset();
    setLoading(true);
    setError(null);

    // 检查是否为特权页面
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (tab?.url && isPrivilegedUrl(tab.url)) {
      setLoading(false);
      setError('PRIVILEGED_PAGE');
      return;
    }

    try {
      // 先尝试 PING 检测 Content Script 是否已注入
      const pingResponse = await sendMessage({ type: 'PING' });
      
      if (!pingResponse.success) {
        // Content Script 未注入，尝试注入
        if (tab?.id) {
          await browser.scripting.executeScript({
            target: { tabId: tab.id },
            files: ['/content-scripts/content.js'],
          });
          // 等待脚本加载
          await new Promise((resolve) => setTimeout(resolve, 500));
        }
      }

      // 提取选区或全文
      let response: MessageResponse<ExtractResult | { html: string }>;

      if (selectionOnly) {
        const selectionResponse = await sendMessage<{ html: string }>({ type: 'EXTRACT_SELECTION' });
        if (selectionResponse.success && selectionResponse.data) {
          setIsSelection(true);
          // 对选区内容进行转换
          const html = (selectionResponse.data as { html: string }).html;
          const metaResponse = await sendMessage<{ title: string; url: string; favicon: string }>({ type: 'GET_META' });
          
          let convertedMarkdown = convert(html, settings);
          convertedMarkdown = postprocess(convertedMarkdown, settings, metaResponse.data?.url);
          
          if (settings.frontmatterEnabled && metaResponse.data) {
            const pageMeta = {
              title: metaResponse.data.title || 'Selected Content',
              url: metaResponse.data.url || '',
              siteName: '',
              excerpt: '',
              byline: '',
            };
            convertedMarkdown = applyFrontmatter(convertedMarkdown, pageMeta, settings.frontmatterTemplate);
          }
          
          setMarkdown(convertedMarkdown);
          setMeta({
            title: metaResponse.data?.title || 'Selected Content',
            url: metaResponse.data?.url || '',
            siteName: '',
            excerpt: '',
            byline: '',
          });
          setLoading(false);
          return;
        } else {
          // 选区提取失败，回退到全文
          setIsSelection(false);
        }
      }

      // 提取全文
      response = await sendMessage<ExtractResult>({ type: 'EXTRACT_CONTENT' });

      if (!response.success || !response.data) {
        setLoading(false);
        setError(response.error || 'EXTRACT_FAILED');
        return;
      }

      const result = response.data as ExtractResult;
      
      // 转换为 Markdown
      let convertedMarkdown = convert(result.content, settings);
      convertedMarkdown = postprocess(convertedMarkdown, settings, result.url);

      // 应用 Frontmatter
      if (settings.frontmatterEnabled) {
        const pageMeta = {
          title: result.title,
          url: result.url,
          siteName: result.siteName,
          excerpt: result.excerpt,
          byline: result.byline,
        };
        convertedMarkdown = applyFrontmatter(convertedMarkdown, pageMeta, settings.frontmatterTemplate);
      }

      setMarkdown(convertedMarkdown);
      setMeta({
        title: result.title,
        url: result.url,
        siteName: result.siteName,
        excerpt: result.excerpt,
        byline: result.byline,
      });

      // 保存到历史记录
      if (settings.saveHistory) {
        addHistory({
          title: result.title,
          url: result.url,
          markdown: convertedMarkdown,
          favicon: result.favicon,
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'UNKNOWN_ERROR');
    } finally {
      setLoading(false);
    }
  }, [sendMessage, settings, setMarkdown, setMeta, setLoading, setError, setIsSelection, reset, addHistory]);

  // 初始化时自动提取
  useEffect(() => {
    if (settings.autoExtract) {
      extractContent();
    }
  }, [settings.autoExtract, extractContent]);

  // 复制到剪贴板
  const handleCopy = async () => {
    if (!markdown) return;
    
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // 复制失败
    }
  };

  // 下载文件
  const handleDownload = () => {
    if (!markdown || !meta) return;
    
    const date = new Date().toISOString().split('T')[0];
    const cleanTitle = meta.title.replace(/[<>:"/\\|?*]/g, '').trim() || 'untitled';
    const filename = `${cleanTitle}-${date}.md`;
    
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  // 切换视图
  const handleViewModeChange = (mode: 'preview' | 'source') => {
    setViewMode(mode);
  };

  // 打开设置
  const handleOpenSettings = () => {
    setShowSettings(true);
  };

  // 关闭设置
  const handleCloseSettings = () => {
    setShowSettings(false);
  };

  // 重试
  const handleRetry = () => {
    extractContent();
  };

  // 切换全文/选区
  const handleToggleSelection = () => {
    extractContent(!isSelection);
  };

  return (
    <div className="w-[420px] h-[560px] bg-bg-base flex flex-col overflow-hidden">
      {/* Header */}
      <Header
        viewMode={viewMode}
        onViewModeChange={handleViewModeChange}
        onOpenSettings={handleOpenSettings}
        isLoading={isLoading}
      />

      {/* 选区提示 */}
      {isSelection && (
        <div className="px-4 py-2 bg-accent-muted border-b border-border-subtle flex items-center justify-between">
          <span className="text-xs text-accent-primary font-medium">
            ⚡ 已仅转换选区内容
          </span>
          <button
            onClick={handleToggleSelection}
            className="text-xs text-text-secondary hover:text-text-primary transition-colors"
          >
            切换到全文
          </button>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-accent-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm text-text-secondary">正在提取...</p>
            </div>
          </div>
        ) : error ? (
          <EmptyState error={error} onRetry={handleRetry} />
        ) : markdown ? (
          viewMode === 'preview' ? (
            <Preview markdown={markdown} />
          ) : (
            <SourceView
              markdown={markdown}
              onChange={setMarkdown}
            />
          )
        ) : (
          <EmptyState onExtract={() => extractContent()} />
        )}
      </div>

      {/* Toolbar */}
      <Toolbar
        onCopy={handleCopy}
        onDownload={handleDownload}
        copied={copied}
        disabled={!markdown}
      />

      {/* Status Bar */}
      <StatusBar
        charCount={markdown.length}
        sourceUrl={meta?.url}
      />

      {/* Settings Panel */}
      {showSettings && (
        <SettingsPanel onClose={handleCloseSettings} />
      )}
    </div>
  );
}
