import { getBlogPostBySlug } from "../../../lib/wordpress";

export default async function Page({ params }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return <h1>Post not found</h1>;
  }
  return (
    <main className="single-blog">
      <h1>
        {post.title}
      </h1>
      {post.image && (
        <img src={post.image} alt={post.title} />
      )}
      <div
        dangerouslySetInnerHTML={{
          __html: post.content,
        }}
      />
    </main>
  );
}
