import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPostBySlug } from "@/lib/posts";
import { seoPages } from "@/data/seo-pages";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found | MaanWinGame" };

  return {
    title: `${post.title} | MaanWinGame Blog`,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const blocks = post.content.split("\n\n");

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0b0f19]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 font-extrabold text-lg">
              M
            </span>
            <span className="text-xl font-bold text-white">
              Maan<span className="text-amber-400">Win</span>
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm text-slate-300">
            <Link href="/" className="hover:text-amber-400">Home</Link>
            <Link href="/blog" className="hover:text-amber-400">Blog</Link>
            <Link href="/admin" className="hover:text-amber-400">Admin</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-12">
        <nav className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-400">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-amber-400">Blog</Link>
          <span>/</span>
          <span className="text-amber-400 truncate">{post.title}</span>
        </nav>

        <article className="space-y-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            {post.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            {post.keywords.map((kw) => (
              <span
                key={kw}
                className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 text-xs font-medium"
              >
                {kw}
              </span>
            ))}
          </div>

          <div className="space-y-4 pt-4 text-slate-300 leading-relaxed">
            {blocks.map((block, i) => {
              if (block.startsWith("## ")) {
                return (
                  <h2 key={i} className="text-2xl font-bold text-white pt-4">
                    {block.replace("## ", "")}
                  </h2>
                );
              }
              return <p key={i}>{block}</p>;
            })}
          </div>
        </article>

        <section className="mt-12 pt-8 border-t border-slate-800">
          <h2 className="text-lg font-bold text-white mb-4">
            Explore More MaanWinGame Pages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {seoPages.slice(0, 6).map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="rounded-xl bg-slate-900 border border-slate-800 p-3.5 text-sm text-slate-300 hover:text-amber-400 hover:border-amber-500/40"
              >
                {p.title}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
