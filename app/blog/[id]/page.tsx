"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import Navigation from "../../components/navigation";
import { blogPosts } from "../../lib/blog-data";
import { notFound } from "next/navigation";

export default function BlogPostPage() {
  const params = useParams();
  const postId = params.id as string;

  const post = blogPosts.find(p => p.id === postId);

  if (!post) {
    notFound();
  }

  // Convert markdown-like content to JSX
  const formatContent = (content: string) => {
    const lines = content.trim().split('\n');
    const elements: React.ReactElement[] = [];
    let currentCodeBlock = '';
    let inCodeBlock = false;
    let key = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (line.startsWith('```')) {
        if (inCodeBlock) {
          // End of code block
          elements.push(
            <pre key={key++} className="bg-card border border-border rounded-lg p-4 overflow-x-auto my-6">
              <code className="text-sm">{currentCodeBlock}</code>
            </pre>
          );
          currentCodeBlock = '';
          inCodeBlock = false;
        } else {
          // Start of code block
          inCodeBlock = true;
        }
        continue;
      }

      if (inCodeBlock) {
        currentCodeBlock += line + '\n';
        continue;
      }

      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={key++} className="text-3xl font-bold mt-8 mb-4 first:mt-0">
            {line.substring(2)}
          </h1>
        );
      } else if (line.startsWith('## ')) {
        elements.push(
          <h2 key={key++} className="text-2xl font-semibold mt-6 mb-3">
            {line.substring(3)}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        elements.push(
          <h3 key={key++} className="text-xl font-medium mt-5 mb-2">
            {line.substring(4)}
          </h3>
        );
      } else if (line.startsWith('> ')) {
        elements.push(
          <blockquote key={key++} className="border-l-4 border-primary pl-4 my-4 italic text-muted-foreground">
            {line.substring(2)}
          </blockquote>
        );
      } else if (line.match(/^\d+\./)) {
        const listItems = [line];
        let j = i + 1;
        while (j < lines.length && lines[j].match(/^\d+\./)) {
          listItems.push(lines[j]);
          j++;
        }
        elements.push(
          <ol key={key++} className="list-decimal list-inside space-y-1 my-4">
            {listItems.map((item, idx) => (
              <li key={idx}>{item.replace(/^\d+\.\s*/, '')}</li>
            ))}
          </ol>
        );
        i = j - 1;
      } else if (line.startsWith('- ')) {
        const listItems = [line];
        let j = i + 1;
        while (j < lines.length && lines[j].startsWith('- ')) {
          listItems.push(lines[j]);
          j++;
        }
        elements.push(
          <ul key={key++} className="list-disc list-inside space-y-1 my-4">
            {listItems.map((item, idx) => (
              <li key={idx}>{item.substring(2)}</li>
            ))}
          </ul>
        );
        i = j - 1;
      } else if (line.trim() !== '') {
        // Regular paragraph
        const processedLine = line.replace(/`([^`]+)`/g, '<code class="bg-muted px-1 py-0.5 rounded text-sm">$1</code>');
        elements.push(
          <p key={key++} className="mb-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: processedLine }} />
        );
      } else {
        // Empty line
        elements.push(<br key={key++} />);
      }
    }

    return elements;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <article className="pt-24 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <ol className="flex space-x-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary">首页</Link></li>
              <li>/</li>
              <li><Link href="/blog" className="hover:text-primary">博客</Link></li>
              <li>/</li>
              <li className="text-foreground">{post.title}</li>
            </ol>
          </motion.nav>

          {/* Article Header */}
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("zh-CN", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.header>

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg max-w-none"
          >
            {formatContent(post.content)}
          </motion.div>

          {/* Article Footer */}
          <motion.footer
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 pt-8 border-t border-border"
          >
            <div className="flex justify-between items-center">
              <Link
                href="/blog"
                className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                返回博客列表
              </Link>

              <div className="text-sm text-muted-foreground">
                感谢阅读！
              </div>
            </div>
          </motion.footer>
        </div>
      </article>
    </div>
  );
}