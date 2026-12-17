import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { seoPages } from "@/data/seo-pages";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "MaanWinGame Blog – Guides, Tricks & Updates",
  description:
    "Read the latest MaanWinGame blog posts, Wingo colour prediction tips, APK download guides, and winning strategies.",
  keywords: ["maanwingame blog", "maanwingame", "wingo tricks", "aviator game"],
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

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
            <Link href="/blog" className="text-amber-400 font-semibold">Blog</Link>
            <Link href="/admin" className="hover:text-amber-400">Admin Panel</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              MaanWinGame Blog
            </h1>
            <p className="text-slate-400 mt-1">
              SEO guides, game strategies, and platform updates for MaanWinGame.
            </p>
          </div>
          <Link
            href="/admin"
            className="px-4 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm hover:brightness-110"
          >
            + AI Blog Admin
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6 hover:border-amber-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-xs text-amber-400 font-semibold">
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
                <h2 className="text-xl font-bold text-white mt-2 mb-2">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-amber-400">
                Read Article →
              </span>
            </Link>
          ))}
        </div>

        {/* Internal Links to All 35+ SEO Pages */}
        <section className="border-t border-slate-800 pt-10">
          <h2 className="text-2xl font-bold text-white mb-4">
            All MaanWinGame Guides ({seoPages.length} Pages)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {seoPages.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition-all truncate"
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
