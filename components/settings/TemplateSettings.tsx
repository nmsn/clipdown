import { useState } from 'react';
import { useSettingsStore } from '../../store/settingsStore';
import { validateTemplate } from '../../lib/template';

const TEMPLATE_VARIABLES = [
  { name: '{{title}}', desc: '页面标题' },
  { name: '{{url}}', desc: '页面 URL' },
  { name: '{{date}}', desc: '当前日期 (YYYY-MM-DD)' },
  { name: '{{datetime}}', desc: '当前日期时间' },
  { name: '{{site}}', desc: '站点名称' },
  { name: '{{excerpt}}', desc: '正文摘要 (前150字)' },
  { name: '{{author}}', desc: '作者' },
];

const DEFAULT_TEMPLATE = `---
title: "{{title}}"
source: "{{url}}"
date: {{date}}
tags: []
---
`;

export default function TemplateSettings() {
  const { settings, updateSettings } = useSettingsStore();
  const [templateError, setTemplateError] = useState<string | null>(null);

  const handleTemplateChange = (value: string) => {
    const validation = validateTemplate(value);
    if (!validation.valid) {
      setTemplateError(validation.error || null);
    } else {
      setTemplateError(null);
    }
    updateSettings({ frontmatterTemplate: value });
  };

  return (
    <div className="p-4 space-y-6">
      {/* Enable Frontmatter */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-text-primary">启用 Frontmatter</div>
          <div className="text-xs text-text-tertiary mt-0.5">在 Markdown 开头添加 YAML 元数据</div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={settings.frontmatterEnabled}
            onChange={(e) => updateSettings({ frontmatterEnabled: e.target.checked })}
            className="sr-only peer"
          />
          <div className="w-9 h-5 bg-bg-sunken rounded-full peer peer-checked:bg-accent-primary peer-focus:ring-2 peer-focus:ring-accent-primary/20 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
        </label>
      </div>

      {/* Template Editor */}
      {settings.frontmatterEnabled && (
        <>
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-medium text-text-primary">模板编辑</div>
              <button
                onClick={() => handleTemplateChange(DEFAULT_TEMPLATE)}
                className="text-xs text-accent-primary hover:text-accent-warm transition-colors"
              >
                重置为默认
              </button>
            </div>
            <textarea
              value={settings.frontmatterTemplate}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className={`w-full h-32 p-3 bg-bg-sunken border rounded-lg text-sm font-mono text-text-primary leading-relaxed focus:outline-none focus:ring-2 transition-all resize-none ${
                templateError
                  ? 'border-action-danger focus:border-action-danger focus:ring-action-danger/20'
                  : 'border-border-default focus:border-accent-primary focus:ring-accent-primary/20'
              }`}
              placeholder="输入 Frontmatter 模板..."
            />
            {templateError && (
              <p className="text-xs text-action-danger mt-1">{templateError}</p>
            )}
          </div>

          {/* Available Variables */}
          <div>
            <div className="text-sm font-medium text-text-primary mb-2">可用变量</div>
            <div className="bg-bg-sunken rounded-lg p-3 space-y-2">
              {TEMPLATE_VARIABLES.map((variable) => (
                <div key={variable.name} className="flex items-center justify-between">
                  <code className="text-xs bg-bg-elevated px-1.5 py-0.5 rounded text-accent-primary font-mono">
                    {variable.name}
                  </code>
                  <span className="text-xs text-text-tertiary">{variable.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div>
            <div className="text-sm font-medium text-text-primary mb-2">预览效果</div>
            <div className="bg-bg-sunken rounded-lg p-3">
              <pre className="text-xs text-text-secondary font-mono whitespace-pre-wrap overflow-x-auto">
                {settings.frontmatterTemplate
                  .replace('{{title}}', '示例文章标题')
                  .replace('{{url}}', 'https://example.com/article')
                  .replace('{{date}}', new Date().toISOString().split('T')[0])
                  .replace('{{datetime}}', new Date().toISOString().replace('T', ' ').substring(0, 16))
                  .replace('{{site}}', 'Example Site')
                  .replace('{{excerpt}}', '这是一段示例文章摘要，用于展示 Frontmatter 模板的预览效果...')
                  .replace('{{author}}', '作者名')}
              </pre>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
