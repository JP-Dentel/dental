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
  { id: "services", label: "Services", href: "#services", hasDropdown: true },
  { id: "about", label: "About", href: "#about" },
  { id: "why-us", label: "Why Us", href: "#why-us" },
  { id: "doctor", label: "Doctor", href: "#doctors" },
  { id: "gallery", label: "Gallery", href: "#gallery" },
  { id: "blog", label: "Blog", href: "#blog" },
  { id: "review", label: "Review", href: "#review" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const SERVICE_LINKS = [
  { label: "Pediatric Dentistry", href: "#services" },
  { label: "Family & Preventive Care", href: "#services" },
  { label: "Root Canal & Restorative", href: "#services" },
  { label: "Braces & Aligners", href: "#services" },
  { label: "Dental Implants", href: "#services" },
];

function NavIcon({ id }: { id: string }) {
  switch (id) {
    case "services":
      return (
        <svg
          className="jp-nav-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.42 1.09H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    case "about":
      return (
        <svg
          className="jp-nav-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7.5 3.5C5.2 3.5 3.8 5.4 4 8c.2 2.4.9 4.3 1.4 7 .4 2.1.8 5.2 2.3 5.5 1.2.2 1.8-1.6 2.5-3.4.5-1.3 1-1.9 1.8-1.9s1.3.6 1.8 1.9c.7 1.8 1.3 3.6 2.5 3.4 1.5-.3 1.9-3.4 2.3-5.5.5-2.7 1.2-4.6 1.4-7 .2-2.6-1.2-4.5-3.5-4.5-1.6 0-2.8.8-4.5.8s-2.9-.8-4.5-.8z" />
          <path d="M9.5 7.5c.8.6 1.7.8 2.5.8s1.7-.2 2.5-.8" />
        </svg>
      );
    case "why-us":
      return (
        <svg
          className="jp-nav-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l7 3v5.5c0 4.5-3 8.1-7 9.5-4-1.4-7-5-7-9.5V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "doctor":
      return (
        <svg
          className="jp-nav-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="7.5" r="3.2" />
          <path d="M5.5 20v-2.2A4.8 4.8 0 0 1 10.3 13h3.4a4.8 4.8 0 0 1 4.8 4.8V20" />
          <path d="M12 13v3.5" />
          <path d="M10.5 17.5h3" />
        </svg>
      );
    case "gallery":
      return (
        <svg
          className="jp-nav-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4.5" width="18" height="15" rx="2.2" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="M21 15.5l-4.8-4.5a1.5 1.5 0 0 0-2.1 0L7 17.5" />
          <path d="M10.5 14.2l-2-1.8a1.4 1.4 0 0 0-1.9 0L3 15.8" />
        </svg>
      );
    case "blog":
      return (
        <svg
          className="jp-nav-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 3.5h9l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6.5 3.5z" />
          <path d="M14.5 3.5V8H19" />
          <path d="M8.5 12h7" />
          <path d="M8.5 15.5h7" />
          <path d="M8.5 19h4.5" />
        </svg>
      );
    case "review":
      return (
        <svg
          className="jp-nav-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polygon points="12 3.2 14.7 8.7 20.8 9.6 16.4 13.9 17.4 20 12 17.1 6.6 20 7.6 13.9 3.2 9.6 9.3 8.7 12 3.2" />
        </svg>
      );
    case "contact":
    default:
      return (
        <svg
          className="jp-nav-svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 16.4v2.6a1.8 1.8 0 0 1-1.96 1.8 17.8 17.8 0 0 1-7.76-2.76 17.5 17.5 0 0 1-5.4-5.4A17.8 17.8 0 0 1 3.12 4.8 1.8 1.8 0 0 1 4.91 2.85h2.6a1.8 1.8 0 0 1 1.8 1.55c.11.86.32 1.7.63 2.5a1.8 1.8 0 0 1-.4 1.9l-1.1 1.1a14.4 14.4 0 0 0 5.4 5.4l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.31 1.64.52 2.5.63a1.8 1.8 0 0 1 1.56 1.87z" />
          <path d="M14.5 5.5a4.5 4.5 0 0 1 4 4" />
          <path d="M14.5 2.5a7.5 7.5 0 0 1 7 7" />
        </svg>
      );
  }
}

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
    return () => document.removeEventListener("mousedown", handleClickOutside);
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
        {/* Left Angled Teal Brand Panel with English & Tamil Logos */}
        <Link
          href="#home"
          className="jp-brand-panel"
          onClick={() => setActiveId("")}
          aria-label="JP Dental Care Home"
        >
          <div className="jp-brand-accent-stripe" aria-hidden="true" />
          <div className="jp-logos-dock">
            <div className="jp-logo-slot">
              <Image
                src="/assets/2.png"
                alt="JP Dental Care - Family & Pediatric Dentistry"
                width={150}
                height={118}
                className="jp-logo-img"
                priority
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
                    className={`jp-nav-item ${isActive ? "is-active" : ""}`}
                    onClick={() => handleNavClick(item)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                  >
                    <span className="jp-nav-icon">
                      <NavIcon id={item.id} />
                    </span>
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
                className={`jp-nav-item ${isActive ? "is-active" : ""}`}
                onClick={() => handleNavClick(item)}
              >
                <span className="jp-nav-icon">
                  <NavIcon id={item.id} />
                </span>
                <span className="jp-nav-label">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Contact & Appointment CTA */}
        <div className="jp-right-section">
          <div className="jp-right-wave-bg" aria-hidden="true" />
          <span className="jp-vertical-divider" aria-hidden="true" />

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
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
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
            href="#appointment"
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
          <nav className="jp-mobile-nav" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`jp-mobile-link ${isActive ? "is-active" : ""}`}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileMenuOpen(false);
                  }}
                >
                  <span className="jp-nav-icon">
                    <NavIcon id={item.id} />
                  </span>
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
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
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
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
            </div>
            <Link
              href="#appointment"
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
