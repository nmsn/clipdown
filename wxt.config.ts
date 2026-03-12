import { defineConfig } from 'wxt';

export default defineConfig({
  modules: ['@wxt-dev/module-react'],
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
});
