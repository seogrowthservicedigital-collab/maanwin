"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { seoPages } from "@/data/seo-pages";

interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  keywords: string[];
  excerpt: string;
  content: string;
  createdAt: string;
}

export default function AdminPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [topic, setTopic] = useState("");
  const [keyword, setKeyword] = useState("maanwingame");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [content, setContent] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const fetchPosts = async () => {
    const res = await fetch("/api/posts");
    const data = await res.json();
    setPosts(data.posts || []);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleAiGenerate = async () => {
    if (!topic.trim()) return;
    setLoadingAi(true);
    setMessage("");
    try {
      const res = await fetch("/api/ai-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, keyword }),
      });
      const data = await res.json();
      if (data.generated) {
        setTitle(data.generated.title);
        setSlug(data.generated.slug);
        setMetaDescription(data.generated.metaDescription);
        setContent(data.generated.content);
        setMessage("AI generated SEO blog post! Review and click Publish.");
      }
    } finally {
      setLoadingAi(false);
    }
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content) return;
    setSaving(true);
    setMessage("");
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          metaDescription,
          keywords: [keyword, "maanwingame"],
          content,
        }),
      });
      if (res.ok) {
        setMessage("Blog post published successfully!");
        setTopic("");
        setTitle("");
        setSlug("");
        setMetaDescription("");
        setContent("");
        await fetchPosts();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (postSlug: string) => {
    await fetch(`/api/posts?slug=${encodeURIComponent(postSlug)}`, {
      method: "DELETE",
    });
    await fetchPosts();
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100">
      <header className="border-b border-slate-800 bg-[#0b0f19]/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-white">
            Maan<span className="text-amber-400">Win</span>{" "}
            <span className="text-xs font-normal text-slate-400 ml-2">
              AI Blog &amp; SEO Admin
            </span>
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/" className="text-slate-300 hover:text-white">Home</Link>
            <Link href="/blog" className="text-slate-300 hover:text-white">View Blog</Link>
            <Link href="/sitemap.xml" className="text-amber-400 hover:underline">Sitemap</Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* AI Generator + Editor */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-white mb-2">
            AI Blog Generator &amp; Publisher
          </h1>
          <p className="text-sm text-slate-400 mb-6">
            Generate SEO-optimized MaanWinGame blog posts in one click and publish them live.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-slate-950 border border-slate-800">
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Topic (e.g. Wingo 1 Minute Trick)"
              className="rounded-lg bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
            />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Main Keyword (e.g. maanwingame)"
              className="rounded-lg bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white"
            />
            <button
              type="button"
              onClick={handleAiGenerate}
              disabled={loadingAi}
              className="rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-sm px-4 py-2.5 hover:brightness-110 disabled:opacity-50"
            >
              {loadingAi ? "Generating..." : "✨ AI Generate SEO Post"}
            </button>
          </div>

          {message && (
            <div className="mb-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-4 py-2.5 text-sm text-emerald-300">
              {message}
            </div>
          )}

          <form onSubmit={handlePublish} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Post Title"
                className="rounded-lg bg-slate-950 border border-slate-800 px-4 py-2.5 text-sm text-white"
              />
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="URL Slug (auto-generated if empty)"
                className="rounded-lg bg-slate-950 border border-slate-800 px-4 py-2.5 text-sm text-white"
              />
            </div>
            <input
              type="text"
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              placeholder="SEO Meta Description"
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-4 py-2.5 text-sm text-white"
            />
            <textarea
              required
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Blog content (supports ## Headings)"
              className="w-full rounded-lg bg-slate-950 border border-slate-800 px-4 py-3 text-sm text-white"
            />
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm hover:brightness-110"
            >
              {saving ? "Publishing..." : "Publish Blog Post"}
            </button>
          </form>
        </section>

        {/* Published Posts */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
          <h2 className="text-xl font-bold text-white mb-4">
            Published Blog Posts ({posts.length})
          </h2>
          <div className="space-y-3">
            {posts.map((p) => (
              <div
                key={p.slug}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-950 border border-slate-800 p-4"
              >
                <div>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="font-semibold text-white hover:text-amber-400"
                  >
                    {p.title}
                  </Link>
                  <p className="text-xs text-slate-400">/blog/{p.slug}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Link
                    href={`/blog/${p.slug}`}
                    className="text-xs text-amber-400 hover:underline"
                  >
                    Open
                  </Link>
                  <button
                    onClick={() => handleDelete(p.slug)}
                    className="text-xs text-red-400 hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 35+ SEO Pages Overview */}
        <section className="rounded-2xl bg-slate-900 border border-slate-800 p-6">
          <h2 className="text-xl font-bold text-white mb-4">
            SEO Landing Pages ({seoPages.length} Active URLs)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {seoPages.map((p) => (
              <Link
                key={p.slug}
                href={`/${p.slug}`}
                className="text-xs px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 hover:text-amber-400 truncate"
              >
                /{p.slug}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
