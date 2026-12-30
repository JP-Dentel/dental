"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

/* FAQ Content */

const FAQ_ITEMS = [
  {
    topic: "First Visit",
    color: "#B5EAE2",
    question:
      "At what age should my child have their first pediatric dental visit?",
    answer:
      "A child's first dental visit should be when the first tooth appears, and no later than the first birthday. Early dental visits help monitor tooth development, assess cavity risk and guide parents on healthy oral care habits.",
  },
  {
    topic: "Brave Smiles",
    color: "#E5DDF5",
    question:
      "How do you help anxious or nervous children feel calm during treatment?",
    answer:
      "We use familiarisation visits, child-friendly behaviour guidance and a calm, individualised approach. Additional support, including sedation, may be discussed after medical assessment when appropriate.",
  },
  {
    topic: "Baby Teeth",
    color: "#F8DCE4",
    question:
      "Are baby teeth really important if they will eventually fall out?",
    answer:
      "Yes! Healthy baby teeth support chewing, speech and appearance, and hold space for permanent teeth. Timely dental care can help restore damaged teeth and support healthy dental development.",
  },
  {
    topic: "Cavity Heroes",
    color: "#DCEBFA",
    question:
      "How can we protect our child's permanent molars from cavities?",
    answer:
      "Pit & Fissure Sealants are thin protective coatings applied to the grooves of back teeth to help prevent decay. Regular dental check-ups and twice-daily brushing with fluoride toothpaste are also important.",
  },
  {
    topic: "Smile Growth",
    color: "#F7C9CC",
    question:
      "Do you offer tongue-tie assessment and early bite guidance for kids?",
    answer:
      "Yes! JP Dental Care provides function-based tongue-tie assessment, pulp therapy for baby teeth, space maintainers and oral habit guidance. Treatment recommendations are based on each child's individual needs.",
  },
];

const POSITIONS = [
  { x: 70, y: 105 },
  { x: 225, y: 55 },
  { x: 380, y: 105 },
  { x: 535, y: 55 },
  { x: 690, y: 105 },
];

const ROAD_PATH =
  "M70 105C140 105 155 55 225 55S310 105 380 105S465 55 535 55S620 105 690 105";

const BLUR_STEPS = [
  "7px",
  "5px",
  "3.5px",
  "2.5px",
  "0px",
];

const LAST_STEP = FAQ_ITEMS.length - 1;
const MOBILE_BREAKPOINT = 767;
const SWIPE_THRESHOLD = 32;

/* Smiling Tooth Illustration */

function Tooth() {
  return (
    <g>
      <path
        d="M32 14C12 2 4 17 10 35L17 51Q24 63 26 45Q32 30 38 45Q40 63 47 51L54 35C60 17 52 2 32 14Z"
        fill="#FFFFFF"
        stroke="#77929B"
        strokeWidth="1.4"
      />

      <circle cx="23" cy="27" r="2.5" fill="#202B49" />
      <circle cx="41" cy="27" r="2.5" fill="#202B49" />

      <ellipse
        cx="17"
        cy="34"
        rx="4"
        ry="2.3"
        fill="#F3B8C5"
      />

      <ellipse
        cx="47"
        cy="34"
        rx="4"
        ry="2.3"
        fill="#F3B8C5"
      />

      <path
        d="M25 35Q32 43 39 35"
        fill="none"
        stroke="#202B49"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  );
}

/* Five Dental Illustrations */

function DentalIllustration({
  index,
}: {
  index: number;
}) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      {index === 0 && (
        <>
          <Tooth />

          <circle
            cx="49"
            cy="47"
            r="11"
            fill="#0E8E97"
          />

          <path
            d="M43 47l4 4 8-9"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}

      {index === 1 && (
        <>
          <Tooth />

          <path
            d="M32 55C8 39 19 28 32 39C45 28 56 39 32 55Z"
            fill="#9D7BB4"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </>
      )}

      {index === 2 && (
        <>
          <g transform="translate(0 15) scale(.65)">
            <Tooth />
          </g>

          <g transform="translate(29 2) scale(.55)">
            <Tooth />
          </g>

          <path
            d="M49 43q0 8 8 8q-8 0-8 8q0-8-8-8q8 0 8-8"
            fill="#C37C9D"
          />
        </>
      )}

      {index === 3 && (
        <>
          <path
            d="M32 3L57 14V33Q54 50 32 61Q10 50 7 33V14Z"
            fill="#77A8CF"
          />

          <g transform="translate(13 10) scale(.6)">
            <Tooth />
          </g>
        </>
      )}

      {index === 4 && (
        <>
          <g transform="translate(1 25) scale(.48)">
            <Tooth />
          </g>

          <g transform="translate(23 12) scale(.69)">
            <Tooth />
          </g>

          <path
            d="M10 23Q18 7 31 8M23 2L32 8L25 16"
            fill="none"
            stroke="#D65B6B"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M54 2q0 6 6 6q-6 0-6 6q0-6-6-6q6 0 6-6"
            fill="#D65B6B"
          />
        </>
      )}
    </svg>
  );
}

/* Main FAQ Component */

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  const progressRef = useRef(0);
  const manualLockRef = useRef(false);
  const activeIndexRef = useRef(0);

  const currentItem = FAQ_ITEMS[activeIndex];

  /* Manual FAQ Selection */

  function selectStep(index: number) {
    const next = Math.max(
      0,
      Math.min(LAST_STEP, index)
    );

    activeIndexRef.current = next;
    setActiveIndex(next);

    // Mobile icon selection must not scroll the page.
    if (window.innerWidth <= MOBILE_BREAKPOINT) {
      return;
    }

    // Preserve desktop navigation.
    const track = trackRef.current;
    if (!track) return;

    const header = document.querySelector("header");

    const navOffset = header
      ? header.getBoundingClientRect().height
      : 84;

    const scrollable =
      track.offsetHeight -
      (window.innerHeight - navOffset);

    if (scrollable <= 0) return;

    const targetRatio = next / LAST_STEP;

    const trackTop =
      track.getBoundingClientRect().top +
      window.scrollY -
      navOffset;

    manualLockRef.current = true;

    window.scrollTo({
      top: trackTop + scrollable * targetRatio,
      behavior: "smooth",
    });

    window.setTimeout(() => {
      manualLockRef.current = false;
    }, 450);
  }

  /* Desktop Scroll-Controlled Step Progression */

  useEffect(() => {
    let ticking = false;
    let frame = 0;

    const updateFromScroll = () => {
      ticking = false;

      const track = trackRef.current;
      if (!track) return;

      const header = document.querySelector("header");

      const navOffset = header
        ? header.getBoundingClientRect().height
        : 84;

      track.style.setProperty(
        "--faq-nav-offset",
        `${Math.ceil(navOffset)}px`
      );

      // Never calculate mobile FAQ steps using scroll position.
      if (window.innerWidth <= MOBILE_BREAKPOINT) {
        return;
      }

      if (manualLockRef.current) return;

      const rect = track.getBoundingClientRect();

      const scrollable =
        track.offsetHeight -
        (window.innerHeight - navOffset);

      if (scrollable <= 0) return;

      const passed = navOffset - rect.top;

      const ratio = Math.max(
        0,
        Math.min(1, passed / scrollable)
      );

      const step = Math.round(ratio * LAST_STEP);

      activeIndexRef.current = step;

      setActiveIndex((prev) =>
        prev === step ? prev : step
      );
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        frame = requestAnimationFrame(updateFromScroll);
      }
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll, {
      passive: true,
    });

    updateFromScroll();

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* No Cavity Club Blur Effect */

  useEffect(() => {
    const updateReveal = () => {
      const isMobile =
        window.innerWidth <= MOBILE_BREAKPOINT;

      document.documentElement.style.setProperty(
        "--ncc-mobile-blur",
        isMobile
          ? BLUR_STEPS[activeIndex] ?? "0px"
          : "0px"
      );
    };

    updateReveal();

    window.addEventListener("resize", updateReveal, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "resize",
        updateReveal
      );

      document.documentElement.style.setProperty(
        "--ncc-mobile-blur",
        "0px"
      );
    };
  }, [activeIndex]);

  /* =========================================
     MOBILE FAQ DIRECTION-BASED SCROLL LOCK

     Step 1:
       Swipe down -> All top sections
       Swipe up   -> Step 2

     Steps 2, 3, 4:
       Page remains completely frozen.

     Step 5:
       Swipe up   -> All bottom sections
       Swipe down -> Step 4
  ========================================= */

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const root = document.documentElement;
    const body = document.body;

    type ScrollMode = "above" | "faq" | "below";

    let mode: ScrollMode = "above";

    let lockedScrollY = 0;
    let previousY = window.scrollY;

    let touchStartY: number | null = null;
    let touchStartX: number | null = null;

    let gestureHandled = false;
    let gestureBlocked = false;
    let touchInProgress = false;

    let exitDirection: -1 | 0 | 1 = 0;
    let exitDistance = 0;

    let savedStyles: {
      htmlOverflow: string;
      bodyOverflow: string;
      scrollBehavior: string;
      overscrollBehavior: string;
      overflowAnchor: string;
    } | null = null;

    const isMobile = () =>
      window.innerWidth <= MOBILE_BREAKPOINT;

    const getNavOffset = () => {
      const header = document.querySelector("header");

      return header
        ? header.getBoundingClientRect().height
        : 68;
    };

    /* Calculate exact FAQ freeze position */

    const getLockPosition = () => {
      const position =
        track.getBoundingClientRect().top +
        window.scrollY -
        getNavOffset();

      return Math.max(0, position);
    };

    /* Change FAQ step without page movement */

    const changeStep = (index: number) => {
      const next = Math.max(
        0,
        Math.min(LAST_STEP, index)
      );

      activeIndexRef.current = next;
      setActiveIndex(next);
    };

    /* Instant scroll without smooth animation */

    const scrollInstantly = (position: number) => {
      const previousBehavior =
        root.style.scrollBehavior;

      root.style.scrollBehavior = "auto";

      window.scrollTo(
        0,
        Math.max(0, position)
      );

      root.style.scrollBehavior = previousBehavior;
    };

    /* Freeze page only when FAQ is active */

    const lockFAQ = (index: number) => {
      if (!isMobile() || mode === "faq") return;

      lockedScrollY = getLockPosition();

      savedStyles = {
        htmlOverflow: root.style.overflow,
        bodyOverflow: body.style.overflow,
        scrollBehavior: root.style.scrollBehavior,
        overscrollBehavior:
          root.style.overscrollBehavior,
        overflowAnchor: root.style.overflowAnchor,
      };

      mode = "faq";

      exitDirection = 0;
      exitDistance = 0;

      changeStep(index);

      root.style.scrollBehavior = "auto";
      root.style.overscrollBehavior = "none";
      root.style.overflowAnchor = "none";

      // Stop the page at the FAQ heading.
      window.scrollTo(0, lockedScrollY);

      // Prevent native scrolling and momentum.
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";

      lockedScrollY = window.scrollY;
      previousY = lockedScrollY;

      // Entry gesture must not skip Step 1 or Step 5.
      if (touchInProgress) {
        gestureHandled = true;
        gestureBlocked = true;
      }
    };

    /* Restore normal website scrolling */

    const restoreScrolling = () => {
      if (!savedStyles) return;

      root.style.overflow =
        savedStyles.htmlOverflow;

      body.style.overflow =
        savedStyles.bodyOverflow;

      root.style.scrollBehavior =
        savedStyles.scrollBehavior;

      root.style.overscrollBehavior =
        savedStyles.overscrollBehavior;

      root.style.overflowAnchor =
        savedStyles.overflowAnchor;

      savedStyles = null;
    };

    /* Exit FAQ towards top or bottom */

    const exitFAQ = (
      direction: -1 | 1,
      distance: number
    ) => {
      if (mode !== "faq") return;

      const startY = lockedScrollY;

      // Set exit mode before restoring scroll.
      // This prevents immediate relocking.
      mode = direction === 1 ? "below" : "above";

      exitDirection = 0;
      exitDistance = 0;

      restoreScrolling();

      const movement = Math.max(
        48,
        Math.min(
          distance,
          window.innerHeight * 0.75
        )
      );

      const targetY = Math.max(
        0,
        startY + direction * movement
      );

      scrollInstantly(targetY);

      previousY = window.scrollY;
    };

    /* Detect entry from top and bottom */

    const onScroll = () => {
      if (!isMobile()) return;

      if (mode === "faq") {
        // Never allow scrolling during FAQ steps.
        if (
          Math.abs(
            window.scrollY - lockedScrollY
          ) > 1
        ) {
          window.scrollTo(0, lockedScrollY);
        }

        return;
      }

      const currentY = window.scrollY;
      const oldY = previousY;
      const targetY = getLockPosition();

      previousY = currentY;

      // Enter FAQ from the top at Step 1.
      if (
        mode === "above" &&
        currentY > oldY &&
        oldY <= targetY + 2 &&
        currentY >= targetY
      ) {
        lockFAQ(0);
        return;
      }

      // Enter FAQ from the bottom at Step 5.
      if (
        mode === "below" &&
        currentY < oldY &&
        oldY >= targetY - 2 &&
        currentY <= targetY
      ) {
        lockFAQ(LAST_STEP);
        return;
      }

      // Synchronize the mode after external navigation.
      if (currentY < targetY - 2) {
        mode = "above";

        if (activeIndexRef.current !== 0) {
          changeStep(0);
        }
      } else if (currentY > targetY + 2) {
        mode = "below";

        if (activeIndexRef.current !== LAST_STEP) {
          changeStep(LAST_STEP);
        }
      }
    };

    /* Start touch gesture */

    const onTouchStart = (event: TouchEvent) => {
      if (!isMobile()) return;

      if (event.touches.length !== 1) {
        touchStartY = null;
        touchStartX = null;
        gestureHandled = true;
        return;
      }

      touchInProgress = true;

      touchStartY = event.touches[0].clientY;
      touchStartX = event.touches[0].clientX;

      gestureHandled = false;
      gestureBlocked = false;

      exitDirection = 0;
      exitDistance = 0;

      // Handle a swipe beginning exactly at FAQ entry.
      if (mode !== "faq") {
        const targetY = getLockPosition();

        if (
          Math.abs(window.scrollY - targetY) <= 1
        ) {
          const entryStep =
            mode === "below" ? LAST_STEP : 0;

          lockFAQ(entryStep);

          gestureHandled = false;
          gestureBlocked = false;
        }
      }
    };

    /* Handle mobile swipe */

    const onTouchMove = (event: TouchEvent) => {
      if (!isMobile()) return;

      // Outside FAQ, all sections scroll normally.
      if (mode !== "faq") return;

      // Block native page scrolling while FAQ is active.
      if (event.cancelable) {
        event.preventDefault();
      }

      gestureBlocked = true;

      if (
        touchStartY === null ||
        touchStartX === null ||
        event.touches.length !== 1
      ) {
        return;
      }

      const deltaY =
        touchStartY - event.touches[0].clientY;

      const deltaX =
        touchStartX - event.touches[0].clientX;

      // Track the actual exit gesture distance.
      if (exitDirection !== 0) {
        exitDistance = Math.max(
          exitDistance,
          Math.abs(deltaY)
        );

        return;
      }

      // Exactly one FAQ step per swipe.
      if (gestureHandled) return;

      // Ignore small movements.
      if (
        Math.abs(deltaY) < SWIPE_THRESHOLD
      ) {
        return;
      }

      // Ignore horizontal gestures.
      if (
        Math.abs(deltaX) > Math.abs(deltaY)
      ) {
        return;
      }

      gestureHandled = true;

      const current = activeIndexRef.current;

      /* Swipe Up: Move towards bottom */

      if (deltaY > 0) {
        if (current < LAST_STEP) {
          // Step 1 -> 2 -> 3 -> 4 -> 5
          changeStep(current + 1);

          // Do not release page scrolling.
          return;
        }

        // Already at Step 5.
        // Allow access to all bottom sections.
        exitDirection = 1;
        exitDistance = Math.abs(deltaY);

        return;
      }

      /* Swipe Down: Move towards top */

      if (deltaY < 0) {
        if (current > 0) {
          // Step 5 -> 4 -> 3 -> 2 -> 1
          changeStep(current - 1);

          // Do not release page scrolling.
          return;
        }

        // Already at Step 1.
        // Allow access to all top sections.
        exitDirection = -1;
        exitDistance = Math.abs(deltaY);
      }
    };

    /* Complete touch gesture */

    const onTouchEnd = (event: TouchEvent) => {
      if (event.touches.length > 0) return;

      if (
        gestureBlocked &&
        event.cancelable
      ) {
        event.preventDefault();
      }

      touchInProgress = false;

      touchStartY = null;
      touchStartX = null;

      gestureHandled = false;
      gestureBlocked = false;

      // Release only when swiping outside Step 1 or Step 5.
      if (
        mode === "faq" &&
        exitDirection !== 0
      ) {
        const direction = exitDirection;
        const distance = exitDistance;

        exitFAQ(direction, distance);
      }

      exitDirection = 0;
      exitDistance = 0;
    };

    /* Cancel touch safely */

    const onTouchCancel = () => {
      touchInProgress = false;

      touchStartY = null;
      touchStartX = null;

      gestureHandled = false;
      gestureBlocked = false;

      exitDirection = 0;
      exitDistance = 0;

      // Do not unlock FAQ on touch cancellation.
    };

    /* Mouse wheel support for mobile browser preview */

    let wheelHandled = false;

    let wheelTimer:
      | ReturnType<typeof setTimeout>
      | undefined;

    const onWheel = (event: WheelEvent) => {
      if (!isMobile() || mode !== "faq") {
        return;
      }

      if (event.cancelable) {
        event.preventDefault();
      }

      if (wheelTimer) {
        clearTimeout(wheelTimer);
      }

      wheelTimer = setTimeout(() => {
        wheelHandled = false;
      }, 180);

      if (
        wheelHandled ||
        Math.abs(event.deltaY) < 4
      ) {
        return;
      }

      wheelHandled = true;

      const current = activeIndexRef.current;

      if (event.deltaY > 0) {
        if (current < LAST_STEP) {
          changeStep(current + 1);
        } else {
          exitFAQ(
            1,
            Math.abs(event.deltaY)
          );
        }
      } else {
        if (current > 0) {
          changeStep(current - 1);
        } else {
          exitFAQ(
            -1,
            Math.abs(event.deltaY)
          );
        }
      }
    };

    /* Initialize navigation based on page position */

    const initializeMode = () => {
      const currentY = window.scrollY;
      const targetY = getLockPosition();

      previousY = currentY;

      if (currentY < targetY - 2) {
        mode = "above";
        changeStep(0);
      } else if (currentY > targetY + 2) {
        mode = "below";
        changeStep(LAST_STEP);
      } else {
        mode = "above";
        lockFAQ(activeIndexRef.current);
      }
    };

    /* Responsive resize handling */

    let wasMobile = isMobile();

    const onResize = () => {
      const mobile = isMobile();

      if (!mobile) {
        restoreScrolling();

        mode = "above";

        onTouchCancel();

        previousY = window.scrollY;
        wasMobile = false;

        return;
      }

      if (!wasMobile) {
        wasMobile = true;
        initializeMode();
        return;
      }

      if (mode === "faq") {
        lockedScrollY = getLockPosition();

        window.scrollTo(0, lockedScrollY);

        lockedScrollY = window.scrollY;
      }

      previousY = window.scrollY;
    };

    /* Register event listeners */

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener(
      "touchstart",
      onTouchStart,
      {
        passive: true,
        capture: true,
      }
    );

    window.addEventListener(
      "touchmove",
      onTouchMove,
      {
        passive: false,
        capture: true,
      }
    );

    window.addEventListener(
      "touchend",
      onTouchEnd,
      {
        passive: false,
        capture: true,
      }
    );

    window.addEventListener(
      "touchcancel",
      onTouchCancel,
      {
        passive: true,
        capture: true,
      }
    );

    window.addEventListener(
      "wheel",
      onWheel,
      {
        passive: false,
        capture: true,
      }
    );

    window.addEventListener(
      "resize",
      onResize
    );

    if (isMobile()) {
      initializeMode();
    }

    /* Cleanup */

    return () => {
      restoreScrolling();

      if (wheelTimer) {
        clearTimeout(wheelTimer);
      }

      window.removeEventListener(
        "scroll",
        onScroll
      );

      window.removeEventListener(
        "touchstart",
        onTouchStart,
        true
      );

      window.removeEventListener(
        "touchmove",
        onTouchMove,
        true
      );

      window.removeEventListener(
        "touchend",
        onTouchEnd,
        true
      );

      window.removeEventListener(
        "touchcancel",
        onTouchCancel,
        true
      );

      window.removeEventListener(
        "wheel",
        onWheel,
        true
      );

      window.removeEventListener(
        "resize",
        onResize
      );
    };
  }, []);

  /* Moving Selection Ring Animation */

  useEffect(() => {
    const path = pathRef.current;
    const ring = ringRef.current;

    if (!path || !ring) return;

    const start = progressRef.current;

    const target = activeIndex / LAST_STEP;

    const totalLength = path.getTotalLength();

    const startTime = performance.now();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = reducedMotion ? 0 : 300;

    let animationFrame = 0;

    function animate(now: number) {
      const progress =
        duration === 0
          ? 1
          : Math.min(
              (now - startTime) / duration,
              1
            );

      const eased =
        1 - Math.pow(1 - progress, 3);

      const position =
        start + (target - start) * eased;

      progressRef.current = position;

      const point = path!.getPointAtLength(
        totalLength * position
      );

      ring!.setAttribute(
        "cx",
        String(point.x)
      );

      ring!.setAttribute(
        "cy",
        String(point.y)
      );

      if (progress < 1) {
        animationFrame =
          requestAnimationFrame(animate);
      }
    }

    animationFrame =
      requestAnimationFrame(animate);

    return () =>
      cancelAnimationFrame(animationFrame);
  }, [activeIndex]);

  return (
    <div
      ref={trackRef}
      className="jp-faq-track"
      style={
        {
          "--faq-step": activeIndex,
        } as React.CSSProperties
      }
    >
      <section
        id="faq"
        className="jp-kids-faq"
        aria-labelledby="faq-title"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            selectStep(activeIndex - 1);
          } else if (
            event.key === "ArrowRight"
          ) {
            event.preventDefault();
            selectStep(activeIndex + 1);
          }
        }}
      >
        <div className="jp-faq-container">

          {/* Main Heading */}

          <Reveal className="jp-faq-heading">
            <h2
              id="faq-title"
              className="jp-sec-title"
            >
              <span
                aria-hidden="true"
                className="jp-faq-heading-emoji"
              >
                🦷
              </span>{" "}

              Kids &amp; Pediatric Dental FAQs
            </h2>

            <p className="jp-sec-subtitle">
              Everything parents need to know about gentle,
              fear-free pediatric dental care, cavity
              prevention, and healthy growing smiles for
              your little ones.
            </p>
          </Reveal>

          {/* Curved Adventure Path */}

          <Reveal delayMs={100}>
            <div className="jp-faq-journey">
              <svg
                className="jp-faq-road"
                viewBox="0 0 760 195"
                aria-hidden="true"
              >
                <path
                  ref={pathRef}
                  d={ROAD_PATH}
                  fill="none"
                  stroke="#CFE9DF"
                  strokeWidth="22"
                  strokeLinecap="round"
                />

                <path
                  d={ROAD_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                />

                <circle
                  ref={ringRef}
                  cx="70"
                  cy="105"
                  r="44"
                  fill="none"
                  stroke="#0E8E97"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  className="jp-faq-selection-ring"
                />
              </svg>

              {/* Clickable Illustrations */}

              {FAQ_ITEMS.map((item, index) => (
                <button
                  key={item.topic}
                  type="button"
                  className={`jp-faq-station ${
                    activeIndex === index
                      ? "jp-faq-station-active"
                      : ""
                  }`}
                  style={{
                    left: `${
                      (POSITIONS[index].x / 760) *
                      100
                    }%`,
                    top: `${
                      (POSITIONS[index].y / 195) *
                      100
                    }%`,
                  }}
                  aria-label={item.topic}
                  aria-pressed={
                    activeIndex === index
                  }
                  aria-controls="jp-faq-answer-panel"
                  onClick={() => selectStep(index)}
                >
                  <span
                    className="jp-faq-station-image"
                    style={{
                      backgroundColor: item.color,
                    }}
                  >
                    <DentalIllustration
                      index={index}
                    />
                  </span>

                  <span className="jp-faq-station-label">
                    {item.topic}
                  </span>
                </button>
              ))}
            </div>
          </Reveal>

          {/* Dynamic Question and Answer */}

          <div
            id="jp-faq-answer-panel"
            className="jp-faq-answer-area"
            aria-live="polite"
            aria-atomic="true"
          >
            <div
              key={`mascot-${activeIndex}`}
              className="jp-faq-mascot"
              style={{
                backgroundColor: currentItem.color,
              }}
            >
              <DentalIllustration
                index={activeIndex}
              />
            </div>

            <div
              key={`answer-${activeIndex}`}
              className="jp-faq-answer-content"
            >
              <p className="jp-faq-stop-label">
                STOP {activeIndex + 1} —{" "}
                {currentItem.topic.toUpperCase()}
              </p>

              <h3 className="jp-sec-title jp-faq-question">
                {currentItem.question}
              </h3>

              <p className="jp-faq-answer">
                {currentItem.answer}
              </p>
            </div>
          </div>

          {/* Footer Without Navigation Arrows */}

          <div className="jp-faq-navigation">
            <span>Little Smile Adventure</span>
          </div>
        </div>

        <style>{`

          /* Scroll Track */

          .jp-faq-track {
            position: relative;
            width: 100%;
            min-height: 240vh;
            flex: none;
            background: var(--jp-faq-bg, #EFEAF3);
          }

          /* Sticky FAQ Section */

          .jp-faq-track > #faq {
            position: sticky;
            top: var(--faq-nav-offset, 84px);
            min-height: calc(
              100vh - var(--faq-nav-offset, 84px)
            );
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          @media (max-width: 767px) {
            .jp-faq-track {
              min-height: auto;
              height: auto;
              padding-bottom: 0;
            }

            .jp-faq-track > #faq {
              position: sticky;
              top: var(--faq-nav-offset, 68px);
              min-height: auto;
              height: auto;
              display: flex;
              flex-direction: column;
              justify-content: flex-start;
            }
          }

          @media (max-height: 540px) {
            .jp-faq-track {
              min-height: auto;
            }

            .jp-faq-track > #faq {
              position: relative;
              top: auto;
              min-height: auto;
            }
          }

          #faq.jp-kids-faq {
            width: 100%;
            background: var(--jp-faq-bg, #EFEAF3);
            color: #202B49;
            font-family: inherit;
            padding: 36px 5% 24px;
            scroll-margin-top: 100px;
            border: none;
            box-shadow: none;
            box-sizing: border-box;
          }

          #faq.jp-kids-faq *,
          #faq.jp-kids-faq *::before,
          #faq.jp-kids-faq *::after {
            box-sizing: border-box;
          }

          #faq .jp-faq-container {
            max-width: 1200px;
            width: 100%;
            margin: 0 auto;
          }

          #faq button {
            font-family: inherit;
          }

          /* Heading */

          #faq .jp-faq-heading {
            text-align: center;
            margin-bottom: 16px;
          }

          #faq .jp-faq-heading h2 {
            margin: 0 0 12px;
            text-align: center;
          }

          #faq .jp-faq-heading-emoji {
            display: inline-block;
            margin-inline-end: 0.15em;
            vertical-align: middle;
          }

          #faq .jp-faq-heading p {
            max-width: 850px;
            margin: 0 auto;
            line-height: 1.7;
            text-align: center;
          }

          /* Curved Dental Road */

          #faq .jp-faq-journey {
            position: relative;
            width: 100%;
            max-width: 1100px;
            aspect-ratio: 760 / 195;
            margin: 20px auto 12px;
            background: transparent;
            border: none;
            box-shadow: none;
          }

          #faq .jp-faq-road {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            overflow: visible;
            background: transparent;
          }

          #faq .jp-faq-selection-ring {
            pointer-events: none;
          }

          /* Dental Illustration Buttons */

          #faq .jp-faq-station {
            position: absolute;
            width: 10%;
            aspect-ratio: 1;
            transform: translate(-50%, -50%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0;
            margin: 0;
            background: transparent;
            border: none;
            outline: none;
            cursor: pointer;
            z-index: 2;
          }

          #faq .jp-faq-station:focus-visible {
            outline: 2px solid #0E8E97;
            outline-offset: 5px;
            border-radius: 50%;
          }

          #faq .jp-faq-station-image {
            display: flex;
            width: 100%;
            height: 100%;
            align-items: center;
            justify-content: center;
            border: 3px solid #FFFFFF;
            padding: 5px;
            border-radius: 50%;
            transition: transform 0.3s ease;
          }

          #faq .jp-faq-station-image svg {
            width: 100%;
            height: 100%;
            display: block;
          }

          #faq .jp-faq-station:hover
          .jp-faq-station-image {
            transform: scale(1.06);
          }

          #faq .jp-faq-station-active
          .jp-faq-station-image {
            transform: scale(1.04);
          }

          /* Illustration Labels */

          #faq .jp-faq-station-label {
            position: absolute;
            top: 122%;
            left: 50%;
            transform: translateX(-50%);
            white-space: nowrap;
            font-size: 15px;
            font-weight: 600;
            color: #202B49;
            transition: color 0.3s ease;
          }

          #faq .jp-faq-station-active
          .jp-faq-station-label {
            color: #0E8E97;
          }

          /* Question and Answer */

          #faq .jp-faq-answer-area {
            display: grid;
            grid-template-columns: 150px minmax(0, 1fr);
            align-items: center;
            gap: 30px;
            min-height: 195px;
            padding: 22px 15px 15px;
            background: transparent;
            border-top: 1px solid #CFE9DF;
          }

          /* Bottom Illustration */

          #faq .jp-faq-mascot {
            width: 140px;
            height: 140px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            padding: 20px;
            animation:
              jpFaqMascotFloat 3.5s ease-in-out infinite;
          }

          #faq .jp-faq-mascot svg {
            width: 100%;
            height: 100%;
            display: block;
          }

          /* Answer Content */

          #faq .jp-faq-answer-content {
            animation: jpFaqAnswerReveal 0.4s ease both;
          }

          #faq .jp-faq-stop-label {
            color: #0E8E97;
            font-size: 12px;
            font-weight: 700;
            line-height: 1.5;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            margin: 0 0 10px;
          }

          #faq .jp-faq-question {
            font-size: clamp(18px, 1.8vw, 24px);
            line-height: 1.5;
            margin: 0 0 12px;
            text-align: left;
          }

          #faq .jp-faq-answer {
            color: #526477;
            font-size: 15px;
            font-weight: 400;
            line-height: 1.8;
            margin: 0;
          }

          /* Footer Without Arrows */

          #faq .jp-faq-navigation {
            display: flex;
            align-items: center;
            justify-content: center;
            padding-top: 10px;
          }

          #faq .jp-faq-navigation span {
            color: #526477;
            font-size: 13px;
            font-weight: 500;
          }

          /* Animations */

          @keyframes jpFaqMascotFloat {
            0%, 100% {
              transform: translateY(0);
            }

            50% {
              transform: translateY(-6px);
            }
          }

          @keyframes jpFaqAnswerReveal {
            from {
              opacity: 0;
              transform: translateY(12px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* Desktop Layout */

          @media (min-width: 1024px) {
            #faq.jp-kids-faq {
              padding: 40px 5% 26px;
              display: flex;
              align-items: center;
            }

            #faq .jp-faq-container {
              width: 100%;
            }
          }

          /* Laptop Layout */

          @media (min-width: 1024px)
          and (max-height: 800px) {

            #faq.jp-kids-faq {
              padding-top: 16px;
              padding-bottom: 16px;
            }

            #faq .jp-faq-journey {
              max-width: 900px;
              margin-top: 12px;
            }

            #faq .jp-faq-answer-area {
              min-height: 175px;
              padding-top: 16px;
            }

            #faq .jp-faq-mascot {
              width: 115px;
              height: 115px;
            }
          }

          /* Tablet Layout */

          @media (max-width: 768px) {

            #faq.jp-kids-faq {
              height: auto;
              min-height: 0;
              padding: 25px 4% 15px;
              margin-bottom: 0;
            }

            #faq .jp-faq-heading p {
              font-size: 13px;
            }

            #faq .jp-faq-station-label {
              font-size: 11px;
            }

            #faq .jp-faq-answer-area {
              grid-template-columns: 100px minmax(0, 1fr);
              gap: 18px;
              min-height: 0;
            }

            #faq .jp-faq-mascot {
              width: 95px;
              height: 95px;
              padding: 12px;
            }

            #faq .jp-faq-answer {
              font-size: 14px;
            }

            #faq .jp-faq-navigation {
              padding-top: 8px;
              margin-bottom: 0;
            }
          }

          /* Mobile Layout */

          @media (max-width: 480px) {

            #faq.jp-kids-faq {
              padding: 20px 16px 16px;
              margin-bottom: 0;
            }

            #faq .jp-faq-container {
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              gap: 14px;
              width: 100%;
            }

            #faq .jp-faq-heading {
              text-align: center;
            }

            #faq .jp-faq-heading p {
              text-align: center;
            }

            #faq .jp-faq-journey {
              margin: 12px auto 18px;
            }

            #faq .jp-faq-station-image {
              padding: 1px;
              border-width: 2px;
            }

            #faq .jp-faq-station-label {
              font-size: 9px;
              white-space: normal;
              min-width: 52px;
              text-align: center;
            }

            #faq .jp-faq-answer-area {
              grid-template-columns: 75px minmax(0, 1fr);
              gap: 12px;
              min-height: 0;
              padding-left: 0;
              padding-right: 0;
            }

            #faq .jp-faq-mascot {
              width: 70px;
              height: 70px;
              padding: 8px;
            }

            #faq .jp-faq-question {
              font-size: 16px;
            }

            #faq .jp-faq-answer {
              font-size: 13px;
              text-align: justify;
              text-align-last: left;
            }

            #faq .jp-faq-stop-label {
              font-size: 10px;
            }

            #faq .jp-faq-navigation {
              padding-top: 4px;
              margin-bottom: 0;
            }

            #faq .jp-faq-navigation span {
              font-size: 11px;
            }
          }

          /* Reduced Motion */

          @media (prefers-reduced-motion: reduce) {

            #faq .jp-faq-mascot,
            #faq .jp-faq-answer-content {
              animation: none;
            }

            #faq .jp-faq-station,
            #faq .jp-faq-station-image {
              transition: none;
            }
          }

        `}</style>
      </section>
    </div>
  );
}