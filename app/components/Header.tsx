"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ALL_SERVICES } from "../data/services";
import { CLINIC_INFO } from "../data/clinic";
import { openAppointmentModal } from "./AppointmentModal";
import "./Header.css";

interface NavItem {
  id: string;
  label: string;
  href: string;
  hasDropdown?: boolean;
  tone:
    | "violet"
    | "teal"
    | "green"
    | "navy"
    | "orange"
    | "gold"
    | "coral";
}

// Common logo for desktop and mobile

const LOGO_SRC = "/assets/jp-dental-logo.webp";

const NAV_ITEMS: NavItem[] = [
  {
    id: "services",
    label: "Services",
    href: "/#services",
    hasDropdown: true,
    tone: "violet",
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    tone: "teal",
  },
  {
    id: "why-us",
    label: "Why Us",
    href: "/#why-us",
    tone: "green",
  },
  {
    id: "doctor",
    label: "Doctor",
    href: "/#doctors",
    tone: "navy",
  },
  {
    id: "gallery",
    label: "Gallery",
    href: "/#gallery",
    tone: "orange",
  },
  {
    id: "blogs",
    label: "Blogs",
    href: "/blog",
    tone: "violet",
  },
  {
    id: "review",
    label: "Reviews",
    href: "/#review",
    tone: "gold",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/#contact-us",
    tone: "coral",
  },
];

const MEGA_DOT_TONES = [
  "violet",
  "orange",
  "green",
  "teal",
  "gold",
  "navy",
  "rose",
  "teal",
] as const;

// =========================================
// SERVICE DROPDOWN ICONS
// =========================================

function ServiceSubIcon({ index }: { index: number }) {
  switch (index % 8) {
    case 0:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2L4 5.5v6c0 5.2 3.4 9.9 8 11.2 4.6-1.3 8-6 8-11.2v-6L12 2zm-1 13l-3-3 1.4-1.4 1.6 1.6 3.8-3.8L16.2 9.8 11 15z" />
        </svg>
      );

    case 1:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M7.5 3C5 3 3.5 5.1 3.8 8c.3 2.7 1.1 5 1.8 7.8.5 2 1 4.2 2.2 4.2 1 0 1.6-1.9 2.2-3.6.5-1.3 1-1.9 2-1.9s1.5.6 2 1.9c.6 1.7 1.2 3.6 2.2 3.6 1.2 0 1.7-2.2 2.2-4.2.7-2.8 1.5-5.1 1.8-7.8C20.5 5.1 19 3 16.5 3c-1.5 0-2.9.8-4.5.8S9 3 7.5 3z" />
        </svg>
      );

    case 2:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2l2.1 5.4L19.5 9.5l-5.4 2.1L12 17l-2.1-5.4L4.5 9.5l5.4-2.1L12 2z" />
        </svg>
      );

    case 3:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );

    case 4:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="7" width="18" height="10" rx="4" />
          <path d="M8 7v10M12 7v10M16 7v10" />
        </svg>
      );

    case 5:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-3.5 7.5a1.3 1.3 0 1 1-1.3 1.3 1.3 1.3 0 0 1 1.3-1.3zm7 0a1.3 1.3 0 1 1-1.3 1.3 1.3 1.3 0 0 1 1.3-1.3zm-3.5 7.7a6 6 0 0 1-5.1-2.9l1.6-1a4.1 4.1 0 0 0 7 0l1.6 1a6 6 0 0 1-5.1 2.9z" />
        </svg>
      );

    case 6:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M15 4l5 5-10 10H5v-5L15 4z" />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z" />
          <path d="M9.5 11.5h5M12 9v5" />
        </svg>
      );
  }
}

// =========================================
// NAVIGATION ICONS
// =========================================

function NavIcon({ id }: { id: string }) {
  const iconProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (id) {
    case "services":
      return (
        <svg {...iconProps}>
          <path d="M12 3l2.2 4.8L19 10l-4.8 2.2L12 17l-2.2-4.8L5 10l4.8-2.2L12 3z" />
        </svg>
      );

    case "about":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      );

    case "why-us":
      return (
        <svg {...iconProps}>
          <path d="M12 21s-7-4.5-7-10a4.5 4.5 0 0 1 7-3.6A4.5 4.5 0 0 1 19 11c0 5.5-7 10-7 10Z" />
        </svg>
      );

    case "doctor":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );

    case "gallery":
      return (
        <svg {...iconProps}>
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="m21 15-4.5-4.5L7 20" />
        </svg>
      );

    case "blogs":
      return (
        <svg {...iconProps}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <path d="M8 7h8M8 11h6" />
        </svg>
      );

    case "review":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 3l2.6 5.4 6 .9-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.4 9.3l6-.9L12 3z" />
        </svg>
      );

    default:
      return (
        <svg {...iconProps}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.9.7A2 2 0 0 1 22 16.9z" />
        </svg>
      );
  }
}

// =========================================
// SERVICE CATEGORIES
// =========================================

const KIDS_SUB_ITEMS = ALL_SERVICES.filter(
  (service) => service.category === "kids"
).flatMap((service) => service.specialities);

const ADULT_SUB_ITEMS = ALL_SERVICES.filter(
  (service) => service.category === "adult"
).flatMap((service) => service.specialities);

// =========================================
// INDIVIDUAL SERVICE ROUTES
// =========================================

const SERVICE_SLUGS: Record<string, string> = {
  "Pediatric Check-ups & Fluoride Care":
    "pediatric-checkups-fluoride-care",

  "Pit & Fissure Sealants":
    "pit-and-fissure-sealants",

  "Pediatric Fillings & Crowns":
    "pediatric-fillings-and-crowns",

  "Pulp Therapy for Baby Teeth (Pulpotomy & Pulpectomy)":
    "baby-tooth-pulp-therapy",

  "Space Maintainers & Growth Guidance":
    "space-maintainers-growth-guidance",

  "Oral Habit Guidance & Appliances":
    "habit-breaking-appliances",

  "Tongue-Tie Assessment & Release":
    "laser-tongue-lip-tie-release",

  "Behaviour Support, Sedation & Special Care Dentistry":
    "sedation-special-needs-dentistry",

  "General & Preventive Dentistry":
    "general-and-preventive-dentistry",

  "Restorative Dentistry":
    "restorative-dentistry",

  "Root Canal Treatment":
    "root-canal-treatment",

  "Crowns & Bridges":
    "crowns-and-bridges",

  "Orthodontics & Aligners":
    "orthodontics-and-aligners",

  "Smile Makeover & Cosmetic Dentistry":
    "smile-makeover-and-cosmetic-dentistry",

  "Dental Implants":
    "dental-implants",

  "Dentures & Removable Prosthodontics":
    "dentures-and-removable-prosthodontics",
};

const getServiceHref = (
  category: "kids" | "adult",
  name: string
) => {
  const slug = SERVICE_SLUGS[name];

  return slug
    ? `/services/${category}/${slug}`
    : `/services/${category}`;
};

const SERVICE_GROUPS = [
  {
    category: "kids",
    title: "Kids & Pediatric Dentistry",
    items: KIDS_SUB_ITEMS,
    iconOffset: 0,
  },
  {
    category: "adult",
    title: "Adult & Family Dentistry",
    items: ADULT_SUB_ITEMS,
    iconOffset: 2,
  },
] as const;

// =========================================
// SOCIAL MEDIA LINKS
// =========================================

const SOCIAL_LINKS = {
  instagram:
    "https://www.instagram.com/jp_pediatric_dental_care/reels/",

  youtube:
    "https://www.youtube.com/@JPpediatricdentalcare",

  facebook:
    "https://www.facebook.com/profile.php?id=61597852014090&sk=reels_tab",

  whatsapp:
  "https://wa.me/917810018012",
};

function SocialIcons() {
  return (
    <div
      className="jp-social-group"
      aria-label="Social Media"
    >

      {/* Instagram */}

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
          <rect
            x="2.5"
            y="2.5"
            width="19"
            height="19"
            rx="5.5"
          />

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

      {/* YouTube */}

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
          <rect
            x="2"
            y="5"
            width="20"
            height="14"
            rx="4"
          />

          <polygon
            points="10,9 16,12 10,15"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>

      {/* Facebook */}

      <a
        href={SOCIAL_LINKS.facebook}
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

      {/* WhatsApp */}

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

      {/* Email */}

      <a
        href={CLINIC_INFO.emailHref}
        className="jp-social-link"
        aria-label={`Email ${CLINIC_INFO.email}`}
        title={CLINIC_INFO.email}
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
          <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
          <path d="m3.5 6.5 8.5 6 8.5-6" />
        </svg>
      </a>

    </div>
  );
}

// =========================================
// MAIN HEADER COMPONENT
// =========================================

export default function Header() {
  const [activeId, setActiveId] =
    useState("services");

  const [servicesOpen, setServicesOpen] =
    useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [mobileServicesOpen, setMobileServicesOpen] =
    useState(false);

  const [mobileExpandedCategory, setMobileExpandedCategory] =
    useState<"kids" | "adult" | null>(null);

  const [isScrolled, setIsScrolled] =
    useState(false);

  const dropdownRef =
    useRef<HTMLDivElement>(null);

  const closeTimerRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openServicesMenu = () => {
    clearCloseTimer();
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    clearCloseTimer();

    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 180);
  };

  // =========================================
  // PREVENT BACKGROUND SCROLLING
  // =========================================

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const scrollY = window.scrollY;
    const prevBodyStyle = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
    };
    const prevHtmlOverflow =
      document.documentElement.style.overflow;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.position =
        prevBodyStyle.position;
      document.body.style.top = prevBodyStyle.top;
      document.body.style.left = prevBodyStyle.left;
      document.body.style.right = prevBodyStyle.right;
      document.body.style.width = prevBodyStyle.width;
      document.body.style.overflow =
        prevBodyStyle.overflow;
      document.documentElement.style.overflow =
        prevHtmlOverflow;
      window.scrollTo(0, scrollY);
    };
  }, [mobileMenuOpen]);

  // =========================================
  // HEADER SCROLL EFFECT
  // =========================================

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );
    };
  }, []);

  // =========================================
  // CLOSE DROPDOWN WHEN CLICKING OUTSIDE
  // =========================================

  useEffect(() => {
    function handleClickOutside(
      event: MouseEvent
    ) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          event.target as Node
        )
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(
      event: KeyboardEvent
    ) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
        setMobileServicesOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      clearCloseTimer();

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // =========================================
  // DIRECT CONTACT NAVIGATION
  // =========================================

  const scrollToContact = () => {
    const contactSection =
      document.getElementById("contact-us");

    if (!contactSection) return;

    const header = document.querySelector(
      ".jp-header-wrapper"
    );

    const headerHeight =
      header?.getBoundingClientRect().height ?? 100;

    const targetPosition =
      contactSection.getBoundingClientRect().top +
      window.scrollY -
      headerHeight;

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: "smooth",
    });
  };

  // =========================================
  // UPDATED NAVIGATION CLICK
  // =========================================

  const handleNavClick = (
    item: NavItem,
    event?: React.MouseEvent<HTMLAnchorElement>
  ) => {
    setActiveId(item.id);

    if (item.hasDropdown) {
      setServicesOpen((prev) => !prev);
      return;
    }

    clearCloseTimer();

    setServicesOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);

    // Only handle Contact navigation

    if (
      item.id !== "contact" ||
      !event ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    // From About or individual service pages,
    // allow normal Next.js navigation.

    if (window.location.pathname !== "/") {
      return;
    }

    const contactSection =
      document.getElementById("contact-us");

    if (!contactSection) return;

    // Prevent normal smooth anchor scrolling

    event.preventDefault();

    // Update URL without reloading the page

    if (window.location.hash !== "#contact-us") {
      window.history.pushState(
        null,
        "",
        "/#contact-us"
      );
    }

    // Wait for the mobile drawer to close
    // and body scrolling to be restored.

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToContact();
      });
    });
  };

  // =========================================
  // CONTACT HASH NAVIGATION
  // =========================================

  useEffect(() => {
    const handleContactHash = () => {
      if (
        window.location.pathname === "/" &&
        window.location.hash === "#contact-us"
      ) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollToContact();
          });
        });
      }
    };

    handleContactHash();

    window.addEventListener(
      "hashchange",
      handleContactHash
    );

    return () => {
      window.removeEventListener(
        "hashchange",
        handleContactHash
      );
    };
  }, []);

  // =========================================
  // CLOSE MOBILE MENU
  // =========================================

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  // =========================================
  // CLOSE SERVICES MENU
  // =========================================

  const closeServicesMenu = () => {
    clearCloseTimer();
    setActiveId("services");
    setServicesOpen(false);
    closeMobileMenu();
  };

  // =========================================
  // BOOK APPOINTMENT
  // =========================================

  const handleAppointment = () => {
    clearCloseTimer();

    setServicesOpen(false);
    setActiveId("contact");

    closeMobileMenu();

    if (mobileMenuOpen) {
      requestAnimationFrame(() => {
        openAppointmentModal();
      });
    } else {
      openAppointmentModal();
    }
  };

  return (
    <header
      className={`jp-header-wrapper ${
        isScrolled ? "is-scrolled" : ""
      }`}
    >
      <div className="jp-header-bar">

        {/* =====================================
            DESKTOP LOGO
        ===================================== */}

        <Link
          href="/"
          className="jp-brand-panel"
          onClick={() => setActiveId("")}
          aria-label="JP Dental Care Home"
        >
          <div className="jp-logos-dock">
            <div className="jp-logo-slot">

              <Image
                src={LOGO_SRC}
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

        {/* =====================================
            DESKTOP NAVIGATION
        ===================================== */}

        <nav
          className="jp-nav"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeId === item.id;

            if (item.hasDropdown) {
              return (
                <div
                  key={item.id}
                  className="jp-nav-dropdown-wrap"
                  ref={dropdownRef}
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={
                    scheduleCloseServicesMenu
                  }
                >

                  <button
                    type="button"
                    className={`jp-nav-item ${
                      isActive ? "is-active" : ""
                    }`}
                    onClick={() =>
                      handleNavClick(item)
                    }
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                  >
                    <span className="jp-nav-label">

                      <span
                        className={`jp-nav-icon jp-nav-icon--${item.tone}`}
                      >
                        <NavIcon id={item.id} />
                      </span>

                      <span>{item.label}</span>

                      <svg
                        className={`jp-chevron ${
                          servicesOpen
                            ? "is-open"
                            : ""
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

                  {/* Desktop Services Dropdown */}

                  {servicesOpen && (
                    <div
                      className="jp-mega-menu"
                      role="menu"
                      aria-label="Dental Services Categories"
                      onMouseEnter={
                        openServicesMenu
                      }
                      onMouseLeave={
                        scheduleCloseServicesMenu
                      }
                    >
                      <div className="jp-mega-grid">

                        {SERVICE_GROUPS.map(
                          (group) => (
                            <div
                              key={group.category}
                              className="jp-mega-col"
                            >

                              <div className="jp-mega-col-head">
                                <span className="jp-mega-col-title">
                                  {group.title}
                                </span>
                              </div>

                              <ul className="jp-mega-list">

                                {group.items.map(
                                  (sub, idx) => {
                                    const iconIndex =
                                      idx +
                                      group.iconOffset;

                                    const tone =
                                      MEGA_DOT_TONES[
                                        iconIndex %
                                          MEGA_DOT_TONES.length
                                      ];

                                    return (
                                      <li
                                        key={sub.name}
                                      >
                                        <Link
                                          href={getServiceHref(
                                            group.category,
                                            sub.name
                                          )}
                                          className="jp-mega-link"
                                          role="menuitem"
                                          onClick={
                                            closeServicesMenu
                                          }
                                        >
                                          <span
                                            className={`jp-mega-icon-box jp-mega-icon--${tone}`}
                                            aria-hidden="true"
                                          >
                                            <ServiceSubIcon
                                              index={
                                                iconIndex
                                              }
                                            />
                                          </span>

                                          <span>
                                            {sub.name}
                                          </span>

                                        </Link>
                                      </li>
                                    );
                                  }
                                )}

                              </ul>
                            </div>
                          )
                        )}

                      </div>
                    </div>
                  )}

                </div>
              );
            }

            // Updated desktop navigation links

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`jp-nav-item ${
                  isActive ? "is-active" : ""
                }`}
                onClick={(event) =>
                  handleNavClick(item, event)
                }
              >
                <span className="jp-nav-label">

                  <span
                    className={`jp-nav-icon jp-nav-icon--${item.tone}`}
                  >
                    <NavIcon id={item.id} />
                  </span>

                  <span>{item.label}</span>

                </span>
              </Link>
            );
          })}

        </nav>

        {/* =====================================
            RIGHT SIDE SOCIAL MEDIA
            AND APPOINTMENT
        ===================================== */}

        <div className="jp-right-section">

          <div className="jp-header-socials">
            <SocialIcons />
          </div>

          <button
            type="button"
            className="jp-cta-btn"
            onClick={handleAppointment}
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
              <rect
                x="3"
                y="4.5"
                width="18"
                height="16.5"
                rx="2.5"
              />

              <path d="M16 2.5v4M8 2.5v4M3 9.5h18" />

              <path d="M8 13.5h2M12 13.5h2M16 13.5h.01M8 17h2M12 17h2" />
            </svg>

            <span>Book Appointment</span>
          </button>

          {/* Mobile Hamburger Button */}

          <button
            type="button"
            className="jp-mobile-toggle"
            onClick={() => {
              if (mobileMenuOpen) {
                closeMobileMenu();
              } else {
                setMobileMenuOpen(true);
              }
            }}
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

      {/* =====================================
          MOBILE SLIDE-IN NAVIGATION DRAWER
      ===================================== */}

      {mobileMenuOpen && (
        <>
          <div
            className="jp-mobile-backdrop"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />

          <aside
            className="jp-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Drawer"
          >

            {/* Mobile Header */}

            <div className="jp-drawer-head">

              {/* Mobile Logo */}

              <Link
                href="/"
                className="jp-drawer-brand"
                aria-label="JP Dental Care Home"
                onClick={() => {
                  setActiveId("");
                  closeMobileMenu();
                }}
              >
                <Image
                  src={LOGO_SRC}
                  alt="JP Dental Care"
                  width={260}
                  height={204}
                  className="jp-drawer-logo"
                  loading="eager"
                  style={{
                    width: "86px",
                    height: "auto",
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </Link>

              {/* Mobile Close Button */}

              <button
                type="button"
                className="jp-drawer-close"
                onClick={closeMobileMenu}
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

            {/* =================================
                MOBILE NAVIGATION LINKS
            ================================= */}

            <div className="jp-drawer-scroll">
              <nav
                className="jp-mobile-nav"
                aria-label="Mobile Navigation"
              >

                {NAV_ITEMS.map((item) => {
                  const isActive =
                    activeId === item.id;

                  if (item.hasDropdown) {
                    return (
                      <div
                        key={item.id}
                        className="jp-mobile-service-group"
                      >

                        <button
                          type="button"
                          className={`jp-mobile-link jp-mobile-service-btn ${
                            isActive ||
                            mobileServicesOpen
                              ? "is-active"
                              : ""
                          }`}
                          onClick={() =>
                            setMobileServicesOpen(
                              (prev) => !prev
                            )
                          }
                          aria-expanded={
                            mobileServicesOpen
                          }
                        >
                          <span>
                            {item.label}
                          </span>

                          <svg
                            className={`jp-chevron ${
                              mobileServicesOpen
                                ? "is-open"
                                : ""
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

                        {/* Mobile Services Dropdown */}

                        {mobileServicesOpen && (
                          <div className="jp-drawer-submenu">

                            {SERVICE_GROUPS.map(
                              (group) => {
                                const isExpanded =
                                  mobileExpandedCategory ===
                                  group.category;

                                return (
                                  <div
                                    key={group.category}
                                    className={`jp-drawer-subcat ${
                                      isExpanded
                                        ? "is-expanded"
                                        : ""
                                    }`}
                                  >
                                    <button
                                      type="button"
                                      className="jp-drawer-subcat-btn"
                                      onClick={() =>
                                        setMobileExpandedCategory(
                                          (prev) =>
                                            prev ===
                                            group.category
                                              ? null
                                              : (group.category as
                                                  | "kids"
                                                  | "adult")
                                        )
                                      }
                                      aria-expanded={
                                        isExpanded
                                      }
                                    >
                                      <span>
                                        {group.title}
                                      </span>
                                      <svg
                                        className={`jp-drawer-subcat-chevron ${
                                          isExpanded
                                            ? "is-open"
                                            : ""
                                        }`}
                                        viewBox="0 0 12 12"
                                        width="12"
                                        height="12"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.9"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                      >
                                        <path d="M3 4.5l3 3 3-3" />
                                      </svg>
                                    </button>

                                    <div
                                      className={`jp-drawer-sublist-wrap ${
                                        isExpanded
                                          ? "is-expanded"
                                          : ""
                                      }`}
                                    >
                                      <ul className="jp-drawer-sublist">
                                        {group.items.map(
                                          (sub) => (
                                            <li
                                              key={
                                                sub.name
                                              }
                                            >
                                              <Link
                                                href={getServiceHref(
                                                  group.category,
                                                  sub.name
                                                )}
                                                className="jp-drawer-sublink"
                                                onClick={() => {
                                                  setMobileExpandedCategory(
                                                    null
                                                  );
                                                  closeServicesMenu();
                                                }}
                                              >
                                                {
                                                  sub.name
                                                }
                                              </Link>
                                            </li>
                                          )
                                        )}
                                      </ul>
                                    </div>
                                  </div>
                                );
                              }
                            )}

                          </div>
                        )}

                      </div>
                    );
                  }

                  // Updated mobile navigation links

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`jp-mobile-link ${
                        isActive ? "is-active" : ""
                      }`}
                      onClick={(event) =>
                        handleNavClick(item, event)
                      }
                    >
                      <span>
                        {item.label}
                      </span>
                    </Link>
                  );
                })}

              </nav>
            </div>

            {/* =================================
                MOBILE BOTTOM ACTIONS
            ================================= */}

            <div className="jp-mobile-actions">

              <SocialIcons />

              <button
                type="button"
                className="jp-cta-btn jp-mobile-cta"
                onClick={handleAppointment}
              >
                Book Appointment
              </button>

            </div>

          </aside>
        </>
      )}

    </header>
  );
}