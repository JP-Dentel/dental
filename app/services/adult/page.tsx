import Link from "next/link";
import BookAppointmentButton from "../../components/BookAppointmentButton";
import "./page.css";

const ADULT_SERVICES = [
  {
    slug: "general-and-preventive-dentistry",
    title: "General & Preventive Dentistry",
    description:
      "Maintain your oral health with routine dental check-ups, professional cleaning and personalized preventive care.",
    image: "/assets/treatments/preventive-care.png",
  },
  {
    slug: "restorative-dentistry",
    title: "Restorative Dentistry",
    description:
      "Restore damaged or weakened teeth with carefully planned treatments designed around your individual needs.",
    image: "/assets/treatments/restorative-care.png",
  },
  {
    slug: "root-canal-treatment",
    title: "Root Canal Treatment",
    description:
      "Preserve an infected or inflamed tooth with a targeted root canal procedure carried out with precision and care.",
    image: "/assets/clinic-4.jpg",
  },
  {
    slug: "crowns-and-bridges",
    title: "Crowns & Bridges",
    description:
      "Protect weakened teeth and replace missing ones with well-fitted crowns and bridges crafted for comfort and function.",
    image: "/assets/treatments/tooth-replacement.png",
  },
  {
    slug: "orthodontics-and-aligners",
    title: "Orthodontics & Aligners",
    description:
      "Improve tooth alignment and correct bite concerns with modern orthodontic options including clear aligners.",
    image: "/assets/clinic-2.jpg",
  },
  {
    slug: "smile-makeover-and-cosmetic-dentistry",
    title: "Smile Makeover & Cosmetic Dentistry",
    description:
      "Discover personalized cosmetic dental options designed to enhance the appearance and confidence of your smile.",
    image: "/assets/treatments/cosmetic-dentistry.png",
  },
  {
    slug: "dental-implants",
    title: "Dental Implants",
    description:
      "Replace missing teeth with implant-supported restorations that look, feel and function like your natural teeth.",
    image: "/assets/clinic-3.jpg",
  },
  {
    slug: "dentures-and-removable-prosthodontics",
    title: "Dentures & Removable Prosthodontics",
    description:
      "Explore comfortable, well-fitted removable prosthetic options to restore everyday oral function and confidence.",
    image: "/assets/clinic-5.jpg",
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

          <Link href="/#contact-us" className="adult-hero-btn">
            Explore Our Services <ArrowRight />
          </Link>
        </div>

        <div className="adult-hero-right">
          <img
            src="/assets/banner-1.jpg"
            alt="Happy family at JP Dental Care"
          />
        </div>
      </section>

      {/* BREADCRUMB */}
      <nav className="adult-breadcrumb" aria-label="Breadcrumb">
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
            Professional dental treatments for healthy, confident smiles.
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
                    <img src={service.image} alt={service.title} />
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
          <span className="adult-appt-eyebrow">Book a Visit</span>

          <h2>
            Your smile deserves <em>expert care</em>
          </h2>

          <p>
            Our team is ready to listen, assess your needs and guide you
            towards the most suitable treatment — at a pace that feels
            right for you.
          </p>

          <BookAppointmentButton className="adult-appt-cta">
            Book an Appointment <ArrowRight />
          </BookAppointmentButton>
        </div>

        <div className="adult-appt-image">
          <img
            src="/assets/banner-2.jpg"
            alt="JP Dental Care appointment"
          />
        </div>
      </section>
    </main>
  );
}