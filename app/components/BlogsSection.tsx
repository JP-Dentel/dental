"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchSanityPosts,
  getCategoryTone,
  type SanityBlogPost,
} from "../lib/sanity";
import Reveal from "./Reveal";

export default function BlogsSection() {
  const [posts, setPosts] = useState<SanityBlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetchSanityPosts()
      .then((allPosts) => {
        if (!active) return;
        const featured = allPosts.filter((p) => p.featured);
        const picked =
          featured.length >= 3
            ? featured.slice(0, 3)
            : [
                ...featured,
                ...allPosts.filter((p) => !p.featured),
              ].slice(0, 3);
        setPosts(picked);
      })
      .catch(() => {
        if (!active) return;
        setPosts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="blogs"
      className="w-full scroll-mt-24 overflow-x-clip px-5 py-14 md:py-16"
      style={{ backgroundColor: "var(--jp-blog-bg, #f6f3fc)" }}
      aria-labelledby="jp-blogs-heading"
    >
      <div className="mx-auto w-full max-w-295">
        <Reveal className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center">
          <span className="jp-sec-eyebrow">Dental Blogs</span>
          <h2 id="jp-blogs-heading" className="jp-sec-title">
            <span aria-hidden="true" className="mr-2">
              📖
            </span>
            <span className="text-[#1C2947]">Helpful</span>{" "}
            <span className="text-black">Dental Blogs &amp; Guides</span>
          </h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Simple, dentist-reviewed tips on kids&apos; oral health, cavity
            prevention, and calm family dental treatments.
          </p>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-3xl border border-[#1C2947]/8 bg-white shadow-[0_10px_28px_rgba(28,41,71,0.05)]"
                aria-hidden="true"
              >
                <div className="aspect-[16/10] w-full animate-pulse bg-[#ece8f6]" />
                <div className="space-y-3 p-6">
                  <div className="h-3 w-28 animate-pulse rounded-full bg-[#ece8f6]" />
                  <div className="h-5 w-full animate-pulse rounded-full bg-[#ece8f6]" />
                  <div className="h-4 w-4/5 animate-pulse rounded-full bg-[#f3f0fa]" />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="mx-auto max-w-2xl rounded-3xl border border-[#1C2947]/8 bg-white px-6 py-10 text-center shadow-[0_10px_28px_rgba(28,41,71,0.05)]">
            <p className="font-heading text-[22px] font-semibold text-[#14213D]">
              New Dental Blogs Coming Soon
            </p>
            <p className="mx-auto mt-2 max-w-lg text-[15px] leading-[1.65] text-[#4b5563]">
              We are publishing fresh pediatric and family dental guides here
              shortly. Check back soon or explore our treatments.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#1C2947] px-6 py-3 text-[14px] font-bold text-white transition hover:bg-[#648430]"
              >
                Visit Blogs Page →
              </Link>
              <Link
                href="/#services"
                className="inline-flex items-center gap-2 rounded-full border border-[#1C2947]/15 bg-white px-6 py-3 text-[14px] font-bold text-[#1C2947] transition hover:border-[#0e8e97] hover:text-[#0e8e97]"
              >
                Explore Treatments
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, idx) => {
                const tone = getCategoryTone(post.category);
                const href = `/blog/post?slug=${encodeURIComponent(post.slug)}`;
                return (
                  <Reveal
                    key={post._id}
                    variant="up"
                    delayMs={idx * 80}
                    className="h-full"
                  >
                    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#1C2947]/8 bg-white shadow-[0_10px_28px_rgba(28,41,71,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(28,41,71,0.11)]">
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
                            <time dateTime={post.publishedAt}>
                              {post.displayDate}
                            </time>
                          )}
                          {post.displayDate && <span aria-hidden="true">•</span>}
                          <span>{post.readTime}</span>
                        </div>

                        <h3 className="font-heading text-[20px] font-semibold leading-[1.3] text-[#14213D]">
                          <Link
                            href={href}
                            className="transition-colors hover:text-[#648430]"
                          >
                            {post.title}
                          </Link>
                        </h3>

                        {post.excerpt && (
                          <p className="mt-2.5 flex-1 text-[14.5px] leading-[1.65] text-[#4b5563]">
                            {post.excerpt}
                          </p>
                        )}

                        <Link
                          href={href}
                          className="mt-5 inline-flex w-fit items-center gap-1.5 text-[14px] font-bold text-[#0e8e97] transition-all hover:gap-2.5 hover:text-[#1C2947]"
                        >
                          <span>Read Article</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delayMs={180} className="mt-10 flex justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#1C2947] px-7 py-3.5 text-[14.5px] font-bold text-white shadow-[0_10px_24px_rgba(28,41,71,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#648430] hover:shadow-[0_14px_28px_rgba(100,132,48,0.28)]"
              >
                <span>View All Blogs</span>
                <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}
