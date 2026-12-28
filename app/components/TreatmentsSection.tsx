"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type ServiceCategory } from "../data/services";
import Reveal from "./Reveal";
import "./TreatmentsSection.css";

interface ServiceArchItem {
  slug: string;
  title: string;
  image: string;
  alt: string;
  href: string;
  accent?: boolean;
}

const TABS: { id: ServiceCategory; label: string }[] = [
  {
    id: "kids",
    label: "Kids & Speciality Care",
  },
  {
    id: "adult",
    label: "Adult & Family",
  },
];

/* Kids Treatment Cards */


const KIDS_ITEMS: ServiceArchItem[] = [
  {
    slug: "pediatric-checkups-fluoride-care",
    title: "Pediatric Check-ups & Fluoride Care",
    image: "/assets/treatments/kids-1-checkup.webp",
    alt: "Smiling Indian child receiving gentle fluoride checkup at JP Dental Care",
    href: "/services/kids/pediatric-checkups-fluoride-care",
  },
  {
    slug: "pit-and-fissure-sealants",
    title: "Pit & Fissure Sealants",
    image: "/assets/treatments/kids-2-sealants.webp",
    alt: "Indian pediatric dentist checking young girl teeth for fissure sealants",
    href: "/services/kids/pit-and-fissure-sealants",
  },
  {
    slug: "baby-tooth-pulp-therapy",
    title: "Pulp Therapy for Baby Teeth",
    image: "/assets/treatments/kids-4-pulpectomy.webp",
    alt: "Calm Indian child resting comfortably during gentle pediatric consultation",
    href: "/services/kids/baby-tooth-pulp-therapy",
    accent: true,
  },
  {
    slug: "pediatric-fillings-and-crowns",
    title: "Pediatric Fillings & Crowns",
    image: "/assets/treatments/kids-3-fillings.webp",
    alt: "Happy Indian boy smiling with healthy bright teeth in dental chair",
    href: "/services/kids/pediatric-fillings-and-crowns",
  },
  {
    slug: "habit-breaking-appliances",
    title: "Oral Habit Guidance & Appliances",
    image: "/assets/treatments/kids-6-habit-care.webp",
    alt: "Smiling Indian child with mother and pediatric dentist learning healthy dental habits",
    href: "/services/kids/habit-breaking-appliances",
  },
  {
    slug: "space-maintainers-growth-guidance",
    title: "Space Maintainers & Growth Guidance",
    image: "/assets/treatments/kids-5-space-maintainer.webp",
    alt: "Indian orthodontist guiding preteen boy on tooth alignment model",
    href: "/services/kids/space-maintainers-growth-guidance",
    accent: true,
  },
  {
    slug: "laser-tongue-lip-tie-release",
    title: "Tongue-Tie Assessment & Release",
    image: "/assets/treatments/kids-7-laser-release.webp",
    alt: "Indian pediatric dentist gently examining happy toddler held by mother",
    href: "/services/kids/laser-tongue-lip-tie-release",
  },
  {
    slug: "sedation-special-needs-dentistry",
    title: "Behaviour Support, Sedation & Special Care",
    image: "/assets/treatments/kids-8-sedation.webp",
    alt: "Joyful Indian child relaxed in calm pastel pediatric suite with caring dentist",
    href: "/services/kids/sedation-special-needs-dentistry",
  },
];

/* Adult Treatment Cards */

const ADULT_ITEMS: ServiceArchItem[] = [
  {
    slug: "general-and-preventive-dentistry",
    title: "General & Preventive Care",
    image: "/assets/treatments/adult-1-preventive.webp",
    alt: "Smiling Indian woman consulting gently with dentist during routine checkup",
    href: "/services/adult/general-and-preventive-dentistry",
  },
  {
    slug: "restorative-dentistry",
    title: "Restorative Dentistry",
    image: "/assets/treatments/adult-2-restorative.webp",
    alt: "Confident Indian man smiling warmly with natural restored teeth",
    href: "/services/adult/restorative-dentistry",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    image: "/assets/treatments/adult-3-root-canal.webp",
    alt: "Indian adult patient relaxed while dentist explains gentle root canal care",
    href: "/services/adult/root-canal-treatment",
  },
  {
    slug: "crowns-and-bridges",
    title: "Crowns & Bridges",
    image: "/assets/treatments/adult-4-crowns.webp",
    alt: "Poised Indian woman smiling with balanced natural ceramic crowns",
    href: "/services/adult/crowns-and-bridges",
    accent: true,
  },
  {
    slug: "orthodontics-and-aligners",
    title: "Orthodontics & Aligners",
    image: "/assets/treatments/adult-5-aligners.webp",
    alt: "Smiling Indian woman holding clear orthodontic dental aligner",
    href: "/services/adult/orthodontics-and-aligners",
    accent: true,
  },
  {
    slug: "smile-makeover-and-cosmetic-dentistry",
    title: "Cosmetic Smile Makeover",
    image: "/assets/treatments/adult-6-smile-makeover.webp",
    alt: "Dentist performing cosmetic smile makeover treatment at JP Dental Care",
    href: "/services/adult/smile-makeover-and-cosmetic-dentistry",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    image: "/assets/treatments/tooth-replacement.webp",
    alt: "Modern dental implant crown restoration preview",
    href: "/services/adult/dental-implants",
  },
  {
    slug: "dentures-and-removable-prosthodontics",
    title: "Dentures & Prosthodontics",
    image: "/assets/treatments/adult-8-dentures.webp",
    alt: "Smiling senior patient holding dentures at JP Dental Care",
    href: "/services/adult/dentures-and-removable-prosthodontics",
  },
];

export default function TreatmentsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [activeTab, setActiveTab] =
    useState<ServiceCategory>("kids");

  useEffect(() => {
    const el = sectionRef.current;

    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
        } else if (entry.intersectionRatio === 0) {
          el.classList.remove("is-visible");
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -24px 0px",
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const visibleItems =
    activeTab === "kids" ? KIDS_ITEMS : ADULT_ITEMS;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="jp-treatments-section scroll-mt-20"
      aria-labelledby="jp-treatments-heading"
    >
      {/* Bottom Navy Wave Background */}
      <div
        className="jp-treatments-wave-bg"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="jp-treatments-wave-svg"
        >
          <path
            d="M0,70 C340,120 980,8 1440,62 L1440,110 L0,110 Z"
            fill="#1C2947"
          />
        </svg>

        <div className="jp-treatments-wave-fill" />
      </div>

      <div className="jp-treatments-container">

        {/* Section Heading */}
        <Reveal variant="up">
          <header className="jp-treatments-header">
          <h2
            id="jp-treatments-heading"
            className="jp-treatments-title"
          >
            <span
              aria-hidden="true"
              className="mr-2"
            >
              🦷
            </span>

            Specialized Care for Every Smile
          </h2>

          <p className="jp-treatments-subtitle">
            Discover personalized dental care tailored for children,
            parents, and every stage of family life.
          </p>

          {/* Category Tabs */}
          <div
            className="jp-treatments-tabs"
            role="tablist"
            aria-label="Treatment Categories"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`jp-treatments-tab ${
                    isSelected ? "is-active" : ""
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>
        </Reveal>

        {/* Treatment Cards */}
        <div
          className="jp-arch-grid"
          key={activeTab}
        >
          {visibleItems.map((item, idx) => (
            <Link
              key={item.slug}
              href={item.href}
              className={`jp-arch-card ${
                item.accent ? "is-featured" : ""
              }`}
              style={
                {
                  "--card-index": idx,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  height: "auto",
                  minHeight: 0,
                  gap: "12px",
                } as React.CSSProperties
              }
            >
              {/* Card Heading Only */}
              <h3
                className="jp-arch-title"
                style={{
                  margin: 0,
                  minHeight: "2.6em",
                  lineHeight: 1.3,
                }}
              >
                {item.title}
              </h3>

              {/* Circular Treatment Image */}
              <div
                className="jp-arch-media"
                style={{
                  marginTop: "auto",
                  paddingTop: 0,
                }}
              >
                <div className="jp-arch-circle">
                  {item.slug === "pediatric-fillings-and-crowns" ? (
                    <div
                      className="jp-habit-carousel-track"
                      role="img"
                      aria-label={item.alt}
                    >
                      <div className="jp-habit-slide">
                        <svg
                          viewBox="865 0 842 506"
                          preserveAspectRatio="xMidYMid slice"
                          style={{ width: "100%", height: "100%", display: "block" }}
                          aria-hidden="true"
                        >
                          <image
                            href={item.image}
                            x="0"
                            y="0"
                            width="1707"
                            height="506"
                          />
                        </svg>
                      </div>
                      <div className="jp-habit-slide">
                        <svg
                          viewBox="0 0 842 506"
                          preserveAspectRatio="xMidYMid slice"
                          style={{ width: "100%", height: "100%", display: "block" }}
                          aria-hidden="true"
                        >
                          <image
                            href={item.image}
                            x="0"
                            y="0"
                            width="1707"
                            height="506"
                          />
                        </svg>
                      </div>
                      <div className="jp-habit-slide">
                        <svg
                          viewBox="865 0 842 506"
                          preserveAspectRatio="xMidYMid slice"
                          style={{ width: "100%", height: "100%", display: "block" }}
                          aria-hidden="true"
                        >
                          <image
                            href={item.image}
                            x="0"
                            y="0"
                            width="1707"
                            height="506"
                          />
                        </svg>
                      </div>
                    </div>
                  ) : item.slug === "habit-breaking-appliances" ? (
                    <div
                      className="jp-habit-carousel-track"
                      role="img"
                      aria-label={item.alt}
                    >
                      <div className="jp-habit-slide">
                        <img
                          src={item.image}
                          alt=""
                          className="jp-habit-slide-img jp-habit-slide-img--right"
                        />
                      </div>
                      <div className="jp-habit-slide">
                        <img
                          src={item.image}
                          alt=""
                          className="jp-habit-slide-img jp-habit-slide-img--left"
                        />
                      </div>
                      <div className="jp-habit-slide">
                        <img
                          src={item.image}
                          alt=""
                          className="jp-habit-slide-img jp-habit-slide-img--right"
                        />
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 70vw, (max-width: 1120px) 38vw, 240px"
                      quality={95}
                      className={`jp-arch-img${
                        item.slug === "laser-tongue-lip-tie-release"
                          ? " jp-arch-img--tongue-zoom"
                          : ""
                      }`}
                      style={
                        item.slug === "crowns-and-bridges"
                          ? { objectFit: "cover", objectPosition: "left center" }
                          : undefined
                      }
                    />
                  )}
                  {item.slug === "laser-tongue-lip-tie-release" && (
                    <div className="jp-tongue-inner-labels" aria-hidden="true">
                      <span className="jp-tongue-inner-pill jp-tongue-inner-pill--before">
                        Before
                      </span>
                      <span className="jp-tongue-inner-pill jp-tongue-inner-pill--after">
                        After
                      </span>
                    </div>
                  )}
                </div>

                {/* Arrow Button */}
                <span
                  className="jp-arch-arrow"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}