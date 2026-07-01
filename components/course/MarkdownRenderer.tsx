import Link from 'next/link';
import path from 'path';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  markdown: string;
  lessonRelativePath: string;
}

function getAssetUrl(lessonRelativePath: string, src: string) {
  if (/^(https?:)?\/\//i.test(src)) {
    return src;
  }

  const lessonDirectory = path.posix.dirname(lessonRelativePath);
  const resolvedPath = path.posix.normalize(path.posix.join(lessonDirectory, src));
  return `/api/course-asset?path=${encodeURIComponent(resolvedPath)}`;
}

export function MarkdownRenderer({ markdown, lessonRelativePath }: MarkdownRendererProps) {
  return (
    <div className="prose prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          a: ({ href, children }) => {
            if (!href) return <span>{children}</span>;

            if (href.startsWith('/')) {
              return <Link href={href}>{children}</Link>;
            }

            if (!/^(https?:)?\/\//i.test(href)) {
              return (
                <a href={getAssetUrl(lessonRelativePath, href)} target="_blank" rel="noreferrer">
                  {children}
                </a>
              );
            }

            return (
              <a href={href} target="_blank" rel="noreferrer">
                {children}
              </a>
            );
          },
          img: ({ src, alt }) => {
            if (!src) return null;

            return (
              <img
                src={getAssetUrl(lessonRelativePath, src)}
                alt={alt || 'Изображение урока'}
                loading="lazy"
              />
            );
          },
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
