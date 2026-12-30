"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  fetchSanityPosts,
  getCategoryTone,
  type SanityBlogPost,
} from "../lib/sanity";

export default function BlogListClient({
  initialPosts = [],
}: {
  initialPosts?: SanityBlogPost[];
}) {
  const [posts, setPosts] = useState<SanityBlogPost[]>(initialPosts);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hasLoadedLive, setHasLoadedLive] = useState(initialPosts.length > 0);

  useEffect(() => {
    let active = true;

    fetchSanityPosts()
      .then((data) => {
        if (!active) return;
        setPosts(data);
      })
      .catch(() => {
        // Keep build-time posts (or clean "No Blogs Available" state) without showing error banners.
      })
      .finally(() => {
        if (active) setHasLoadedLive(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((post) => post.category)));
    return ["All", ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return posts;
    return posts.filter((post) => post.category === selectedCategory);
  }, [posts, selectedCategory]);

  if (posts.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#1C2947]/10 bg-white px-6 py-14 text-center shadow-[0_10px_28px_rgba(28,41,71,0.06)]">
        <span
          aria-hidden="true"
          className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2edff] text-2xl"
        >
          📖
        </span>
        <h2 className="font-heading text-[24px] font-semibold text-[#14213D]">
          No Blogs Available
        </h2>
        <p className="mx-auto mt-2.5 max-w-lg text-[15px] leading-[1.7] text-[#4b5563]">
          {hasLoadedLive
            ? "New pediatric and family dental guides from JP Dental Care in Paramathi Velur, Namakkal will be published here soon. In the meantime, explore our dental treatments."
            : "Checking for the latest dental guides from JP Dental Care. Meanwhile, explore our kids and adult dental treatments below."}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/services/kids"
            className="rounded-full bg-[#0e8e97] px-5 py-2.5 text-[13.5px] font-bold text-white transition hover:bg-[#0b727a]"
          >
            Kids Dental Care →
          </Link>
          <Link
            href="/services/adult"
            className="rounded-full bg-[#14213D] px-5 py-2.5 text-[13.5px] font-bold text-white transition hover:bg-[#648430]"
          >
            Adult Dental Care →
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-[#1C2947]/15 bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#14213D] transition hover:border-[#0e8e97] hover:text-[#0e8e97]"
          >
            About Our Clinic
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {categories.length > 1 && (
        <div
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter blogs by category"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full border px-5 py-2 text-[13.5px] font-bold transition-all duration-200 ${
                  isActive
                    ? "border-[#1C2947] bg-[#1C2947] text-white shadow-[0_6px_16px_rgba(28,41,71,0.18)]"
                    : "border-[#1C2947]/15 bg-white text-[#1C2947] hover:border-[#0e8e97] hover:text-[#0e8e97]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => {
          const tone = getCategoryTone(post.category);
          const href = `/blog/post?slug=${encodeURIComponent(post.slug)}`;
          return (
            <article
              key={post._id}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#1C2947]/8 bg-white shadow-[0_10px_28px_rgba(28,41,71,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(28,41,71,0.11)]"
            >
              <Link
                href={href}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-[#edf6f7]"
                aria-label={post.title}
              >
                {post.imageUrl ? (
                  <img
                    src={post.imageUrl}
                    alt={post.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-[#e6f6f7] to-[#f2edff] font-heading text-lg font-semibold text-[#1C2947]">
                    JP Dental Care
                  </div>
                )}
                <span
                  className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11.5px] font-bold tracking-wide shadow-sm"
                  style={{
                    backgroundColor: tone.bg,
                    color: tone.text,
                  }}
                >
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-2 text-[12.5px] font-medium text-[#4b5563]">
                  {post.displayDate && (
                    <time dateTime={post.publishedAt}>{post.displayDate}</time>
                  )}
                  {post.displayDate && <span aria-hidden="true">•</span>}
                  <span>{post.readTime}</span>
                </div>

                <h2 className="font-heading text-[20px] font-semibold leading-[1.3] text-[#14213D]">
                  <Link
                    href={href}
                    className="transition-colors hover:text-[#648430]"
                  >
                    {post.title}
                  </Link>
                </h2>

                {post.excerpt && (
                  <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-[#4b5563]">
                    {post.excerpt}
                  </p>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-[#1C2947]/8 pt-4">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#0e8e97] transition-all hover:gap-2.5 hover:text-[#1C2947]"
                  >
                    <span>Read Article</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <span className="text-[12px] font-semibold text-[#4b5563]">
                    {post.authorName}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
