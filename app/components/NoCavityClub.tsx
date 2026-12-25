"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import "./NoCavityClub.css";

const CHAMPIONS = Array.from({ length: 9 }, (_, index) => ({
  id: index + 1,
  src: `/assets/no-cavity-club/patient-${index + 1}.webp`,
}));

const COLORS = [
  "#75D5CC",
  "#F5B59B",
  "#CBA8ED",
  "#F5D66C",
  "#75D5CC",
  "#F5B59B",
  "#CBA8ED",
];

const STEPS = [
  {
    number: "1",
    image: "/assets/no-cavity-club/visit-us.webp",
    alt: "JP Dental Care clinic reception",
    title: "Visit Us",
    description:
      "Schedule a regular dental check-up at JP Dental Care.",
  },
  {
    number: "2",
    image: "/assets/no-cavity-club/get-checked.webp",
    alt: "Dental check-up at JP Dental Care",
    title: "Get Checked",
    description:
      "Our dentist examines your child's teeth thoroughly.",
  },
  {
    number: "3",
    image: "/assets/no-cavity-club/club-member.webp",
    alt: "No Cavity Club member at JP Dental Care",
    title: "Zero Cavities = Member!",
    description:
      "No cavities found? Congratulations, welcome to the club!",
  },
];

function AwardMedal() {
  return (
    <svg
      viewBox="0 0 80 100"
      className="ncc-award-svg"
      aria-hidden="true"
    >
      {/* Teal Ribbons */}

      <path
        d="M22 53 L8 91 L25 85 L34 99 L45 61Z"
        fill="#00A99D"
      />

      <path
        d="M57 53 L72 91 L55 85 L46 99 L35 61Z"
        fill="#00BDB0"
      />

      <path
        d="M24 65 L18 85 L26 82 L32 90 L39 66Z"
        fill="#008D85"
      />

      {/* Gold Medal */}

      <circle
        cx="40"
        cy="35"
        r="33"
        fill="#EBAA13"
      />

      <circle
        cx="40"
        cy="35"
        r="30"
        fill="#FFD65A"
        stroke="#FFF1AD"
        strokeWidth="3"
      />

      <circle
        cx="40"
        cy="35"
        r="24"
        fill="#FFC62E"
        stroke="#EAA81A"
        strokeWidth="2"
      />

      {/* Golden Star */}

      <path
        d="M40 16 L46 28 L60 30 L50 40
           L52 54 L40 47 L28 54 L30 40
           L20 30 L34 28Z"
        fill="#FFF5C5"
        stroke="#FFE58B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Medal Shine */}

      <path
        d="M17 28 Q21 12 37 9"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export default function NoCavityClub() {

  // Duplicate photos for seamless mobile looping.
  // Duplicate photos are hidden in desktop view.

  const repeatedChampions = [
    ...CHAMPIONS,
    ...CHAMPIONS,
  ];

  return (
    <section
      id="no-cavity-club"
      className="ncc-section"
      aria-labelledby="ncc-title"
    >
      {/* Decorative Background */}

      <div
        className="ncc-background"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="none"
        >
          <path
            d="M0 100
               C350 420 650 30 1000 160
               C1200 230 1300 130 1440 60
               L1440 800 L0 800Z"
            fill="#D6F5EF"
            opacity="0.55"
          />

          <path
            d="M0 620
               C350 850 700 420 1050 650
               C1200 730 1350 600 1440 520
               L1440 800 L0 800Z"
            fill="#C6F0E7"
            opacity="0.4"
          />
        </svg>
      </div>

      <div className="ncc-container">

        {/* Main Hero */}

        <Reveal>
          <div className="ncc-hero">

            <div className="ncc-hero-content">

              <h2
                id="ncc-title"
                className="ncc-title"
              >
                No Cavity{" "}

                <span className="ncc-title-club">
                  Club
                </span>
              </h2>

              <p className="ncc-description">
                Making cavity prevention fun and rewarding
                for every child.
              </p>

            </div>

            {/* Tooth Mascot */}

            <div className="ncc-mascot">

              <span
                className="ncc-star ncc-star-one"
                aria-hidden="true"
              >
                ★
              </span>

              <span
                className="ncc-star ncc-star-two"
                aria-hidden="true"
              >
                ★
              </span>

              <span
                className="ncc-confetti ncc-confetti-one"
                aria-hidden="true"
              />

              <span
                className="ncc-confetti ncc-confetti-two"
                aria-hidden="true"
              />

              <span
                className="ncc-confetti ncc-confetti-three"
                aria-hidden="true"
              />

              <Image
                src="/assets/no-cavity-club/mascot.webp"
                alt="Happy tooth mascot wearing a crown with a golden trophy"
                fill
                sizes="(max-width: 768px) 220px, 350px"
                className="ncc-mascot-image"
              />

            </div>

          </div>
        </Reveal>

        {/* Smile Champions */}

        <Reveal delayMs={80}>

          <div className="ncc-wall">

            <div className="ncc-wall-heading">

              <h3>Smile Champions</h3>

              <p>WALL OF FAME</p>

            </div>

            {/* Desktop Gallery and Mobile Infinite Loop */}

            <div
              className="ncc-champions"
              tabIndex={0}
              role="region"
              aria-label="Smile Champions photo gallery"
            >

              <div className="ncc-champions-track">

                {repeatedChampions.map((champion, index) => {

                  const isDuplicate =
                    index >= CHAMPIONS.length;

                  const colorIndex =
                    (index % CHAMPIONS.length) %
                    COLORS.length;

                  return (
                    <article
                      key={`${champion.id}-${index}`}
                      className={`ncc-champion ${
                        isDuplicate
                          ? "ncc-champion-copy"
                          : ""
                      }`}
                      aria-hidden={
                        isDuplicate ? true : undefined
                      }
                    >

                      <div
                        className="ncc-photo-frame"
                        style={{
                          borderColor: COLORS[colorIndex],
                        }}
                      >

                        <div className="ncc-photo">

                          {/* Corrected Patient Image */}

                          <Image
                            src={champion.src}
                            alt={
                              isDuplicate
                                ? ""
                                : `Smile Champion ${champion.id}`
                            }
                            width={400}
                            height={400}
                            sizes="(max-width: 768px) 120px, 165px"
                            className="ncc-patient-image"
                            draggable={false}
                            style={{
                              position: "absolute",
                              inset: 0,
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              objectPosition: "center",
                            }}
                          />

                        </div>

                      </div>

                      {/* Award Medal */}

                      <div className="ncc-medal">
                        <AwardMedal />
                      </div>

                    </article>
                  );
                })}

              </div>

            </div>

          </div>

        </Reveal>

        {/* Membership Steps */}

        <Reveal delayMs={120}>

          <div className="ncc-membership">

            <div className="ncc-steps">

              {STEPS.map((step, index) => (

                <article
                  key={step.number}
                  className="ncc-step"
                >

                  {/* Real Clinic Image */}

                  <div className="ncc-step-image">

                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(max-width: 768px) 30vw, 240px"
                      className="ncc-step-photo"
                      draggable={false}
                    />

                    {/* Step Number Badge */}

                    <div
                      className={`ncc-step-number ${
                        index === 1
                          ? "ncc-step-orange"
                          : "ncc-step-teal"
                      }`}
                    >
                      {step.number}
                    </div>

                  </div>

                  {/* Dotted Connector */}

                  {index < STEPS.length - 1 && (

                    <svg
                      className="ncc-step-connector"
                      viewBox="0 0 300 50"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M5 45 Q150 -30 295 45"
                        fill="none"
                        stroke="#76CDBD"
                        strokeWidth="3"
                        strokeDasharray="3 9"
                        strokeLinecap="round"
                      />
                    </svg>

                  )}

                  {/* Step Content */}

                  <h4>{step.title}</h4>

                  <p>{step.description}</p>

                </article>

              ))}

            </div>

          </div>

        </Reveal>

      </div>

      {/* Seamless Bottom Splash Wave into Contact Section */}
      <div className="ncc-bottom-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none">
          <path
            d="M0 54C75 28 138 78 215 92C308 108 386 44 484 54C578 64 646 98 738 82C830 66 894 26 988 38C1074 49 1138 96 1236 86C1324 77 1386 38 1440 52V122H0V54Z"
            fill="var(--jp-contact-bg, #F1F1F3)"
          />
          <ellipse cx="145" cy="40" rx="22" ry="11" fill="var(--jp-contact-bg, #F1F1F3)" />
          <circle cx="520" cy="42" r="9" fill="var(--jp-contact-bg, #F1F1F3)" />
          <ellipse cx="892" cy="70" rx="18" ry="8" fill="var(--jp-contact-bg, #F1F1F3)" />
          <circle cx="1292" cy="42" r="10" fill="var(--jp-contact-bg, #F1F1F3)" />
        </svg>
      </div>

    </section>
  );
}