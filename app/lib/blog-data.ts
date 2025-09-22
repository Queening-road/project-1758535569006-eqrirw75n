export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  image?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Next.js 15 新特性详解",
    excerpt: "探索 Next.js 15 带来的全新功能，包括 App Router 的改进、新的缓存策略和性能优化。",
    content: `
# Next.js 15 新特性详解

Next.js 15 是一个重要的版本更新，带来了许多令人兴奋的新功能和改进。

## App Router 的改进

App Router 在 Next.js 15 中得到了进一步优化：

- **更好的性能**：服务端组件的渲染速度提升了 30%
- **简化的路由**：新的文件约定让路由配置更加直观
- **增强的缓存**：智能缓存策略减少了不必要的重新渲染

## 新的缓存策略

\`\`\`javascript
// 新的缓存配置
export const revalidate = 3600; // 1小时

export default async function Page() {
  const data = await fetch('/api/data', {
    next: { revalidate: 3600 }
  });

  return <div>{data}</div>;
}
\`\`\`

## 性能优化

Next.js 15 在性能方面做了大量优化：

1. **更快的构建时间**：平均构建时间减少 40%
2. **更小的包体积**：通过 tree-shaking 优化
3. **更好的 SEO**：自动生成 sitemap 和 robots.txt

> 这些改进让 Next.js 成为构建现代 web 应用的更好选择。

## 总结

Next.js 15 是一个值得升级的版本，它在保持向后兼容的同时，带来了显著的性能提升和开发体验改进。
    `,
    date: "2024-01-15",
    readTime: "5 分钟",
    tags: ["Next.js", "React", "Web开发", "前端"]
  },
  {
    id: "2",
    title: "TypeScript 高级类型技巧",
    excerpt: "深入了解 TypeScript 的高级类型系统，学习如何使用条件类型、映射类型和模板字面量类型。",
    content: `
# TypeScript 高级类型技巧

TypeScript 的类型系统非常强大，掌握高级类型技巧可以让我们写出更安全、更优雅的代码。

## 条件类型

条件类型允许我们根据条件选择不同的类型：

\`\`\`typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<string>; // true
type B = IsString<number>; // false
\`\`\`

## 映射类型

映射类型可以从现有类型创建新类型：

\`\`\`typescript
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Optional<T> = {
  [P in keyof T]?: T[P];
};
\`\`\`

## 模板字面量类型

TypeScript 4.1 引入了模板字面量类型：

\`\`\`typescript
type EventName<T extends string> = \`on\${Capitalize<T>}\`;

type MouseEvent = EventName<"click">; // "onClick"
type KeyEvent = EventName<"keydown">; // "onKeydown"
\`\`\`

## 实际应用

这些高级类型在实际开发中非常有用：

\`\`\`typescript
// API 响应类型
type ApiResponse<T> = {
  success: true;
  data: T;
} | {
  success: false;
  error: string;
};

// 使用
function handleResponse<T>(response: ApiResponse<T>) {
  if (response.success) {
    // TypeScript 知道这里 response.data 存在
    console.log(response.data);
  } else {
    // TypeScript 知道这里 response.error 存在
    console.error(response.error);
  }
}
\`\`\`

掌握这些技巧，可以让我们更好地利用 TypeScript 的类型系统。
    `,
    date: "2024-01-10",
    readTime: "8 分钟",
    tags: ["TypeScript", "类型系统", "编程技巧"]
  },
  {
    id: "3",
    title: "现代 CSS 布局技术",
    excerpt: "探索 CSS Grid、Flexbox 和 Container Queries 等现代布局技术，构建响应式的用户界面。",
    content: `
# 现代 CSS 布局技术

现代 CSS 提供了强大的布局工具，让我们能够轻松创建复杂的响应式布局。

## CSS Grid

CSS Grid 是二维布局系统的完美解决方案：

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}
\`\`\`

## Flexbox

Flexbox 非常适合一维布局：

\`\`\`css
.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
\`\`\`

## Container Queries

Container Queries 让我们可以基于容器大小而不是视口大小来应用样式：

\`\`\`css
@container (min-width: 400px) {
  .card {
    display: flex;
    flex-direction: row;
  }
}
\`\`\`

## 最佳实践

1. **移动优先**：从小屏幕开始设计
2. **语义化 HTML**：使用正确的 HTML 元素
3. **可访问性**：确保所有用户都能使用

这些技术的组合使用，可以创建出既美观又实用的用户界面。
    `,
    date: "2024-01-05",
    readTime: "6 分钟",
    tags: ["CSS", "布局", "响应式设计", "前端"]
  }
];

export const authorInfo = {
  name: "张三",
  title: "全栈开发工程师",
  bio: "热爱技术，专注于现代 Web 开发。擅长 React、Next.js、TypeScript 等技术栈。喜欢分享技术心得和生活感悟。",
  avatar: "/avatar.jpg",
  social: {
    github: "https://github.com",
    twitter: "https://twitter.com",
    email: "hello@example.com",
    linkedin: "https://linkedin.com"
  }
};