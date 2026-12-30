
import type { Metadata } from "next";
import Link from "next/link";
import BookAppointmentButton from "../../components/BookAppointmentButton";
import SiteFooter from "../../components/SiteFooter";
import { CLINIC_INFO } from "../../data/clinic";
import "./page.css";

export const metadata: Metadata = {
  title:
    "Adult & Family Dental Treatments in Paramathi Velur, Namakkal | JP Dental Care",
  description:
    "Comprehensive adult & senior dental care in Paramathi Velur, Namakkal: cleanings, fillings, painless root canal treatment, zirconia crowns & bridges, braces, clear aligners, implants & dentures.",
  alternates: {
    canonical: "/services/adult",
  },
  openGraph: {
    title:
      "Adult & Family Dentist in Paramathi Velur, Namakkal | JP Dental Care",
    description:
      "Gentle preventive, restorative, orthodontic, and tooth replacement treatments at Sakthi Nagar St, Paramathi, Velur, Tamil Nadu 638182.",
    url: "/services/adult",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/assets/clinic-reception-wide.webp",
        alt: "JP Dental Care adult and family dental clinic in Paramathi Velur, Namakkal",
      },
    ],
  },
};

const ADULT_SERVICES = [
  {
    slug: "general-and-preventive-dentistry",
    title: "General & Preventive Dentistry",
    description:
      "Supporting lifelong oral health through routine examinations, professional cleaning and personalised home-care advice.",
    image: "/assets/treatments/preventive-care.webp",
  },
  {
    slug: "restorative-dentistry",
    title: "Restorative Dentistry",
    description:
      "Repairing decayed, chipped or worn teeth with tooth-coloured restorations.",
    image: "/assets/treatments/restorative-care.webp",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    description:
      "Treatment for infected or irreversibly inflamed pulp that helps save your natural tooth.",
    image: "/assets/treatments/adult-3-root-canal.webp",
  },
  {
    slug: "crowns-and-bridges",
    title: "Crowns & Bridges",
    description:
      "Custom restorations to protect weak teeth or replace missing ones.",
    image: "/assets/treatments/adult-4-crowns.webp",
  },
  {
    slug: "orthodontics-and-aligners",
    title: "Orthodontics & Aligners",
    description:
      "Braces and clear aligners to improve crowding, spacing and bite.",
    image: "/assets/treatments/adult-5-aligners.webp",
  },
  {
    slug: "smile-makeover-and-cosmetic-dentistry",
    title: "Smile Makeover & Cosmetic Dentistry",
    description:
      "Teeth whitening, bonding and veneers planned around your smile.",
    image: "/assets/treatments/adult-6-smile-makeover.webp",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    description:
      "Artificial roots that support crowns, bridges or dentures to replace missing teeth.",
    image: "/assets/treatments/tooth-replacement.webp",
  },
  {
    slug: "dentures-and-removable-prosthodontics",
    title: "Dentures & Removable Prosthodontics",
    description:
      "Full and partial dentures to support chewing, speech and appearance.",
    image: "/assets/treatments/adult-8-dentures.webp",
  },
];

function ArrowRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

const ADULT_COLLECTION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${CLINIC_INFO.siteUrl}/services/adult#collection`,
      url: `${CLINIC_INFO.siteUrl}/services/adult`,
      name: `Adult & Family Dental Treatments in ${CLINIC_INFO.city}, ${CLINIC_INFO.district}`,
      description:
        "Comprehensive adult and senior dentistry in Paramathi Velur and Namakkal — preventive care, root canals, crowns, aligners, implants, and dentures.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CLINIC_INFO.siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${CLINIC_INFO.siteUrl}/services` },
        { "@type": "ListItem", position: 3, name: "Adult & Family Dentistry", item: `${CLINIC_INFO.siteUrl}/services/adult` },
      ],
    },
    {
      "@type": "ItemList",
      name: "Adult Dental Treatments",
      itemListElement: ADULT_SERVICES.map((service, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: service.title,
        url: `${CLINIC_INFO.siteUrl}/services/adult/${service.slug}`,
      })),
    },
  ],
};

export default function AdultServicesPage() {
  return (
    <main className="adult-services-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ADULT_COLLECTION_SCHEMA),
        }}
      />
      {/* HERO */}
      <section className="adult-hero">
        <div className="adult-hero-left">
          <span className="adult-hero-pill">
            {CLINIC_INFO.name} • {CLINIC_INFO.city}, {CLINIC_INFO.district}
          </span>

          <h1>
            Adult &amp; Family
            <span>Dentistry</span>
          </h1>

          <p className="adult-hero-desc">
            Gentle, modern dental care for parents, adults, and seniors across{" "}
            {CLINIC_INFO.city}, Velur, and {CLINIC_INFO.district} &mdash; from
            preventive cleanings to root canals, aligners, and dental implants.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="adult-hero-btn"
            >
              Book a Consultation <ArrowRight />
            </Link>

            <Link
              href="/services/kids"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1C2947]/15 bg-white px-5 py-3 text-[14px] font-bold text-[#14213D] transition hover:border-[#0e8e97] hover:text-[#0e8e97]"
            >
              View Kids &amp; Pediatric Dentistry <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="adult-hero-right">
          <img
            src="/assets/clinic-reception-wide.webp"
            alt="JP Dental Care adult and family clinic reception in Paramathi Velur, Namakkal"
          />
        </div>
      </section>

      {/* BREADCRUMB */}
      <nav
        className="adult-breadcrumb"
        aria-label="Breadcrumb"
      >
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/services">Services</Link>
        <span>/</span>
        <span>Adult &amp; Family Dentistry</span>
      </nav>

      {/* ADULT SERVICES - 4x2 U SHAPE DESIGN */}
      <section className="adult-services-gallery">
        <div className="adult-gallery-heading">
          <span>JP DENTAL CARE · ADULT SERVICES</span>

          <h2>Care for Every Smile</h2>

          <p>
            Professional dental treatments for healthy,
            confident smiles.
          </p>

          <div className="adult-heading-line" />
        </div>

        <div className="adult-u-grid">
          {ADULT_SERVICES.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/adult/${service.slug}`}
              className={`adult-u-item adult-u-item-${index + 1}`}
            >
              <div className="adult-u-border" />

              <div className="adult-u-content">
                <span className="adult-u-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <span className="adult-u-link">
                  Explore More <ArrowRight />
                </span>
              </div>

              <div className="adult-u-photo">
                <div className="adult-u-photo-ring">
                  <div className="adult-u-photo-inner">
                    <img
                      src={service.image}
                      alt={service.title}
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* APPOINTMENT */}
      <section className="adult-appt-section">
        <div className="adult-appt-bg">
          <span className="adult-appt-eyebrow">
            Book a Visit
          </span>

          <h2>
            Your smile deserves <em>expert care</em>
          </h2>

          <p>
            Our team at {CLINIC_INFO.name}, {CLINIC_INFO.city} ({CLINIC_INFO.district})
            is ready to listen, assess your needs and guide you towards the most
            suitable treatment &mdash; at a pace that feels right for you.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <BookAppointmentButton className="adult-appt-cta">
              Book an Appointment <ArrowRight />
            </BookAppointmentButton>

            <Link
              href="/services/kids"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1C2947]/15 bg-white px-5 py-3 text-[14px] font-bold text-[#14213D] transition hover:border-[#0e8e97] hover:text-[#0e8e97]"
            >
              Explore Kids Care <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="adult-appt-image">
          <img
            src="/assets/clinic-dental-suite-banner.webp"
            alt="Modern adult dental treatment suite at JP Dental Care in Paramathi Velur, Namakkal"
          />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
