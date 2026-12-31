import Image from "next/image";
import Link from "next/link";
import { CLINIC_INFO } from "../data/clinic";
import "./SiteFooter.css";

const KIDS_SERVICES = [
  {
    name: "Pediatric Check-ups & Fluoride Care",
    slug: "pediatric-checkups-fluoride-care",
  },
  {
    name: "Pit & Fissure Sealants",
    slug: "pit-and-fissure-sealants",
  },
  {
    name: "Pediatric Fillings & Crowns",
    slug: "pediatric-fillings-and-crowns",
  },
  {
    name: "Pulp Therapy for Baby Teeth (Pulpotomy & Pulpectomy)",
    slug: "baby-tooth-pulp-therapy",
  },
  {
    name: "Space Maintainers & Growth Guidance",
    slug: "space-maintainers-growth-guidance",
  },
  {
    name: "Oral Habit Guidance & Appliances",
    slug: "habit-breaking-appliances",
  },
  {
    name: "Tongue-Tie Assessment & Release",
    slug: "laser-tongue-lip-tie-release",
  },
  {
    name: "Behaviour Support, Sedation & Special Care Dentistry",
    slug: "sedation-special-needs-dentistry",
  },
];

const ADULT_SERVICES = [
  {
    name: "General & Preventive Dentistry",
    slug: "general-and-preventive-dentistry",
  },
  {
    name: "Restorative Dentistry",
    slug: "restorative-dentistry",
  },
  {
    name: "Root Canal Treatment",
    slug: "root-canal-treatment",
  },
  {
    name: "Crowns & Bridges",
    slug: "crowns-and-bridges",
  },
  {
    name: "Orthodontics & Aligners",
    slug: "orthodontics-and-aligners",
  },
  {
    name: "Smile Makeover & Cosmetic Dentistry",
    slug: "smile-makeover-and-cosmetic-dentistry",
  },
  {
    name: "Dental Implants",
    slug: "dental-implants",
  },
  {
    name: "Dentures & Removable Prosthodontics",
    slug: "dentures-and-removable-prosthodontics",
  },
];
export default function SiteFooter({
  className = "",
}: {
  className?: string;
}) {
  return (
    <footer className={`contact-footer ${className}`.trim()}>

      <div className="jp-footer-grid">

        {/* =====================================
            1. FOOTER LOGO
        ===================================== */}

        <div className="jp-footer-brand">

          <div className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2.5 shadow-[0_6px_18px_rgba(5,10,25,0.22)]">

            <Image
              src="/assets/jp-dental-logo.webp"
              alt="JP Dental Care Logo"
              width={176}
              height={68}
              className="h-14.5 w-auto object-contain"
            />

          </div>

          <p className="jp-footer-description">
            Caring for smiles across generations with gentle,
            modern and patient-focused dental care in {CLINIC_INFO.city},{" "}
            {CLINIC_INFO.district}.
          </p>

          <address className="mt-3 not-italic text-[13px] leading-[1.6] text-white/80">
            <div>{CLINIC_INFO.address}</div>
            <div>
              <a
                href={CLINIC_INFO.phoneHref}
                className="transition hover:text-white"
              >
                {CLINIC_INFO.phone}
              </a>
            </div>
            <div>
              <a
                href={CLINIC_INFO.emailHref}
                className="transition hover:text-white"
              >
                {CLINIC_INFO.email}
              </a>
            </div>
            <div>{CLINIC_INFO.timings}</div>
          </address>

        </div>

        {/* =====================================
            2. QUICK LINKS
        ===================================== */}

        <div className="jp-footer-quick">

          <h4 className="footer-heading">
            Quick Links
          </h4>

          <nav
            className="jp-footer-links"
            aria-label="Quick links"
          >

            <Link href="/">Home</Link>

            <Link href="/about">About Us</Link>

            <Link href="/#services">Services</Link>

            <Link href="/#why-us">Why Choose Us</Link>

            <Link href="/blog">Blogs</Link>

            <Link href="/#review">Patient Reviews</Link>

            <Link href="/#contact-us">Contact</Link>

          </nav>

        </div>

        {/* =====================================
            3. KIDS SERVICES
        ===================================== */}

        <div className="jp-footer-kids">

          <h4 className="footer-heading">
            Kids Services
          </h4>

          <nav
            className="jp-footer-links"
            aria-label="Kids dental services"
          >

            {KIDS_SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/kids/${service.slug}`}
              >
                {service.name}
              </Link>
            ))}

          </nav>

        </div>

        {/* =====================================
            4. ADULT SERVICES
        ===================================== */}

        <div className="jp-footer-adult">

          <h4 className="footer-heading">
            Adult Services
          </h4>

          <nav
            className="jp-footer-links"
            aria-label="Adult dental services"
          >

            {ADULT_SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/adult/${service.slug}`}
              >
                {service.name}
              </Link>
            ))}

          </nav>

        </div>

        {/* =====================================
            5. CONNECT WITH US
        ===================================== */}

        <div className="jp-footer-connect">

          <h4 className="footer-heading">
            Connect With Us
          </h4>

          <div
            className="jp-social-group mt-5"
            aria-label="Social media"
          >

            {/* Instagram */}

            <a
              href="https://www.instagram.com/jp_pediatric_dental_care/reels/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="jp-social-link"
            >

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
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
              href="https://www.youtube.com/@JPpediatricdentalcare"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="jp-social-link"
            >

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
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
              href="https://www.facebook.com/profile.php?id=61597852014090&sk=reels_tab"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="jp-social-link"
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
              href={CLINIC_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="jp-social-link jp-whatsapp-link"
            >

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >

                <path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.4-4.9a8.4 8.4 0 1 1 16.1-3.9Z" />

                <path d="M8.5 8.2 c0.2 -0.5 0.5 -0.5 0.8 -0.5 h0.4 c0.2 0 0.3 0.1 0.4 0.4 l0.7 1.7 c0.1 0.2 0.1 0.4 -0.1 0.6 l-0.5 0.6 c-0.2 0.2 -0.4 0.1 -0.6 0.4 c0.8 1 1.5 1.8 2.5 2.2 c0.2 0.1 0.3 0.1 0.5 0 l0.7 -0.8 c0.2 -0.2 0.4 -0.2 0.6 -0.1 l1.6 0.8 c0.2 0.1 0.3 0.3 0.3 0.5 c0 0.3 -0.2 1.1 -0.7 1.4 c-0.5 0.4 -1.1 0.5 -1.7 0.3 c-1 -0.3 -2.2 -0.9 -3.3 -1.9 c-1 -1 -1.7 -2 -2 -3 c-0.2 -0.7 -0.1 -1.4 0.3 -2 Z" />

              </svg>

            </a>

            {/* Email */}

            <a
              href={CLINIC_INFO.emailHref}
              aria-label={`Email ${CLINIC_INFO.email}`}
              title={CLINIC_INFO.email}
              className="jp-social-link"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
                <path d="m3.5 6.5 8.5 6 8.5-6" />
              </svg>
            </a>

          </div>

          <p className="jp-footer-social-description">
            Follow us for updates and dental care tips.
          </p>

        </div>

      </div>

      <div className="footer-bottom jp-footer-bottom">
  <span>
    © 2026 {CLINIC_INFO.name}. All rights reserved.
  </span>

  <span>
    Powered by{" "}
    <a
      href="https://tech.kanavu.org"
      target="_blank"
      rel="noopener noreferrer"
      className="jp-footer-developer"
    >
      Kanavu Technologies
    </a>
  </span>
</div>

    </footer>
  );
}