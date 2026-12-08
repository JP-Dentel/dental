
"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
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
  { id: "why-us", label: "Why Us", href: "/about#why-us" },
  { id: "doctor", label: "Doctor", href: "/#doctors" },
  { id: "gallery", label: "Gallery", href: "/#gallery" },
  { id: "blog", label: "Blog", href: "/#blog" },
  { id: "review", label: "Review", href: "/#review" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

const SERVICE_LINKS = [
  { label: "Pediatric Dentistry", href: "/#services" },
  { label: "Family & Preventive Care", href: "/#services" },
  { label: "Root Canal & Restorative", href: "/#services" },
  { label: "Braces & Aligners", href: "/#services" },
  { label: "Dental Implants", href: "/#services" },
];

export default function Header() {
  const [activeId, setActiveId] = useState<string>("services");
  const [servicesOpen, setServicesOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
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

  return (
    <header className="jp-header-wrapper">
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
                >
                  <button
                    type="button"
                    className={`jp-nav-item ${isActive ? "is-active" : ""
                      }`}
                    onClick={() => handleNavClick(item)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                  >
                    <span className="jp-nav-label">
                      {item.label}

                      <svg
                        className={`jp-chevron ${servicesOpen ? "is-open" : ""
                          }`}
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
                    <div className="jp-dropdown-menu" role="menu">
                      {SERVICE_LINKS.map((srv) => (
                        <Link
                          key={srv.label}
                          href={srv.href}
                          className="jp-dropdown-link"
                          role="menuitem"
                          onClick={() => {
                            setActiveId("services");
                            setServicesOpen(false);
                            setMobileMenuOpen(false);
                          }}
                        >
                          {srv.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`jp-nav-item ${isActive ? "is-active" : ""
                  }`}
                onClick={() => handleNavClick(item)}
              >
                <span className="jp-nav-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Social Icons */}
        <div
          className="jp-social-group jp-header-socials"
          aria-label="Social Media"
        >
          <a
            href="https://www.instagram.com"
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
            href="https://www.youtube.com"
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
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="jp-social-link"
            aria-label="Facebook"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </a>
        </div>

        {/* Right Curved Dark Navy Appointment Panel */}
        <div className="jp-right-section">
          <svg
            className="jp-right-curve-svg"
            viewBox="0 0 360 90"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="jpRightBg"
                x1="100%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#16213a" />
                <stop offset="62%" stopColor="#1C2947" />
                <stop offset="100%" stopColor="#24355b" />
              </linearGradient>
            </defs>

            <path
              d="M 100 0 L 360 0 L 360 90 L 6 90 C 66 90, 44 0, 100 0 Z"
              fill="url(#jpRightBg)"
            />
          </svg>

          <Link
            href="/#appointment"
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

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="jp-mobile-drawer">
          <nav
            className="jp-mobile-nav"
            aria-label="Mobile Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`jp-mobile-link ${isActive ? "is-active" : ""
                    }`}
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

          <div className="jp-mobile-actions">
            <div className="jp-social-group" aria-label="Social Media">
              <a
                href="https://www.instagram.com"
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
                href="https://www.youtube.com"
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
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="jp-social-link"
                aria-label="Facebook"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
            </div>

            <Link
              href="/#appointment"
              className="jp-cta-btn jp-mobile-cta"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Appointment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
