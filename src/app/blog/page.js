import React from 'react';
import Link from 'next/link';

import { getBlogPosts } from '../../lib/wordpress';
export default async function BlogPage() {
  const posts = await getBlogPosts();
  if (!posts || posts.length === 0) {
    return <h1>No blog posts found</h1>;
  }

  return (
    <main className="blog-page">
      <h1>Blog</h1>
      <div className="blog-grid">
        {posts.map((post) => (
          <Link
            href={`/blog/${post.slug}`}
            key={post.id}
            className="blog-card"
          >
            {post.image && (
              <img src={post.image} alt={post.title} />
            )}
            <h2>
              {post.title}
            </h2>
          </Link>
        ))}
      </div>
    </main>
  );
}
