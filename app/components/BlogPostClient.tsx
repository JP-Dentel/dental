"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import BookAppointmentButton from "./BookAppointmentButton";
import PortableTextRenderer from "./PortableTextRenderer";
import { CLINIC_INFO } from "../data/clinic";
import {
  fetchSanityPostBySlug,
  fetchSanityPosts,
  getCategoryTone,
  type SanityBlogPost,
} from "../lib/sanity";

export default function BlogPostClient() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") ?? "";

  const [post, setPost] = useState<SanityBlogPost | null>(null);
  const [relatedPosts, setRelatedPosts] = useState<SanityBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    if (!slug) {
      setPost(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    Promise.all([fetchSanityPostBySlug(slug), fetchSanityPosts()])
      .then(([currentPost, allPosts]) => {
        if (!active) return;
        setPost(currentPost);

        if (currentPost) {
          document.title = `${currentPost.title} | ${CLINIC_INFO.name}`;
          const postCanonicalUrl = `${CLINIC_INFO.siteUrl}/blog/post?slug=${encodeURIComponent(currentPost.slug)}`;
          let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
          if (!canonicalLink) {
            canonicalLink = document.createElement("link");
            canonicalLink.rel = "canonical";
            document.head.appendChild(canonicalLink);
          }
          canonicalLink.href = postCanonicalUrl;

          const others = allPosts.filter((p) => p.slug !== currentPost.slug);
          const sameCategory = others.filter(
            (p) => p.category === currentPost.category
          );
          const differentCategory = others.filter(
            (p) => p.category !== currentPost.category
          );
          setRelatedPosts([...sameCategory, ...differentCategory].slice(0, 3));
        } else {
          setRelatedPosts([]);
        }
      })
      .catch(() => {
        if (!active) return;
        setPost(null);
        setError(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16">
        <div className="space-y-4" aria-hidden="true">
          <div className="h-4 w-40 animate-pulse rounded-full bg-[#e6edf2]" />
          <div className="h-10 w-5/6 animate-pulse rounded-xl bg-[#e6edf2]" />
          <div className="h-5 w-full animate-pulse rounded-full bg-[#eef3f7]" />
          <div className="mt-6 aspect-[16/9] w-full animate-pulse rounded-3xl bg-[#e6edf2]" />
          <div className="mt-6 space-y-3">
            <div className="h-4 w-full animate-pulse rounded-full bg-[#eef3f7]" />
            <div className="h-4 w-11/12 animate-pulse rounded-full bg-[#eef3f7]" />
            <div className="h-4 w-4/5 animate-pulse rounded-full bg-[#eef3f7]" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <div className="rounded-3xl border border-[#1C2947]/10 bg-white p-10 shadow-[0_12px_30px_rgba(28,41,71,0.06)]">
          <h1 className="font-heading text-[28px] font-semibold text-[#14213D]">
            No Blog Available
          </h1>
          <p className="mt-3 text-[15.5px] leading-[1.7] text-[#4b5563]">
            Browse all published pediatric and family dental guides from JP
            Dental Care, Paramathi Velur, Namakkal.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/blog"
              className="rounded-full bg-[#1C2947] px-6 py-3 text-[14px] font-bold text-white transition hover:bg-[#648430]"
            >
              ← Browse All Blogs
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-[#1C2947]/15 bg-white px-6 py-3 text-[14px] font-bold text-[#1C2947] transition hover:border-[#0e8e97] hover:text-[#0e8e97]"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const tone = getCategoryTone(post.category);

  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.imageUrl ?? undefined,
    datePublished: post.publishedAt || undefined,
    keywords: post.keywords.length > 0 ? post.keywords.join(", ") : undefined,
    author: {
      "@type": "Person",
      name: post.authorName,
      jobTitle: post.authorRole,
    },
    publisher: {
      "@type": "Dentist",
      name: CLINIC_INFO.name,
      url: CLINIC_INFO.siteUrl,
    },
    mainEntityOfPage: `${CLINIC_INFO.siteUrl}/blog/post?slug=${encodeURIComponent(post.slug)}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogPostingSchema),
        }}
      />

      <article className="w-full px-5 pb-14 pt-10 md:pt-14">
        <div className="mx-auto max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#4b5563]"
          >
            <Link href="/" className="transition-colors hover:text-[#648430]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/blog"
              className="transition-colors hover:text-[#648430]"
            >
              Blogs
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#1C2947]">{post.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-[13px] font-medium text-[#4b5563]">
            <span
              className="rounded-full px-3.5 py-1 text-[12px] font-bold"
              style={{
                backgroundColor: tone.bg,
                color: tone.text,
              }}
            >
              {post.category}
            </span>
            {post.displayDate && (
              <time dateTime={post.publishedAt}>{post.displayDate}</time>
            )}
            {post.displayDate && <span aria-hidden="true">•</span>}
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-4 font-heading text-[clamp(28px,4vw,44px)] font-semibold leading-[1.16] tracking-[-0.02em] text-[#14213D]">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-4 text-[17px] leading-[1.7] text-[#39435a]">
              {post.excerpt}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#1C2947]/10 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#14213D] font-heading text-[14px] font-bold text-white">
                JP
              </div>
              <div>
                <p className="text-[14.5px] font-bold text-[#14213D]">
                  Reviewed by {post.authorName}
                </p>
                <p className="text-[12.5px] text-[#4b5563]">
                  {post.authorRole}
                </p>
              </div>
            </div>
            <Link
              href="/blog"
              className="text-[13.5px] font-bold text-[#0e8e97] hover:text-[#1C2947]"
            >
              ← All Blogs
            </Link>
          </div>

          {post.imageUrl && (
            <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl bg-[#edf6f7] shadow-[0_14px_34px_rgba(28,41,71,0.1)]">
              <img
                src={post.imageUrl}
                alt={post.imageAlt}
                className="h-full w-full object-cover object-center"
              />
            </div>
          )}

          {post.keyTakeaways.length > 0 && (
            <div
              className="mt-8 rounded-2xl border p-6"
              style={{
                backgroundColor: tone.bg,
                borderColor: `${tone.accent}26`,
              }}
            >
              <h2
                className="font-heading text-[18px] font-semibold"
                style={{ color: tone.text }}
              >
                Key Takeaways
              </h2>
              <ul className="mt-3 space-y-2 text-[15px] leading-[1.6] text-[#1C2947]">
                {post.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: tone.accent }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8">
            <PortableTextRenderer blocks={post.body} />
          </div>

          {post.faqs.length > 0 && (
            <section className="mt-12 rounded-3xl border border-[#1C2947]/10 bg-white p-6 shadow-[0_8px_24px_rgba(28,41,71,0.05)] md:p-8">
              <h2 className="font-heading text-[22px] font-semibold text-[#14213D]">
                Quick Questions Patients Ask
              </h2>
              <div className="mt-5 space-y-5 divide-y divide-[#1C2947]/8">
                {post.faqs.map((faq, idx) => (
                  <div key={faq.question} className={idx > 0 ? "pt-5" : ""}>
                    <h3 className="font-heading text-[17px] font-semibold text-[#14213D]">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.7] text-[#4b5563]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-[#14213D] p-7 text-white shadow-[0_16px_36px_rgba(20,33,61,0.16)] md:p-8">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#74E8C4]">
                {post.relatedService ? "Related Treatment" : CLINIC_INFO.name}
              </p>
              <h2 className="mt-1.5 font-heading text-[23px] font-semibold">
                {post.relatedService
                  ? post.relatedService.label
                  : "Have a Question About Your Smile?"}
              </h2>
              <p className="mt-2 text-[15px] leading-[1.65] text-white/85">
                {post.relatedService?.description ??
                  `Book a calm consultation at ${CLINIC_INFO.name}, ${CLINIC_INFO.city} for personalised dental care.`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {post.relatedService && (
                <Link
                  href={post.relatedService.href}
                  className="rounded-full bg-white px-5 py-2.5 text-[14px] font-bold text-[#14213D] transition hover:bg-[#e6f6f7]"
                >
                  Explore Treatment →
                </Link>
              )}
              <BookAppointmentButton
                serviceName={post.relatedService?.label}
                className="cursor-pointer rounded-full bg-[#648430] px-5 py-2.5 text-[14px] font-bold text-white transition hover:bg-[#789040]"
              >
                Book Consultation
              </BookAppointmentButton>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-[14px] font-bold text-white transition hover:bg-white/20"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <p className="mt-6 text-center text-[12.5px] leading-relaxed text-[#4b5563]">
            Medical Note: This blog provides general educational information and
            does not replace an in-person dental examination.
          </p>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="w-full border-t border-[#1C2947]/8 bg-[#f6f3fc] px-5 py-14">
          <div className="mx-auto max-w-295">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="jp-sec-eyebrow">Keep Reading</span>
                <h2 className="mt-1 font-heading text-[26px] font-semibold text-[#14213D] md:text-[30px]">
                  More Helpful Dental Blogs
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-[14px] font-bold text-[#0e8e97] hover:text-[#1C2947]"
              >
                View All Blogs →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedPosts.map((related) => {
                const relTone = getCategoryTone(related.category);
                const relHref = `/blog/post?slug=${encodeURIComponent(related.slug)}`;
                return (
                  <article
                    key={related._id}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#1C2947]/8 bg-white shadow-[0_8px_22px_rgba(28,41,71,0.06)] transition-all duration-300 hover:-translate-y-1"
                  >
                    <Link
                      href={relHref}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-[#edf6f7]"
                      aria-label={related.title}
                    >
                      {related.imageUrl ? (
                        <img
                          src={related.imageUrl}
                          alt={related.imageAlt}
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-[#e6f6f7] to-[#f2edff] font-heading text-base font-semibold text-[#1C2947]">
                          JP Dental Care
                        </div>
                      )}
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      <span
                        className="mb-2.5 w-fit rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                        style={{
                          backgroundColor: relTone.bg,
                          color: relTone.text,
                        }}
                      >
                        {related.category}
                      </span>
                      <h3 className="font-heading text-[18px] font-semibold leading-[1.3] text-[#14213D]">
                        <Link
                          href={relHref}
                          className="transition-colors hover:text-[#648430]"
                        >
                          {related.title}
                        </Link>
                      </h3>
                      <Link
                        href={relHref}
                        className="mt-4 inline-flex w-fit items-center gap-1 text-[13.5px] font-bold text-[#0e8e97] hover:text-[#1C2947]"
                      >
                        Read Article →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
