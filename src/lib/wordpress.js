const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API;

function formatPost(post) {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title.rendered,
    content: post.content.rendered,
    image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || "", raw: post,
  };
}

export async function getPageBySlug(slug) {
  const res = await fetch(
    `${API_URL}/pages?slug=${slug}`,
    {
      cache: "no-store",
    }
  );
  if (!res.ok) {
    throw new Error("Failed to fetch page");
  }
  const data = await res.json();
  return data[0];
}

export async function getBlogPosts() {
  const res = await fetch(
    `${API_URL}/blog?_embed`,
    {
      cache: "no-store",
    }
  );
  const data = await res.json();
  return data.map(formatPost);
}

export async function getBlogPostBySlug(slug) {
  const res = await fetch(
    `${API_URL}/blog?slug=${slug}&_embed`,
    {
      cache: "no-store",
    }
  );
  const data = await res.json();
  if (!data.length) {
    return null;
  }
  return formatPost(data[0]);
}

const WP_API = "http://localhost/oceanbox-backend/wp-json/wp/v2";

export async function getMediaById(id) {
  if (!id) return null;

  const response = await fetch(`${WP_API}/media/${id}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    return null;
  }

  return response.json();
}

export async function getHomePage() {
  const response = await fetch(`${WP_API}/pages/8`, {
    next: { revalidate: 60 },
  });
  if (!response.ok) {
    throw new Error("Failed to fetch homepage");
  }
  return response.json();
}