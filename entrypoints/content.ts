import { defineContentScript } from 'wxt/sandbox';
import { extractContent, extractSelection, getPageMeta } from '../lib/extractor';
import type { Message, MessageResponse, ExtractResult } from '../types';

export default defineContentScript({
  matches: ['<all_urls>'],
  runAt: 'document_idle',

  main() {
    browser.runtime.onMessage.addListener(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (message: any, _sender, sendResponse: (response: MessageResponse) => void) => {
        const typedMessage = message as Message;
        switch (typedMessage.type) {
          case 'PING':
            sendResponse({ success: true });
            break;

          case 'EXTRACT_CONTENT': {
            try {
              const result = extractContent(document);
              if (result) {
                sendResponse({ success: true, data: result });
              } else {
                // 降级方案：提取 body 内容
                const bodyHtml = document.body.innerHTML;
                const meta = getPageMeta();
                const fallbackResult: ExtractResult = {
                  title: meta.title,
                  content: bodyHtml,
                  url: meta.url,
                  siteName: meta.siteName,
                  excerpt: meta.excerpt,
                  byline: meta.byline,
                  length: bodyHtml.length,
                  favicon: meta.favicon,
                };
                sendResponse({
                  success: true,
                  data: fallbackResult,
                });
              }
            } catch (error) {
              sendResponse({
                success: false,
                error: error instanceof Error ? error.message : 'PARSE_FAILED',
              });
            }
            break;
          }

          case 'EXTRACT_SELECTION': {
            try {
              const html = extractSelection();
              if (html) {
                sendResponse({ success: true, data: { html } });
              } else {
                sendResponse({ success: false, error: 'NO_SELECTION' });
              }
            } catch (error) {
              sendResponse({
                success: false,
                error: error instanceof Error ? error.message : 'SELECTION_ERROR',
              });
            }
            break;
          }

          case 'GET_META': {
            try {
              const meta = getPageMeta();
              sendResponse({ success: true, data: meta });
            } catch (error) {
              sendResponse({
                success: false,
                error: error instanceof Error ? error.message : 'META_ERROR',
              });
            }
            break;
          }

          default:
            sendResponse({ success: false, error: 'UNKNOWN_MESSAGE_TYPE' });
        }

        // 保持消息通道异步开放
        return true;
      }
    );
  },
});
