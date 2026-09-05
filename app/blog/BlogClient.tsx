"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface PostItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  contentHtml?: string;
  publishedAt: string | Date;
  createdAt: string | Date;
}

interface BlogClientProps {
  posts: PostItem[];
}

export default function BlogClient({ posts }: BlogClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("All");

  // Derive categories/tags dynamically or fallback to core topics
  const availableTags = ["All", "JavaScript", "React", "Next.js", "CSS", "Performance"];

  // Filter posts based on search query & selected tag
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.excerpt && post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()));

    if (selectedTag === "All") return matchesSearch;

    // Check if tag is in title or excerpt
    const matchesTag =
      post.title.toLowerCase().includes(selectedTag.toLowerCase()) ||
      (post.excerpt && post.excerpt.toLowerCase().includes(selectedTag.toLowerCase()));

    return matchesSearch && matchesTag;
  });

  const featuredPost = posts[0];
  const displayPosts = searchQuery || selectedTag !== "All" ? filteredPosts : posts.slice(1);

  return (
    <div className="space-y-16">
      {/* SEARCH AND CATEGORY FILTER BAR */}
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Search Input Box */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all opacity-70"></div>
          <div className="relative flex items-center bg-slate-900/90 border border-slate-800 focus-within:border-indigo-500/70 rounded-2xl px-5 py-4 shadow-2xl backdrop-blur-xl transition-all">
            <svg
              className="w-5 h-5 text-slate-400 mr-3.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search tutorials by keyword (e.g. React, Closures, Performance)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none text-sm sm:text-base font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-slate-400 hover:text-white text-xs font-mono bg-slate-800 px-2 py-1 rounded-lg ml-2"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Topic Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {availableTags.map((tag) => {
            const isActive = selectedTag === tag;
            return (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105"
                    : "bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
                }`}
              >
                {tag === "All" ? "✨ All Topics" : `#${tag}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* FEATURED POST HERO SPOTLIGHT (only when no search filter active) */}
      {!searchQuery && selectedTag === "All" && featuredPost && (
        <section className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600/30 via-purple-600/20 to-pink-600/30 rounded-3xl blur-2xl group-hover:opacity-100 transition duration-500 pointer-events-none"></div>

          <div className="relative bg-gradient-to-br from-slate-900/95 via-indigo-950/40 to-slate-900/95 border border-indigo-500/30 group-hover:border-indigo-500/60 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-2xl transition-all duration-300 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 uppercase tracking-widest">
                  ★ FEATURED SPOTLIGHT
                </span>
                <span className="text-xs font-mono text-slate-400">
                  ⚡ 5 min read
                </span>
              </div>
              <span className="text-xs font-mono text-slate-400">
                {new Date(featuredPost.publishedAt || featuredPost.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white group-hover:text-indigo-300 transition-colors leading-tight">
                <Link href={`/blog/${featuredPost.slug}`}>
                  {featuredPost.title}
                </Link>
              </h2>
              {featuredPost.excerpt && (
                <p className="text-slate-300 text-base sm:text-xl leading-relaxed max-w-4xl font-normal">
                  {featuredPost.excerpt}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-sm shadow-md">
                  TC
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Think And Code Editorial</p>
                  <p className="text-[11px] text-slate-400 font-mono">Frontend Architecture Series</p>
                </div>
              </div>

              <Link
                href={`/blog/${featuredPost.slug}`}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm transition-all shadow-lg shadow-indigo-600/30 flex items-center gap-2 group/btn cursor-pointer"
              >
                <span>Read Full Article</span>
                <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ARTICLES GRID SECTION */}
      <section className="space-y-8">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-5">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {searchQuery || selectedTag !== "All"
              ? `Filtered Articles (${filteredPosts.length})`
              : "Latest Articles & Tutorials"}
          </h3>
          <span className="text-xs font-mono text-slate-400">
            Showing {displayPosts.length} posts
          </span>
        </div>

        {displayPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayPosts.map((post) => (
              <div
                key={post.id}
                className="group relative bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between backdrop-blur-xl overflow-hidden"
              >
                {/* Top Glowing Gradient Accent Bar on Hover */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full font-semibold uppercase tracking-wider">
                      Tutorial
                    </span>
                    <span className="text-slate-500">
                      {new Date(post.publishedAt || post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h4>

                  {post.excerpt && (
                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-slate-800/60 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400">
                    ⚡ 4 min read
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-indigo-400 font-bold text-sm hover:text-indigo-300 transition-colors group/link"
                  >
                    <span>Read</span>
                    <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-slate-900/40 rounded-3xl border border-slate-800 p-12 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-3xl mx-auto">
              🔍
            </div>
            <h4 className="text-xl font-bold text-white">No Matching Articles Found</h4>
            <p className="text-slate-400 max-w-md mx-auto text-sm">
              We couldn't find any articles matching "{searchQuery}". Try searching with different keywords like "React", "JavaScript", or "CSS".
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedTag("All");
              }}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
