import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { seoPages, getSeoPageBySlug } from "@/data/seo-pages";

export async function generateStaticParams() {
  return seoPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPageBySlug(slug);
  if (!page) return { title: "Not Found | MaanWinGame" };

  return {
    title: page.title,
    description: page.metaDescription,
    keywords: [page.keyword, "maanwingame", "maan win game", page.category],
    alternates: {
      canonical: `/${page.slug}`,
    },
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      type: "article",
    },
  };
}

export default async function SeoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getSeoPageBySlug(slug);
  if (!page) notFound();

  const relatedPages = page.relatedSlugs
    .map((s) => getSeoPageBySlug(s))
    .filter(Boolean);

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
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <Link href="/" className="hover:text-amber-400">Home</Link>
            <Link href="/blog" className="hover:text-amber-400">Blog</Link>
            <Link href="/maanwingame-apk-download" className="hover:text-amber-400">APK Download</Link>
            <Link href="/maanwingame-wingo-tricks" className="hover:text-amber-400">Wingo Tricks</Link>
            <Link href="/admin" className="hover:text-amber-400">Admin</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-slate-200 hover:text-white">
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 text-sm font-semibold"
            >
              Register
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-12">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-400">Home</Link>
          <span>/</span>
          <span className="text-slate-300">{page.category}</span>
          <span>/</span>
          <span className="text-amber-400 truncate">{page.keyword}</span>
        </nav>

        <article className="space-y-8">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-semibold mb-4">
              {page.category} • {page.keyword}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              {page.h1}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {page.intro}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/register"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-sm"
            >
              Play on MaanWinGame
            </Link>
            <Link
              href="/login"
              className="px-6 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white font-semibold text-sm hover:bg-slate-700"
            >
              MaanWinGame Login
            </Link>
          </div>

          <div className="space-y-6 pt-4">
            {page.sections.map((sec) => (
              <section
                key={sec.heading}
                className="rounded-2xl bg-slate-900/70 border border-slate-800 p-6"
              >
                <h2 className="text-xl font-bold text-white mb-2">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        </article>

        {/* Internal Linking Section */}
        <section className="mt-12 pt-8 border-t border-slate-800">
          <h2 className="text-xl font-bold text-white mb-4">
            Related MaanWinGame Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedPages.map((rel) =>
              rel ? (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}`}
                  className="rounded-xl bg-slate-900 border border-slate-800 p-4 hover:border-amber-500/40 transition-all"
                >
                  <span className="text-xs text-amber-400 font-semibold">
                    {rel.category}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1">{rel.title}</h3>
                </Link>
              ) : null
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        <p>© {new Date().getFullYear()} MaanWinGame. All rights reserved.</p>
      </footer>
    </div>
  );
}
