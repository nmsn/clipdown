import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

interface PreviewProps {
  markdown: string;
}

export default function Preview({ markdown }: PreviewProps) {
  return (
    <div className="h-full overflow-auto p-4">
      <article className="prose prose-sm max-w-none prose-headings:font-display prose-headings:font-medium prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-p:text-text-secondary prose-a:text-accent-primary prose-a:no-underline hover:prose-a:underline prose-code:bg-bg-sunken prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none prose-pre:bg-code-block prose-pre:text-white prose-pre:rounded-lg prose-pre:overflow-x-auto prose-blockquote:border-l-accent-primary prose-blockquote:bg-accent-muted prose-blockquote:py-1 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-img:rounded-lg prose-img:max-w-full">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={{
            // 自定义链接在新标签页打开
            a: ({ href, children }) => (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            ),
            // 自定义图片
            img: ({ src, alt }) => (
              <img src={src} alt={alt} className="max-w-full h-auto rounded-lg" loading="lazy" />
            ),
            // 自定义代码块
            pre: ({ children }) => (
              <pre className="bg-code-block text-white rounded-lg p-4 overflow-x-auto text-sm">
                {children}
              </pre>
            ),
            // 自定义内联代码
            code: ({ className, children, ...props }) => {
              const match = /language-(\w+)/.exec(className || '');
              const isInline = !match && !className?.includes('hljs');
              
              if (isInline) {
                return (
                  <code className="bg-bg-sunken px-1.5 py-0.5 rounded text-sm" {...props}>
                    {children}
                  </code>
                );
              }
              
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
            // 自定义表格
            table: ({ children }) => (
              <div className="overflow-x-auto my-4">
                <table className="min-w-full border-collapse">{children}</table>
              </div>
            ),
            th: ({ children }) => (
              <th className="border border-border-default bg-bg-sunken px-3 py-2 text-left text-sm font-medium">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="border border-border-default px-3 py-2 text-sm">
                {children}
              </td>
            ),
          }}
        >
          {markdown}
        </ReactMarkdown>
      </article>
    </div>
  );
}
