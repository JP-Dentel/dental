"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CLINIC_INFO } from "../data/clinic";
import Reveal from "./Reveal";
import "./PricingAndBlogSection.css";

interface BlogArticle {
  id: string;
  number: string;
  category: string;
  readTime: string;
  accent: "green" | "navy" | "coral";
  title: string;
  excerpt: string;
  points: string[];
}

const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "first-dental-visit",
    number: "01",
    category: "Pediatric Care",
    readTime: "3 min read",
    accent: "green",
    title: "When Should Your Child Have Their First Dental Visit?",
    excerpt:
      "Why pediatric dentists recommend the first checkup by age one — and how early visits prevent cavities and dental fear.",
    points: [
      "Schedule your child's first checkup around their first birthday or within 6 months of the first baby tooth erupting.",
      "Early checkups focus on gentle familiarization, checking enamel health, and guiding parents on brushing & bottle habits.",
      "Children who start preventive visits early rarely develop anxiety around dental clinics.",
    ],
  },
  {
    id: "root-canal-vs-extraction",
    number: "02",
    category: "Restorative Care",
    readTime: "4 min read",
    accent: "navy",
    title: "Painless Root Canal vs. Extraction: Saving Your Natural Tooth",
    excerpt:
      "Modern rotary root canal therapy relieves toothache comfortably in 1–2 visits while preserving your natural bite.",
    points: [
      "Saving a natural tooth keeps adjacent teeth from drifting and protects jawbone structure.",
      "Targeted local anesthesia and rotary endodontic instruments make modern root canals calm and comfortable.",
      "Following up with a custom ceramic or zirconia crown restores full chewing strength for years.",
    ],
  },
  {
    id: "cavity-free-habits",
    number: "03",
    category: "Daily Prevention",
    readTime: "3 min read",
    accent: "coral",
    title: "5 Everyday Habits That Keep Kids & Parents Cavity-Free",
    excerpt:
      "Simple daily brushing, rinse, and snack timing tweaks that dramatically lower tooth decay across the whole family.",
    points: [
      "Brush gently twice daily for 2 minutes — especially before bedtime when saliva flow drops.",
      "Rinse with plain water immediately after sweet snacks, juices, or sticky treats.",
      "Combine routine 6-month cleanings with protective fissure sealants on new back molars.",
    ],
  },
];

function ArticleIcon({ accent }: { accent: BlogArticle["accent"] }) {
  if (accent === "green") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c-2.5 0-4.5 1.8-5.5 4.2-.8 2-.4 4.8.4 7.3.6 1.9 1.3 4.2 2.4 4.2.9 0 1.4-2.1 2.7-2.1 1.3 0 1.8 2.1 2.7 2.1 1.1 0 1.8-2.3 2.4-4.2.8-2.5 1.2-5.3.4-7.3C16.5 4.8 14.5 3 12 3z" />
      </svg>
    );
  }
  if (accent === "navy") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v3" />
      <path d="M18.36 5.64l-2.12 2.12" />
      <path d="M21 12h-3" />
      <path d="M5.64 5.64l2.12 2.12" />
      <path d="M3 12h3" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

export default function PricingAndBlogSection() {
  const [openArticleId, setOpenArticleId] = useState<string | null>(null);

  return (
    <section
      id="blog"
      className="jp-pb-section jp-pb-section--mist scroll-mt-24"
      aria-labelledby="jp-blog-heading"
    >
      <div className="jp-pb-container">
        <Reveal className="jp-pb-header">
          <span className="jp-sec-eyebrow">DENTAL TIPS &amp; GUIDES</span>
          <h2 id="jp-blog-heading" className="jp-sec-title">
            Helpful Oral Health Articles
          </h2>
          <p className="jp-sec-subtitle mx-auto max-w-2xl">
            Quick, practical dental insights written by our clinical team for
            parents and families in {CLINIC_INFO.city}.
          </p>
        </Reveal>

        <div className="jp-blog-grid">
          {BLOG_ARTICLES.map((post, idx) => {
            const isOpen = openArticleId === post.id;
            return (
              <Reveal key={post.id} delayMs={idx * 90}>
                <article
                  className={`jp-blog-card jp-blog-card--${post.accent} ${
                    isOpen ? "is-open" : ""
                  }`}
                >
                  <div className="jp-blog-accent-bar" aria-hidden="true" />

                  <div className="jp-blog-top">
                    <div className="jp-blog-badge-group">
                      <span
                        className={`jp-blog-icon jp-blog-icon--${post.accent}`}
                        aria-hidden="true"
                      >
                        <ArticleIcon accent={post.accent} />
                      </span>
                      <span className="jp-blog-cat">{post.category}</span>
                    </div>

                    <span className="jp-blog-time">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="jp-blog-title">{post.title}</h3>
                  <p className="jp-blog-excerpt">{post.excerpt}</p>

                  {isOpen && (
                    <ul className="jp-blog-points">
                      {post.points.map((pt) => (
                        <li key={pt}>
                          <span className="jp-blog-check" aria-hidden="true">
                            ✓
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="jp-blog-foot">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenArticleId(isOpen ? null : post.id)
                      }
                      aria-expanded={isOpen}
                      className="jp-blog-toggle"
                    >
                      <span>{isOpen ? "Hide Key Tips" : "Read Key Tips"}</span>
                      <span className="jp-blog-toggle-arrow" aria-hidden="true">
                        {isOpen ? "↑" : "→"}
                      </span>
                    </button>

                    <Link href="/#contact-us" className="jp-blog-ask">
                      Ask Doctor
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
