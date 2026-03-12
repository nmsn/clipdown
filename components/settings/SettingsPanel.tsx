import { useState } from 'react';
import GeneralSettings from './GeneralSettings';
import ConversionSettings from './ConversionSettings';
import TemplateSettings from './TemplateSettings';

interface SettingsPanelProps {
  onClose: () => void;
}

type TabType = 'general' | 'conversion' | 'template';

const TABS: { id: TabType; label: string }[] = [
  { id: 'general', label: '通用' },
  { id: 'conversion', label: '转换' },
  { id: 'template', label: '模板' },
];

export default function SettingsPanel({ onClose }: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('general');

  return (
    <div className="absolute inset-0 bg-bg-base z-50 animate-slide-in">
      {/* Header */}
      <div className="h-12 px-4 flex items-center justify-between border-b border-border-default bg-bg-surface">
        <div className="flex items-center gap-2">
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-bg-hover text-text-tertiary hover:text-text-primary transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="font-display font-medium text-text-primary">设置</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border-subtle bg-bg-surface">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-3 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? 'text-accent-primary'
                : 'text-text-tertiary hover:text-text-secondary'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-primary" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="h-[calc(100%-96px)] overflow-y-auto">
        {activeTab === 'general' && <GeneralSettings />}
        {activeTab === 'conversion' && <ConversionSettings />}
        {activeTab === 'template' && <TemplateSettings />}
      </div>
    </div>
  );
}
