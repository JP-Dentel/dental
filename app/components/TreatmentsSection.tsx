"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { type ServiceCategory } from "../data/services";
import "./TreatmentsSection.css";

interface ServiceArchItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  accent?: boolean;
}

const TABS: { id: ServiceCategory; label: string }[] = [
  { id: "kids", label: "Kids & Speciality Care" },
  { id: "adult", label: "Adult & Family" },
];

const KIDS_ITEMS: ServiceArchItem[] = [
  {
    slug: "pediatric-checkups-fluoride-care",
    title: "Pediatric Check-ups & Fluoride",
    description:
      "Gentle early visits and fluoride enamel protection crafted for relaxed kids.",
    image: "/assets/treatments/kids-1-checkup.jpg",
    alt: "Smiling Indian child receiving gentle fluoride checkup at JP Dental Care",
    href: "/services/kids/pediatric-checkups-fluoride-care",
  },
  {
    slug: "pit-and-fissure-sealants",
    title: "Pit & Fissure Sealants",
    description:
      "Drill-free protective coating sealing deep grooves on growing back molars.",
    image: "/assets/treatments/kids-2-sealants.jpg",
    alt: "Indian pediatric dentist checking young girl teeth for fissure sealants",
    href: "/services/kids/pit-and-fissure-sealants",
  },
  {
    slug: "pediatric-fillings-and-crowns",
    title: "Pediatric Fillings & Crowns",
    description:
      "Tooth-colored fillings and kid-friendly crowns restoring healthy baby teeth.",
    image: "/assets/treatments/kids-3-fillings.jpg",
    alt: "Happy Indian boy smiling with healthy bright teeth in dental chair",
    href: "/services/kids/pediatric-fillings-and-crowns",
  },
  {
    slug: "baby-tooth-pulp-therapy",
    title: "Baby Tooth Pulp Therapy",
    description:
      "Gentle pulpectomy care relieving toothache calmly and saving milk teeth.",
    image: "/assets/treatments/kids-4-pulpectomy.jpg",
    alt: "Calm Indian child resting comfortably during gentle pediatric consultation",
    href: "/services/kids/baby-tooth-pulp-therapy",
    accent: true,
  },
  {
    slug: "space-maintainers-growth-guidance",
    title: "Space & Growth Guidance",
    description:
      "Precision space maintainers preserving room for straight permanent teeth.",
    image: "/assets/treatments/kids-5-space-maintainer.jpg",
    alt: "Indian orthodontist guiding preteen boy on tooth alignment model",
    href: "/services/kids/space-maintainers-growth-guidance",
    accent: true,
  },
  {
    slug: "habit-breaking-appliances",
    title: "Habit-Breaking Appliances",
    description:
      "Supportive coaching and gentle appliances guiding natural oral habits.",
    image: "/assets/treatments/kids-6-habit-care.jpg",
    alt: "Smiling Indian child with mother and pediatric dentist learning healthy dental habits",
    href: "/services/kids/habit-breaking-appliances",
  },
  {
    slug: "laser-tongue-lip-tie-release",
    title: "Laser Tongue & Lip-Tie Care",
    description:
      "Quick, gentle soft-tissue laser care supporting comfortable feeding and speech.",
    image: "/assets/treatments/kids-7-laser-release.jpg",
    alt: "Indian pediatric dentist gently examining happy toddler held by mother",
    href: "/services/kids/laser-tongue-lip-tie-release",
  },
  {
    slug: "sedation-special-needs-dentistry",
    title: "Sedation & Special Care",
    description:
      "Unhurried, sensory-friendly dentistry tailored around every child's comfort.",
    image: "/assets/treatments/kids-8-sedation.jpg",
    alt: "Joyful Indian child relaxed in calm pastel pediatric suite with caring dentist",
    href: "/services/kids/sedation-special-needs-dentistry",
  },
];

const ADULT_ITEMS: ServiceArchItem[] = [
  {
    slug: "general-and-preventive-dentistry",
    title: "General & Preventive Care",
    description:
      "Routine oral exams, gentle ultrasonic cleanings, and long-term gum wellness.",
    image: "/assets/treatments/adult-1-preventive.jpg",
    alt: "Smiling Indian woman consulting gently with dentist during routine checkup",
    href: "/services/adult/general-and-preventive-dentistry",
  },
  {
    slug: "restorative-dentistry",
    title: "Restorative Dentistry",
    description:
      "Seamless tooth-colored restorations repairing chipped or decayed teeth cleanly.",
    image: "/assets/treatments/adult-2-restorative.jpg",
    alt: "Confident Indian man smiling warmly with natural restored teeth",
    href: "/services/adult/restorative-dentistry",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    description:
      "Modern rotary therapy easing deep pain calmly and preserving natural teeth.",
    image: "/assets/treatments/adult-3-root-canal.jpg",
    alt: "Indian adult patient relaxed while dentist explains gentle root canal care",
    href: "/services/adult/root-canal-treatment",
  },
  {
    slug: "crowns-and-bridges",
    title: "Crowns & Bridges",
    description:
      "Custom shade-matched zirconia crowns & bridges built for natural chewing comfort.",
    image: "/assets/treatments/adult-4-crowns.jpg",
    alt: "Poised Indian woman smiling with balanced natural ceramic crowns",
    href: "/services/adult/crowns-and-bridges",
    accent: true,
  },
  {
    slug: "orthodontics-and-aligners",
    title: "Orthodontics & Aligners",
    description:
      "Discreet clear aligners and braces aligning crowded teeth and bite harmony.",
    image: "/assets/treatments/adult-5-aligners.jpg",
    alt: "Smiling Indian woman holding clear orthodontic dental aligner",
    href: "/services/adult/orthodontics-and-aligners",
    accent: true,
  },
  {
    slug: "smile-makeover-and-cosmetic-dentistry",
    title: "Cosmetic Smile Makeover",
    description:
      "Enamel-safe brightening, conservative veneers, and balanced smile shaping.",
    image: "/assets/before-after/case1-after.jpg",
    alt: "Bright natural smile after cosmetic brightening and gap closure",
    href: "/services/adult/smile-makeover-and-cosmetic-dentistry",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    description:
      "Fixed biocompatible implant restorations engineered for strong natural biting.",
    image: "/assets/treatments/tooth-replacement.png",
    alt: "Modern dental implant crown restoration preview",
    href: "/services/adult/dental-implants",
  },
  {
    slug: "dentures-and-removable-prosthodontics",
    title: "Dentures & Prosthodontics",
    description:
      "Lightweight cushioned dentures tailored for effortless daily meals and speech.",
    image: "/assets/clinic-4.jpg",
    alt: "Sterile modern dental treatment suite for restorative family care",
    href: "/services/adult/dentures-and-removable-prosthodontics",
  },
];

export default function TreatmentsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<ServiceCategory>("kids");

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
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleItems = activeTab === "kids" ? KIDS_ITEMS : ADULT_ITEMS;

  return (
    <section
      ref={sectionRef}
      id="services"
      className="jp-treatments-section scroll-mt-20"
      aria-labelledby="jp-treatments-heading"
    >
      {/* Sweeping Bottom Logo-Navy Wave Band */}
      <div className="jp-treatments-wave-bg" aria-hidden="true">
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
        <header className="jp-treatments-header">
          <h2 id="jp-treatments-heading" className="jp-treatments-title">
            <span aria-hidden="true" className="mr-2">
              🦷
            </span>
            Specialized Care for Every Smile
          </h2>
          <p className="jp-treatments-subtitle">
            Discover personalized dental care tailored for children, parents,
            and every stage of family life.
          </p>

          {/* Clean Minimal Category Switcher */}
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
                  className={`jp-treatments-tab ${isSelected ? "is-active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* 8 Asymmetric Arch Cards with Circular Photos & Green Corner Arrow */}
        <div className="jp-arch-grid" key={activeTab}>
          {visibleItems.map((item, idx) => (
            <Link
              key={item.slug}
              href={item.href}
              style={{ "--card-index": idx } as React.CSSProperties}
              className={`jp-arch-card ${item.accent ? "is-featured" : ""}`}
            >
              <h3 className="jp-arch-title">{item.title}</h3>
              <p className="jp-arch-desc">{item.description}</p>

              {/* Circular Photo + Overlapping Action Arrow Circle */}
              <div className="jp-arch-media">
                <div className="jp-arch-circle">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 70vw, (max-width: 1120px) 38vw, 240px"
                    quality={95}
                    className="jp-arch-img"
                  />
                </div>

                <span className="jp-arch-arrow" aria-hidden="true">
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
