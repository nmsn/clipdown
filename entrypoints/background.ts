import { defineBackground } from 'wxt/sandbox';

export default defineBackground({
  main() {
    // 监听快捷键命令
    browser.commands.onCommand.addListener(async (command) => {
      if (command === 'convert-page') {
        // 获取当前活动标签页
        const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
        
        if (tab?.id && tab.url) {
          // 打开 Popup
          browser.action.openPopup?.().catch(() => {
            // 某些浏览器不支持 openPopup，忽略错误
          });
        }
      }
    });

    // 监听标签页更新，可用于清理状态
    browser.tabs.onUpdated.addListener((tabId, changeInfo) => {
      if (changeInfo.status === 'loading') {
        // 可以在这里清理特定标签页的状态
      }
    });
  },
});
