import { useSettingsStore } from '../../store/settingsStore';

export default function GeneralSettings() {
  const { settings, updateSettings, resetSettings } = useSettingsStore();

  return (
    <div className="p-4 space-y-6">
      {/* Auto Extract */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-text-primary">自动提取</div>
          <div className="text-xs text-text-tertiary mt-0.5">打开插件时自动提取页面内容</div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={settings.autoExtract}
            onChange={(e) => updateSettings({ autoExtract: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-bg-sunken rounded-full peer peer-checked:bg-accent-primary peer-focus:ring-2 peer-focus:ring-accent-primary/20 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
        </label>
      </div>

      {/* Default View */}
      <div>
        <div className="text-sm font-medium text-text-primary mb-2">默认视图</div>
        <div className="flex gap-2">
          {[
            { value: 'preview' as const, label: '预览' },
            { value: 'source' as const, label: '源码' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => updateSettings({ defaultView: option.value })}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                settings.defaultView === option.value
                  ? 'bg-accent-primary text-white'
                  : 'bg-bg-sunken text-text-secondary hover:bg-bg-hover'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Save History */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-text-primary">保存历史记录</div>
          <div className="text-xs text-text-tertiary mt-0.5">自动保存最近的转换记录</div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={settings.saveHistory}
            onChange={(e) => updateSettings({ saveHistory: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-bg-sunken rounded-full peer peer-checked:bg-accent-primary peer-focus:ring-2 peer-focus:ring-accent-primary/20 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
        </label>
      </div>

      {/* History Limit */}
      {settings.saveHistory && (
        <div>
          <div className="text-sm font-medium text-text-primary mb-2">历史记录上限</div>
          <select
            value={settings.historyLimit}
            onChange={(e) => updateSettings({ historyLimit: parseInt(e.target.value) })}
            className="w-full h-10 px-3 bg-bg-sunken border border-border-default rounded-lg text-sm text-text-primary focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20"
          >
            <option value={10}>10 条</option>
            <option value={20}>20 条</option>
            <option value={50}>50 条</option>
            <option value={100}>100 条</option>
          </select>
        </div>
      )}

      {/* Add Source URL */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-text-primary">追加来源 URL</div>
          <div className="text-xs text-text-tertiary mt-0.5">在 Markdown 末尾添加来源链接</div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={settings.addSourceUrl}
            onChange={(e) => updateSettings({ addSourceUrl: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-bg-sunken rounded-full peer peer-checked:bg-accent-primary peer-focus:ring-2 peer-focus:ring-accent-primary/20 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
        </label>
      </div>

      {/* Divider */}
      <div className="border-t border-border-subtle" />

      {/* Reset */}
      <button
        onClick={resetSettings}
        className="w-full py-2.5 bg-bg-sunken border border-border-default rounded-lg text-sm text-text-secondary hover:bg-bg-hover hover:text-text-primary transition-colors"
      >
        重置为默认设置
      </button>
    </div>
  );
}
