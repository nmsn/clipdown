import { useSettingsStore } from '../../store/settingsStore';

export default function ConversionSettings() {
  const { settings, updateSettings } = useSettingsStore();

  return (
    <div className="p-4 space-y-6">
      {/* Heading Style */}
      <div>
        <div className="text-sm font-medium text-text-primary mb-2">标题风格</div>
        <div className="flex gap-2">
          {[
            { value: 'atx' as const, label: '# ATX' },
            { value: 'setext' as const, label: 'Setext' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => updateSettings({ headingStyle: option.value })}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                settings.headingStyle === option.value
                  ? 'bg-accent-primary text-white'
                  : 'bg-bg-sunken text-text-secondary hover:bg-bg-hover'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bullet List Marker */}
      <div>
        <div className="text-sm font-medium text-text-primary mb-2">无序列表符号</div>
        <div className="flex gap-2">
          {[
            { value: '-' as const, label: '- 短横线' },
            { value: '*' as const, label: '* 星号' },
            { value: '+' as const, label: '+ 加号' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => updateSettings({ bulletListMarker: option.value })}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                settings.bulletListMarker === option.value
                  ? 'bg-accent-primary text-white'
                  : 'bg-bg-sunken text-text-secondary hover:bg-bg-hover'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Code Block Style */}
      <div>
        <div className="text-sm font-medium text-text-primary mb-2">代码块风格</div>
        <div className="flex gap-2">
          {[
            { value: 'fenced' as const, label: '围栏 ```' },
            { value: 'indented' as const, label: '缩进' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => updateSettings({ codeBlockStyle: option.value })}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                settings.codeBlockStyle === option.value
                  ? 'bg-accent-primary text-white'
                  : 'bg-bg-sunken text-text-secondary hover:bg-bg-hover'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Link Style */}
      <div>
        <div className="text-sm font-medium text-text-primary mb-2">链接风格</div>
        <div className="flex gap-2">
          {[
            { value: 'inlined' as const, label: '内联 [text](url)' },
            { value: 'referenced' as const, label: '引用 [text][1]' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => updateSettings({ linkStyle: option.value })}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                settings.linkStyle === option.value
                  ? 'bg-accent-primary text-white'
                  : 'bg-bg-sunken text-text-secondary hover:bg-bg-hover'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Image Handling */}
      <div>
        <div className="text-sm font-medium text-text-primary mb-2">图片处理</div>
        <select
          value={settings.imageHandling}
          onChange={(e) => updateSettings({ imageHandling: e.target.value as 'url' | 'skip' | 'base64' })}
          className="w-full h-10 px-3 bg-bg-sunken border border-border-default rounded-lg text-sm text-text-primary focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20"
        >
          <option value="url">保留图片 URL</option>
          <option value="skip">跳过所有图片</option>
          <option value="base64">转换为 Base64</option>
        </select>
      </div>

      {/* Toggle Options */}
      <div className="space-y-4">
        {/* Filter Empty Lines */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-text-primary">过滤多余空行</div>
            <div className="text-xs text-text-tertiary mt-0.5">限制连续空行数量</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.filterEmptyLines}
              onChange={(e) => updateSettings({ filterEmptyLines: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-bg-sunken rounded-full peer peer-checked:bg-accent-primary peer-focus:ring-2 peer-focus:ring-accent-primary/20 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
          </label>
        </div>

        {/* Include Images */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-text-primary">包含图片</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.includeImages}
              onChange={(e) => updateSettings({ includeImages: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-bg-sunken rounded-full peer peer-checked:bg-accent-primary peer-focus:ring-2 peer-focus:ring-accent-primary/20 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
          </label>
        </div>

        {/* Include Links */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-text-primary">保留链接</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.includeLinks}
              onChange={(e) => updateSettings({ includeLinks: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-bg-sunken rounded-full peer peer-checked:bg-accent-primary peer-focus:ring-2 peer-focus:ring-accent-primary/20 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
          </label>
        </div>

        {/* Include Tables */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-text-primary">保留表格</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.includeTables}
              onChange={(e) => updateSettings({ includeTables: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-bg-sunken rounded-full peer peer-checked:bg-accent-primary peer-focus:ring-2 peer-focus:ring-accent-primary/20 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
          </label>
        </div>

        {/* Include Code Blocks */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-text-primary">保留代码块</div>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.includeCodeBlocks}
              onChange={(e) => updateSettings({ includeCodeBlocks: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-bg-sunken rounded-full peer peer-checked:bg-accent-primary peer-focus:ring-2 peer-focus:ring-accent-primary/20 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
          </label>
        </div>
      </div>
    </div>
  );
}
