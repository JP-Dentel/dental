import Link from "next/link";
import BookAppointmentButton from "../../components/BookAppointmentButton";
import "./page.css";

const KIDS_SERVICES = [
  {
    slug: "pediatric-checkups-fluoride-care",
    title: "Pediatric Check-ups & Fluoride Care",
    description:
      "Gentle dental examinations and preventive fluoride care to support healthy teeth, strong enamel and confident smiles as children grow.",
    image: "/assets/treatments/kids-checkup.png",
  },
  {
    slug: "pit-and-fissure-sealants",
    title: "Pit & Fissure Sealants",
    description:
      "A preventive treatment that helps protect the deep grooves of children's back teeth from food particles and tooth decay.",
    image: "/assets/treatments/kids-sealants.png",
  },
  {
    slug: "pediatric-fillings-and-crowns",
    title: "Pediatric Fillings & Crowns",
    description:
      "Restorative dental care designed to repair damaged or decayed baby teeth while supporting their natural function.",
    image: "/assets/treatments/kids-fillings.png",
  },
  {
    slug: "baby-tooth-pulp-therapy",
    title: "Baby Tooth Pulp Therapy (Pulpectomy)",
    description:
      "Specialized treatment to manage infection inside a baby tooth and preserve the tooth when clinically appropriate.",
    image: "/assets/treatments/kids-pulp.png",
  },
  {
    slug: "space-maintainers-growth-guidance",
    title: "Space Maintainers & Growth Guidance",
    description:
      "Dental space management and developmental monitoring to help guide the proper alignment and growth of a child's teeth.",
    image: "/assets/treatments/kids-space.png",
  },
  {
    slug: "habit-breaking-appliances",
    title: "Habit-Breaking Appliances",
    description:
      "Personalized guidance and dental appliances that may help address oral habits affecting children's dental development.",
    image: "/assets/treatments/kids-habits.png",
  },
  {
    slug: "laser-tongue-lip-tie-release",
    title: "Laser Tongue-Tie & Lip-Tie Release",
    description:
      "Assessment and suitable treatment options for restricted tongue or lip movement when it affects oral function.",
    image: "/assets/treatments/kids-laser.png",
  },
  {
    slug: "sedation-special-needs-dentistry",
    title: "Sedation & Special Needs Dentistry",
    description:
      "Thoughtful, individualized dental care planned around each child's comfort, communication and additional support needs.",
    image: "/assets/treatments/kids-sedation.png",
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

export default function KidsServicesPage() {
  return (
    <main className="kids-services-page">
      {/* HERO */}
      <section className="kids-services-hero">
        <div className="kids-hero-left">
          <p className="kids-eyebrow">JP DENTAL CARE · OUR SERVICES</p>
          <h1>
            Kids &amp; Pediatric
            <span>Dentistry</span>
          </h1>
          <p className="kids-hero-desc">
            Every child deserves a positive dental experience. At JP Dental
            Care, we focus on gentle, age-appropriate dental care that supports
            healthy development and helps little smiles grow with confidence.
          </p>

          <div className="kids-hero-actions">
            <Link href="/#contact-us" className="kids-hero-btn">
              Book a Kids Visit <ArrowRight />
            </Link>
            <Link href="/services/adult" className="kids-switch-link">
              View Adult &amp; Family Dentistry <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="kids-hero-right">
          <img
            src="/assets/kids-banner.jpg"
            alt="Happy child smiling at JP Dental Care"
          />
        </div>
      </section>

      {/* BREADCRUMB + QUICK LINK TO ADULT */}
      <nav className="kids-breadcrumb" aria-label="Breadcrumb">
        <div className="kids-breadcrumb-trail">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/#services">Services</Link>
          <span>/</span>
          <span>Kids &amp; Pediatric Dentistry</span>
        </div>

        <Link href="/services/adult" className="kids-adult-badge">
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
                    <img src={service.image} alt={service.title} />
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
          <Link href="/services/adult" className="kids-bottom-secondary">
            Explore Adult &amp; Family Dentistry <ArrowRight />
          </Link>
        </div>
      </section>
    </main>
  );
}