
"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ALL_SERVICES } from "../data/services";
import "./Header.css";

interface NavItem {
  id: string;
  label: string;
  href: string;
  hasDropdown?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: "services", label: "Services", href: "/#services", hasDropdown: true },
  { id: "about", label: "About", href: "/about" },
  { id: "why-us", label: "Why Us", href: "/#why-us" },
  { id: "doctor", label: "Doctor", href: "/#doctors" },
  { id: "gallery", label: "Gallery", href: "/#gallery" },
  { id: "blog", label: "Blog", href: "/#blog" },
  { id: "review", label: "Review", href: "/#review" },
  { id: "contact", label: "Contact", href: "/#contact-us" },
];

const KIDS_SUB_ITEMS = ALL_SERVICES.filter(
  (s) => s.category === "kids"
).flatMap((s) => s.specialities);

const ADULT_SUB_ITEMS = ALL_SERVICES.filter(
  (s) => s.category === "adult"
).flatMap((s) => s.specialities);

// Individual service page routes
const SERVICE_SLUGS: Record<string, string> = {
  // Kids services
  "Pediatric Check-ups & Fluoride Care": "pediatric-checkups-fluoride-care",
  "Pit & Fissure Sealants": "pit-and-fissure-sealants",
  "Pediatric Fillings & Crowns": "pediatric-fillings-and-crowns",
  "Baby Tooth Pulp Therapy (Pulpectomy)": "baby-tooth-pulp-therapy",
  "Space Maintainers & Growth Guidance": "space-maintainers-growth-guidance",
  "Habit-Breaking Appliances": "habit-breaking-appliances",
  "Laser Tongue-Tie & Lip-Tie Release": "laser-tongue-lip-tie-release",
  "Sedation & Special Needs Dentistry": "sedation-special-needs-dentistry",

  // Adult services
  "General & Preventive Dentistry": "general-and-preventive-dentistry",
  "Restorative Dentistry": "restorative-dentistry",
  "Root Canal Treatment": "root-canal-treatment",
  "Crowns & Bridges": "crowns-and-bridges",
  "Orthodontics & Aligners": "orthodontics-and-aligners",
  "Smile Makeover & Cosmetic Dentistry":
    "smile-makeover-and-cosmetic-dentistry",
  "Dental Implants": "dental-implants",
  "Dentures & Removable Prosthodontics":
    "dentures-and-removable-prosthodontics",
};

const getServiceHref = (category: "kids" | "adult", name: string) => {
  const slug = SERVICE_SLUGS[name];

  return slug
    ? `/services/${category}/${slug}`
    : `/services/${category}`;
};

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com",
  youtube: "https://www.youtube.com",
  facebook: "https://www.facebook.com",
  whatsapp: "https://www.whatsapp.com",
};

function SocialIcons() {
  return (
    <div className="jp-social-group" aria-label="Social Media">
      <a
        href={SOCIAL_LINKS.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="jp-social-link"
        aria-label="Instagram"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle
            cx="17.5"
            cy="6.5"
            r="1"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>

      <a
        href={SOCIAL_LINKS.youtube}
        target="_blank"
        rel="noopener noreferrer"
        className="jp-social-link"
        aria-label="YouTube"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="5" width="20" height="14" rx="4" />
          <polygon
            points="10,9 16,12 10,15"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>

      <a
        href={SOCIAL_LINKS.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="jp-social-link"
        aria-label="Facebook"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      </a>

      <a
        href={SOCIAL_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="jp-social-link jp-whatsapp-link"
        aria-label="WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9a8.4 8.4 0 1 1 16.1-3.9Z" />
          <path d="M8.5 8.2c.2-.5.5-.5.8-.5h.4c.2 0 .3.1.4.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.4.8 1 1.5 1.8 2 .2.1.4.2.6 0l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .3-.2 1.1-.7 1.4-.5.4-1.1.5-1.7.3-1-.3-2.2-.9-3.3-1.9-1-.9-1.7-2-2-3-.2-.7-.1-1.4.3-2Z" />
        </svg>
      </a>
    </div>
  );
}

export default function Header() {
  const [activeId, setActiveId] = useState<string>("services");
  const [servicesOpen, setServicesOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleNavClick = (item: NavItem) => {
    setActiveId(item.id);

    if (item.hasDropdown) {
      setServicesOpen((prev) => !prev);
    } else {
      setServicesOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const closeServicesMenu = () => {
    setActiveId("services");
    setServicesOpen(false);
    setMobileServicesOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`jp-header-wrapper ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="jp-header-bar">
        {/* Left Curved Dark Navy Brand Panel */}
        <Link
          href="/"
          className="jp-brand-panel"
          onClick={() => setActiveId("")}
          aria-label="JP Dental Care Home"
        >
          <svg
            className="jp-brand-curve-svg"
            viewBox="0 0 360 90"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="jpBrandBg"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#16213a" />
                <stop offset="62%" stopColor="#1C2947" />
                <stop offset="100%" stopColor="#24355b" />
              </linearGradient>
            </defs>

            <path
              d="M 0 0 L 260 0 C 316 0, 294 90, 354 90 L 0 90 Z"
              fill="url(#jpBrandBg)"
            />
          </svg>

          <div className="jp-logos-dock">
            <div className="jp-logo-slot">
              <Image
                src="/assets/2.png"
                alt="JP Dental Care - Family & Pediatric Dentistry"
                width={260}
                height={204}
                quality={100}
                className="jp-logo-img"
                preload
              />
            </div>
          </div>
        </Link>

        {/* Center Navigation */}
        <nav className="jp-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;

            if (item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  className="jp-nav-dropdown-wrap"
                  ref={dropdownRef}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    className={`jp-nav-item ${isActive ? "is-active" : ""}`}
                    onClick={() => handleNavClick(item)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                  >
                    <span className="jp-nav-label">
                      {item.label}

                      <svg
                        className={`jp-chevron ${servicesOpen ? "is-open" : ""}`}
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 4.5l3 3 3-3" />
                      </svg>
                    </span>
                  </button>

                  {servicesOpen && (
                    <div
                      className="jp-mega-menu"
                      role="menu"
                      aria-label="Dental Services Categories"
                    >
                      <div className="jp-mega-grid">
                        {/* Kids & Pediatric Category */}
                        <div className="jp-mega-col">
                          <Link
                            href="/services/kids"
                            className="jp-mega-col-head"
                            role="menuitem"
                            onClick={closeServicesMenu}
                          >
                            <span className="jp-mega-col-title">
                              Kids &amp; Pediatric Dentistry
                            </span>
                          </Link>

                          <ul className="jp-mega-list">
                            {KIDS_SUB_ITEMS.map((sub) => (
                              <li key={sub.name}>
                                <Link
                                  href={getServiceHref("kids", sub.name)}
                                  className="jp-mega-link"
                                  role="menuitem"
                                  onClick={closeServicesMenu}
                                >
                                  <span className="jp-mega-dot" aria-hidden="true" />
                                  <span>{sub.name}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Adult & Family Category */}
                        <div className="jp-mega-col">
                          <Link
                            href="/services/adult"
                            className="jp-mega-col-head"
                            role="menuitem"
                            onClick={closeServicesMenu}
                          >
                            <span className="jp-mega-col-title">
                              Adult &amp; Family Dentistry
                            </span>
                          </Link>

                          <ul className="jp-mega-list">
                            {ADULT_SUB_ITEMS.map((sub) => (
                              <li key={sub.name}>
                                <Link
                                  href={getServiceHref("adult", sub.name)}
                                  className="jp-mega-link"
                                  role="menuitem"
                                  onClick={closeServicesMenu}
                                >
                                  <span className="jp-mega-dot" aria-hidden="true" />
                                  <span>{sub.name}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`jp-nav-item ${isActive ? "is-active" : ""}`}
                onClick={() => handleNavClick(item)}
              >
                <span className="jp-nav-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Zone */}
        <div className="jp-right-section">
          <div className="jp-header-socials">
            <SocialIcons />
          </div>

          <Link
            href="/#contact-us"
            className="jp-cta-btn"
            onClick={() => setActiveId("contact")}
          >
            <svg
              className="jp-cta-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
              <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />
              <path d="M8 13.5h2M12 13.5h2M16 13.5h.01M8 17h2M12 17h2" />
            </svg>
            <span>Book Appointment</span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="jp-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Left-Side Slide-In Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            className="jp-mobile-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <aside
            className="jp-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Drawer"
          >
            <div className="jp-drawer-head">
              <Link
                href="/"
                className="jp-drawer-brand"
                onClick={() => {
                  setActiveId("");
                  setMobileMenuOpen(false);
                }}
              >
                <Image
                  src="/assets/logo.jpg"
                  alt="JP Dental Care"
                  width={150}
                  height={44}
                  className="jp-drawer-logo"
                />
              </Link>

              <button
                type="button"
                className="jp-drawer-close"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="jp-drawer-scroll">
              <nav className="jp-mobile-nav" aria-label="Mobile Navigation">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.id;

                  if (item.hasDropdown) {
                    return (
                      <div key={item.id} className="jp-mobile-service-group">
                        <button
                          type="button"
                          className={`jp-mobile-link jp-mobile-service-btn ${
                            isActive || mobileServicesOpen ? "is-active" : ""
                          }`}
                          onClick={() =>
                            setMobileServicesOpen((prev) => !prev)
                          }
                          aria-expanded={mobileServicesOpen}
                        >
                          <span>{item.label}</span>
                          <svg
                            className={`jp-chevron ${
                              mobileServicesOpen ? "is-open" : ""
                            }`}
                            viewBox="0 0 12 12"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M3 4.5l3 3 3-3" />
                          </svg>
                        </button>

                        {mobileServicesOpen && (
                          <div className="jp-drawer-submenu">
                            <div className="jp-drawer-subcat">
                              <Link
                                href="/services/kids"
                                className="jp-drawer-subcat-title"
                                onClick={closeServicesMenu}
                              >
                                Kids &amp; Pediatric Dentistry
                              </Link>

                              <ul className="jp-drawer-sublist">
                                {KIDS_SUB_ITEMS.map((sub) => (
                                  <li key={sub.name}>
                                    <Link
                                      href={getServiceHref("kids", sub.name)}
                                      className="jp-drawer-sublink"
                                      onClick={closeServicesMenu}
                                    >
                                      {sub.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="jp-drawer-subcat">
                              <Link
                                href="/services/adult"
                                className="jp-drawer-subcat-title"
                                onClick={closeServicesMenu}
                              >
                                Adult &amp; Family Dentistry
                              </Link>

                              <ul className="jp-drawer-sublist">
                                {ADULT_SUB_ITEMS.map((sub) => (
                                  <li key={sub.name}>
                                    <Link
                                      href={getServiceHref("adult", sub.name)}
                                      className="jp-drawer-sublink"
                                      onClick={closeServicesMenu}
                                    >
                                      {sub.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`jp-mobile-link ${isActive ? "is-active" : ""}`}
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileMenuOpen(false);
                        setServicesOpen(false);
                      }}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="jp-mobile-actions">
              <SocialIcons />

              <Link
                href="/#contact-us"
                className="jp-cta-btn jp-mobile-cta"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </aside>
        </>
      )}
    </header>
  );
}
