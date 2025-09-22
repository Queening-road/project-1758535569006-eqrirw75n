"use client";

import { motion } from "framer-motion";
import Navigation from "../components/navigation";
import BlogCard from "../components/blog-card";
import { blogPosts } from "../lib/blog-data";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-6 mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                技术博客
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              记录学习历程，分享技术心得和思考感悟
            </p>
            <div className="flex justify-center">
              <div className="bg-muted px-4 py-2 rounded-lg">
                <span className="text-muted-foreground">共 {blogPosts.length} 篇文章</span>
              </div>
            </div>
          </motion.div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            持续更新中，敬请期待更多精彩内容...
          </p>
        </div>
      </footer>
    </div>
  );
}