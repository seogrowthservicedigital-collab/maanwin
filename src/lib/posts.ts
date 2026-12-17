import fs from "fs";
import path from "path";

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  excerpt: string;
  content: string;
  createdAt: string;
}

const postsFilePath = path.join(process.cwd(), "src", "data", "posts.json");

export function getAllPosts(): BlogPost[] {
  try {
    const raw = fs.readFileSync(postsFilePath, "utf-8");
    const posts: BlogPost[] = JSON.parse(raw);
    return posts.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  } catch {
    return [];
  }
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function savePosts(posts: BlogPost[]): void {
  fs.writeFileSync(postsFilePath, JSON.stringify(posts, null, 2), "utf-8");
}

export function addPost(post: BlogPost): BlogPost[] {
  const posts = getAllPosts().filter((p) => p.slug !== post.slug);
  posts.unshift(post);
  savePosts(posts);
  return posts;
}

export function deletePost(slug: string): BlogPost[] {
  const posts = getAllPosts().filter((p) => p.slug !== slug);
  savePosts(posts);
  return posts;
}
