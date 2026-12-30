
import type { Metadata } from "next";
import Link from "next/link";
import BookAppointmentButton from "../../components/BookAppointmentButton";
import SiteFooter from "../../components/SiteFooter";
import { CLINIC_INFO } from "../../data/clinic";
import "./page.css";

export const metadata: Metadata = {
  title:
    "Kids & Pediatric Dental Services in Paramathi Velur, Namakkal | JP Dental Care",
  description:
    "Gentle pediatric dentistry in Paramathi Velur, Namakkal led by Dr. J. Parthipann (MDS): kids check-ups, fluoride varnish, sealants, baby tooth pulp therapy, space maintainers, habit guidance & tongue-tie release.",
  alternates: {
    canonical: "/services/kids",
  },
  openGraph: {
    title:
      "Kids & Pediatric Dentist in Paramathi Velur, Namakkal | JP Dental Care",
    description:
      "Child-friendly preventive and specialty pediatric dentistry at Sakthi Nagar St, Paramathi, Velur, Tamil Nadu 638182.",
    url: "/services/kids",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/assets/clinic-kids-play-zone.webp",
        alt: "JP Dental Care kids play zone and pediatric clinic in Paramathi Velur, Namakkal",
      },
    ],
  },
};

const KIDS_SERVICES = [
  {
    slug: "pediatric-checkups-fluoride-care",
    title: "Pediatric Check-ups & Fluoride Care",
    description:
      "Regular dental check-ups to monitor your child's oral health and growth, with fluoride varnish recommended based on age and cavity risk.",
    image: "/assets/treatments/kids-1-checkup.webp",
  },
  {
    slug: "pit-and-fissure-sealants",
    title: "Pit & Fissure Sealants",
    description:
      "Thin protective coatings applied to the grooves of back teeth to help prevent tooth decay.",
    image: "/assets/treatments/kids-2-sealants.webp",
  },
  {
    slug: "pediatric-fillings-and-crowns",
    title: "Pediatric Fillings & Crowns",
    description:
      "Restoring damaged or decayed baby teeth to support comfortable chewing, natural function and space for permanent teeth.",
    image: "/assets/treatments/kids-3-fillings.webp",
  },
  {
    slug: "baby-tooth-pulp-therapy",
    title: "Pulp Therapy for Baby Teeth (Pulpotomy & Pulpectomy)",
    description:
      "Specialized care for baby teeth affected by deep decay or injury, helping relieve pain and retain the tooth when appropriate.",
    image: "/assets/treatments/kids-4-pulpectomy.webp",
  },
  {
    slug: "space-maintainers-growth-guidance",
    title: "Space Maintainers & Growth Guidance",
    description:
      "Monitoring tooth eruption and jaw growth, with custom space maintainers when needed to support healthy dental development.",
    image: "/assets/treatments/kids-5-space-maintainer.webp",
  },
  {
    slug: "habit-breaking-appliances",
    title: "Oral Habit Guidance & Appliances",
    description:
      "Positive coaching and suitable appliances when needed to address persistent oral habits affecting dental development.",
    image: "/assets/treatments/kids-6-habit-care.webp",
  },
  {
    slug: "laser-tongue-lip-tie-release",
    title: "Tongue-Tie Assessment & Release",
    description:
      "Function-based assessment of restricted tongue movement and feeding difficulties, with release considered when appropriate.",
    image: "/assets/treatments/kids-laser.webp",
  },
  {
    slug: "sedation-special-needs-dentistry",
    title: "Behaviour Support, Sedation & Special Care Dentistry",
    description:
      "Individualised dental care for children with dental anxiety, sensory sensitivities or special healthcare needs.",
    image: "/assets/treatments/kids-8-sedation.webp",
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

const KIDS_COLLECTION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${CLINIC_INFO.siteUrl}/services/kids#collection`,
      url: `${CLINIC_INFO.siteUrl}/services/kids`,
      name: `Kids & Pediatric Dental Services in ${CLINIC_INFO.city}, ${CLINIC_INFO.district}`,
      description:
        "Pediatric and preventive dental treatments for infants, children, and teens in Paramathi Velur and Namakkal.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CLINIC_INFO.siteUrl}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${CLINIC_INFO.siteUrl}/services` },
        { "@type": "ListItem", position: 3, name: "Kids & Pediatric Dentistry", item: `${CLINIC_INFO.siteUrl}/services/kids` },
      ],
    },
    {
      "@type": "ItemList",
      name: "Pediatric Dental Services",
      itemListElement: KIDS_SERVICES.map((service, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: service.title,
        url: `${CLINIC_INFO.siteUrl}/services/kids/${service.slug}`,
      })),
    },
  ],
};

export default function KidsServicesPage() {
  return (
    <main className="kids-services-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(KIDS_COLLECTION_SCHEMA),
        }}
      />
      {/* HERO */}
      <section className="kids-services-hero">
        <div className="kids-hero-left">
          <p className="kids-eyebrow">
            JP DENTAL CARE · {CLINIC_INFO.city.toUpperCase()}, {CLINIC_INFO.district.toUpperCase()}
          </p>

          <h1>
            Kids &amp; Pediatric
            <span>Dentistry</span>
          </h1>

          <p className="kids-hero-desc">
            Every child deserves a calm, positive dental experience. Led by{" "}
            {CLINIC_INFO.doctor.name} ({CLINIC_INFO.doctor.qualification}) in{" "}
            {CLINIC_INFO.city}, {CLINIC_INFO.district}, we provide gentle,
            age-appropriate care that helps little smiles grow cavity-free and
            confident.
          </p>

          <div className="kids-hero-actions">
            <Link href="/#contact-us" className="kids-hero-btn">
              Book a Kids Visit <ArrowRight />
            </Link>

            <Link
              href="/services/adult"
              className="kids-switch-link"
            >
              View Adult &amp; Family Dentistry <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="kids-hero-right">
          <img
            src="/assets/clinic-kids-play-zone.webp"
            alt="Child-friendly pediatric dental play zone at JP Dental Care in Paramathi Velur, Namakkal"
          />
        </div>
      </section>

      {/* BREADCRUMB + QUICK LINK TO ADULT */}
      <nav className="kids-breadcrumb" aria-label="Breadcrumb">
        <div className="kids-breadcrumb-trail">
          <Link href="/">Home</Link>
          <span>/</span>

          <Link href="/services">Services</Link>
          <span>/</span>

          <span>Kids &amp; Pediatric Dentistry</span>
        </div>

        <Link
          href="/services/adult"
          className="kids-adult-badge"
        >
          Also Explore: Adult &amp; Family Dentistry →
        </Link>
      </nav>

      {/* KIDS SERVICES - 4x2 U-SHAPE GRID */}
      <section className="kids-services-content">
        <div className="kids-section-heading">
          <p>OUR PEDIATRIC SERVICES</p>

          <h2>Thoughtful Care for Every Growing Smile</h2>

          <span>
            Explore our pediatric dental treatments and discover how each
            service can support your child&apos;s oral health at different stages
            of growth.
          </span>

          <div className="kids-heading-line" />
        </div>

        <div className="kids-u-grid">
          {KIDS_SERVICES.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services/kids/${service.slug}`}
              className={`kids-u-item kids-u-item-${index + 1}`}
            >
              <div className="kids-u-border" />

              <div className="kids-u-content">
                <span className="kids-u-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <span className="kids-u-link">
                  Explore Service <ArrowRight />
                </span>
              </div>

              <div className="kids-u-photo">
                <div className="kids-u-photo-ring">
                  <div className="kids-u-photo-inner">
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

      {/* BOTTOM CTA + ADULT PAGE LINK */}
      <section className="kids-services-bottom">
        <p>GENTLE CARE · HEALTHY HABITS · GROWING SMILES</p>

        <h2>A Positive Dental Journey Starts Here</h2>

        <span>
          The right dental guidance at every stage can help children build
          healthy habits that last a lifetime.
        </span>

        <div className="kids-bottom-actions">
          <BookAppointmentButton className="kids-bottom-btn">
            Book an Appointment <ArrowRight />
          </BookAppointmentButton>

          <Link
            href="/services/adult"
            className="kids-bottom-secondary"
          >
            Explore Adult &amp; Family Dentistry <ArrowRight />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
