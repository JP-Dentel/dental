
import Link from "next/link";
import BookAppointmentButton from "../../components/BookAppointmentButton";
import SiteFooter from "../../components/SiteFooter";
import "./page.css";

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
    image: "/assets/clinic-adult-suite.webp",
  },
  {
    slug: "crowns-and-bridges",
    title: "Crowns & Bridges",
    description:
      "Custom restorations to protect weak teeth or replace missing ones.",
    image: "/assets/treatments/tooth-replacement.webp",
  },
  {
    slug: "orthodontics-and-aligners",
    title: "Orthodontics & Aligners",
    description:
      "Braces and clear aligners to improve crowding, spacing and bite.",
    image: "/assets/clinic-pediatric-play-zone.webp",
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
    image: "/assets/clinic-reception-area.webp",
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

export default function AdultServicesPage() {
  return (
    <main className="adult-services-page">
      {/* HERO */}
      <section className="adult-hero">
        <div className="adult-hero-left">
          <span className="adult-hero-pill">
            Healthy Smiles for Every Stage
          </span>

          <h1>
            Adult &amp; Family
            <span>Dentistry</span>
          </h1>

          <p className="adult-hero-desc">
            Comprehensive dental care for individuals and families,
            because every smile matters.
          </p>

          <Link
            href="/#contact-us"
            className="adult-hero-btn"
          >
            Explore Our Services <ArrowRight />
          </Link>
        </div>

        <div className="adult-hero-right">
          <img
            src="/assets/clinic-reception-wide.webp"
            alt="Happy family at JP Dental Care"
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
        <Link href="/#services">Services</Link>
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
            Our team is ready to listen, assess your needs
            and guide you towards the most suitable treatment
            — at a pace that feels right for you.
          </p>

          <BookAppointmentButton className="adult-appt-cta">
            Book an Appointment <ArrowRight />
          </BookAppointmentButton>
        </div>

        <div className="adult-appt-image">
          <img
            src="/assets/clinic-dental-suite-banner.webp"
            alt="JP Dental Care appointment"
          />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
