import { NextResponse } from "next/server";
import { getAllPosts, addPost, deletePost, BlogPost } from "@/lib/posts";

export async function GET() {
  return NextResponse.json({ posts: getAllPosts() });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, slug, metaDescription, keywords, excerpt, content } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    const cleanSlug = (slug || title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newPost: BlogPost = {
      slug: cleanSlug,
      title,
      metaDescription:
        metaDescription || `${title} - Complete MaanWinGame SEO guide.`,
      keywords: Array.isArray(keywords)
        ? keywords
        : ["maanwingame", cleanSlug.replace(/-/g, " ")],
      excerpt: excerpt || content.slice(0, 140) + "...",
      content,
      createdAt: new Date().toISOString(),
    };

    const posts = addPost(newPost);
    return NextResponse.json({ post: newPost, posts }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Slug is required" }, { status: 400 });
  }
  const posts = deletePost(slug);
  return NextResponse.json({ posts });
}
