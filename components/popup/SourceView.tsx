import { useState, useEffect, useRef } from 'react';

interface SourceViewProps {
  markdown: string;
  onChange: (markdown: string) => void;
}

export default function SourceView({ markdown, onChange }: SourceViewProps) {
  const [localValue, setLocalValue] = useState(markdown);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 同步外部 markdown 变化
  useEffect(() => {
    setLocalValue(markdown);
  }, [markdown]);

  // 处理变化
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    onChange(newValue);
  };

  // 处理 Tab 键
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newValue = localValue.substring(0, start) + '  ' + localValue.substring(end);
      
      setLocalValue(newValue);
      onChange(newValue);

      // 恢复光标位置
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      }, 0);
    }
  };

  return (
    <div className="h-full overflow-hidden p-4">
      <textarea
        ref={textareaRef}
        value={localValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="w-full h-full p-3 bg-bg-sunken border border-border-default rounded-lg resize-none font-mono text-sm text-text-primary leading-relaxed focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all"
        placeholder="Markdown 源码..."
        spellCheck={false}
      />
    </div>
  );
}
