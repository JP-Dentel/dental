
"use client";

import { useState, useRef, useEffect, useId } from "react";

const CARE_STEPS = [
  {
    step: "01",
    title: "Warm Welcome & Comfort Check",
    description:
      "Every visit starts at your child's and family's pace, easing anxiety with friendly conversation before any checkup begins.",
    image: "/assets/about/care-welcome.webp",
    color: "#74903B",
  },
  {
    step: "02",
    title: "Gentle Diagnosis & Clear Plan",
    description:
      "We examine thoroughly and explain findings clearly to parents and patients with transparent options and zero surprises.",
    image: "/assets/about/care-diagnosis.webp",
    color: "#0E8E97",
  },
  {
    step: "03",
    title: "Painless, Precision Treatment",
    description:
      "Comfort-led techniques and gentle pacing ensure cleanings, fillings, and specialty procedures feel calm and predictable.",
    image: "/assets/about/care-treatment.webp",
    color: "#9D7BB4",
  },
  {
    step: "04",
    title: "Preventive Habits for Life",
    description:
      "Practical home-care tips and timely follow-up visits empower children and adults to maintain confident, healthy smiles.",
    image: "/assets/about/care-prevention.webp",
    color: "#74903B",
  },
];

const TOOTH_PATH =
  "M250 95 C155 35 45 80 55 190 C60 260 100 295 115 365 C135 465 175 510 205 425 L235 340 Q250 300 265 340 L295 425 C325 510 365 465 385 365 C400 295 440 260 445 190 C455 80 345 35 250 95Z";

export default function DentalCareApproach() {
  const [activeStep, setActiveStep] = useState(0);

  const [phase, setPhase] = useState<
    "idle" | "exit" | "enter"
  >("idle");

  const [direction, setDirection] = useState(1);

  const pointerStart = useRef<{
    x: number;
    y: number;
    id: number;
  } | null>(null);

  const wheelDelta = useRef(0);
  const lastWheelTime = useRef(0);
  const wheelHandled = useRef(false);

  const animating = useRef(false);
  const timer = useRef<number | null>(null);
  const activeStepRef = useRef(0);

  const uniqueId = useId();

  const clipId = `${uniqueId}-tooth`;
  const glowId = `${uniqueId}-glow`;
  const shineId = `${uniqueId}-shine`;

  const current = CARE_STEPS[activeStep];

  // Preload all four photographs
  useEffect(() => {
    CARE_STEPS.forEach((step) => {
      const img = new window.Image();
      img.src = step.image;
    });

    return () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
        timer.current = null;
      }

      animating.current = false;
    };
  }, []);

  // =====================================
  // INFINITE LOOP ROTATION
  // =====================================

  const changeStep = (dir: number) => {
    if (animating.current) return;

    const totalSteps = CARE_STEPS.length;

    const nextStep =
      (activeStepRef.current + dir + totalSteps) %
      totalSteps;

    // Reduced motion accessibility
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      activeStepRef.current = nextStep;
      setActiveStep(nextStep);
      return;
    }

    animating.current = true;

    setDirection(dir);
    setPhase("exit");

    // First half of tooth rotation
    timer.current = window.setTimeout(() => {
      activeStepRef.current = nextStep;

      setActiveStep(nextStep);
      setPhase("enter");

      // Second half of tooth rotation
      timer.current = window.setTimeout(() => {
        setPhase("idle");

        animating.current = false;
        timer.current = null;
      }, 350);
    }, 300);
  };

  return (
    <section
      id="care-approach"
      className="jp-care-approach"
      aria-labelledby="jp-approach-title"
    >
      <div className="jp-care-container">

        {/* SECTION HEADING */}

        <header className="jp-care-header">
          <span className="jp-care-eyebrow">
            OUR DENTAL CARE APPROACH
          </span>

          <h2 id="jp-approach-title">
            Four Calm Steps to a Confident Smile
          </h2>

          <p>
            A predictable, patient-paced journey designed
            so children and adults always know what to
            expect.
          </p>
        </header>

        {/* SWIPE INTERACTION */}

        <div
          className="jp-care-stage"
          tabIndex={0}
          role="region"
          aria-label="Dental care steps. Swipe or use left and right arrow keys."
          style={{
            touchAction: "pan-y",
            userSelect: "none",
            WebkitUserSelect: "none",
            overscrollBehaviorX: "contain",
          }}
          onDragStart={(event) => {
            event.preventDefault();
          }}
          onPointerDown={(event) => {
            if (!event.isPrimary) return;

            if (
              event.pointerType === "mouse" &&
              event.button !== 0
            ) {
              return;
            }

            if (animating.current) return;

            pointerStart.current = {
              x: event.clientX,
              y: event.clientY,
              id: event.pointerId,
            };

            event.currentTarget.setPointerCapture(
              event.pointerId
            );
          }}
          onPointerUp={(event) => {
            const start = pointerStart.current;

            if (!start || start.id !== event.pointerId) {
              return;
            }

            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;

            pointerStart.current = null;

            if (
              event.currentTarget.hasPointerCapture(
                event.pointerId
              )
            ) {
              event.currentTarget.releasePointerCapture(
                event.pointerId
              );
            }

            if (
              Math.abs(dx) >= 30 &&
              Math.abs(dx) > Math.abs(dy)
            ) {
              changeStep(dx < 0 ? 1 : -1);
            }
          }}
          onPointerCancel={() => {
            pointerStart.current = null;
          }}
          onLostPointerCapture={() => {
            pointerStart.current = null;
          }}
          onWheel={(event) => {
            if (event.ctrlKey) return;

            const horizontalDelta =
              event.shiftKey && event.deltaX === 0
                ? event.deltaY
                : event.deltaX;

            if (
              !event.shiftKey &&
              Math.abs(horizontalDelta) <=
                Math.abs(event.deltaY)
            ) {
              return;
            }

            const now = Date.now();

            if (now - lastWheelTime.current > 220) {
              wheelDelta.current = 0;
              wheelHandled.current = false;
            }

            lastWheelTime.current = now;

            if (
              animating.current ||
              wheelHandled.current
            ) {
              return;
            }

            let multiplier = 1;

            if (event.deltaMode === 1) {
              multiplier = 16;
            } else if (event.deltaMode === 2) {
              multiplier =
                event.currentTarget.clientWidth;
            }

            wheelDelta.current +=
              horizontalDelta * multiplier;

            if (Math.abs(wheelDelta.current) >= 35) {
              changeStep(
                wheelDelta.current > 0 ? 1 : -1
              );

              wheelDelta.current = 0;
              wheelHandled.current = true;
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              changeStep(1);
            } else if (event.key === "ArrowLeft") {
              event.preventDefault();
              changeStep(-1);
            }
          }}
        >

          {/* ROTATING TOOTH PHOTOGRAPH */}

          <div className="jp-care-visual">
            <div
              className={[
                "jp-care-tooth",
                `jp-care-tooth--${phase}`,
                direction === 1
                  ? "jp-care-forward"
                  : "jp-care-backward",
              ].join(" ")}
            >
              <svg
                viewBox="0 0 500 520"
                className="jp-care-tooth-svg"
                role="img"
                aria-label={current.title}
              >
                <defs>
                  <clipPath id={clipId}>
                    <path d={TOOTH_PATH} />
                  </clipPath>

                  <radialGradient id={glowId}>
                    <stop
                      offset="0%"
                      stopColor={current.color}
                      stopOpacity="0.2"
                    />

                    <stop
                      offset="100%"
                      stopColor={current.color}
                      stopOpacity="0"
                    />
                  </radialGradient>

                  <linearGradient
                    id={shineId}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor="#FFFFFF"
                      stopOpacity="0.16"
                    />

                    <stop
                      offset="55%"
                      stopColor="#FFFFFF"
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>

                {/* Soft background glow */}

                <circle
                  cx="250"
                  cy="255"
                  r="245"
                  fill={`url(#${glowId})`}
                />

                {/* Decorative outline */}

                <ellipse
                  cx="250"
                  cy="255"
                  rx="228"
                  ry="240"
                  fill="none"
                  stroke={current.color}
                  strokeWidth="1"
                  strokeDasharray="4 10"
                  opacity="0.35"
                />

                {/* Photograph inside tooth */}

                <g clipPath={`url(#${clipId})`}>
                  <rect
                    width="500"
                    height="520"
                    fill="#E4EFEC"
                  />

                  <image
                    href={current.image}
                    x="40"
                    y="45"
                    width="420"
                    height="445"
                    preserveAspectRatio="xMidYMid slice"
                  />

                  <rect
                    width="500"
                    height="520"
                    fill={`url(#${shineId})`}
                  />
                </g>

                {/* Premium tooth border */}

                <path
                  d={TOOTH_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="9"
                  strokeLinejoin="round"
                />

                <path
                  d={TOOTH_PATH}
                  fill="none"
                  stroke={current.color}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  opacity="0.4"
                />
              </svg>
            </div>

            <div
              className="jp-care-tooth-shadow"
              aria-hidden="true"
            />
          </div>

          {/* STEP CONTENT */}

          <div
            className={`jp-care-content jp-care-content--${phase}`}
            aria-live="polite"
            aria-atomic="true"
          >
            <span
              className="jp-care-number"
              style={{ color: current.color }}
            >
              {current.step}
            </span>

            <div
              className="jp-care-accent"
              style={{
                backgroundColor: current.color,
              }}
            />

            <h3>{current.title}</h3>

            <p>{current.description}</p>
          </div>
        </div>

        {/* PROGRESS INDICATORS */}

        <div
          className="jp-care-progress"
          aria-label={`Step ${activeStep + 1} of ${CARE_STEPS.length}`}
        >
          {CARE_STEPS.map((step, index) => (
            <span
              key={step.step}
              className={
                index === activeStep
                  ? "jp-care-progress-line is-active"
                  : "jp-care-progress-line"
              }
              style={
                index === activeStep
                  ? {
                      backgroundColor: current.color,
                    }
                  : undefined
              }
              aria-hidden="true"
            />
          ))}
        </div>

      </div>
    </section>
  );
}
