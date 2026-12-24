"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/typography";
import { HeroEnquiryForm } from "@/components/forms/hero-enquiry-form";
import styles from "./hero-banner.module.css";

const artwork = [
  {
    src: "/images/hero/sceen-1.webp",
    alt: "Technology-themed newspaper artwork.",
  },
  {
    src: "/images/hero/sceen-2.webp",
    alt: "Technology-themed newspaper artwork.",
  },
  {
    src: "/images/hero/sceen-3.webp",
    alt: "Floating technology interface artwork.",
  },
  {
    src: "/images/hero/screen-4.webp",
    alt: "Technology artwork with a processor chip and device mockups.",
  },
] as const;

export function HeroBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const isAnimationPaused = isPaused || !isInView || prefersReducedMotion;

  useEffect(() => {
    if (typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReducedMotion = () => setPrefersReducedMotion(mediaQuery.matches);

    syncReducedMotion();
    mediaQuery.addEventListener("change", syncReducedMotion);

    return () => mediaQuery.removeEventListener("change", syncReducedMotion);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof window.IntersectionObserver !== "function") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "100px 0px", threshold: 0.05 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="hero-title"
      className={`${styles.hero} ${isAnimationPaused ? styles.heroPaused : ""}`}
      data-home-hero
      ref={sectionRef}
    >
      <div aria-hidden="true" className={styles.ambientGlow} />

      <div
        aria-label="Animated vertical technology artwork"
        aria-hidden="true"
        className={styles.visualWall}
      >
        <div className={styles.wallScene}>
          {[
            styles.columnUpward,
            styles.columnUpwardSlow,
            styles.columnUpward,
          ].map((columnClass, columnIndex) => (
            <div
              className={`${styles.column} ${columnClass}`}
              key={columnIndex}
            >
              {[0, 1].map((sequenceIndex) => (
                <div className={styles.columnSequence} key={sequenceIndex}>
                  {artwork.map((image, imageIndex) => (
                    <div
                      className={`${styles.artworkCard} ${
                        styles[
                          `cardDepth${((columnIndex + imageIndex) % 3) + 1}`
                        ]
                      }`}
                      key={`${sequenceIndex}-${image.src}`}
                    >
                      <Image
                        alt=""
                        className={styles.artworkImage}
                        fill
                        preload={columnIndex === 0 && imageIndex === 0}
                        sizes="(max-width: 900px) 36vw, 42vw"
                        src={image.src}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Container className={styles.layout}>
        <div className={styles.copy}>
          <Heading
            aria-label="Transform Your Business with Expert Web Development & AI-Driven SEO"
            className={styles.title}
            id="hero-title"
            level={1}
            variant="display"
            color="inverse"
          >
            <span className={styles.titleLine}>
              Transform Your Business with
            </span>
            <span className={`${styles.titleLine} ${styles.titleHighlight}`}>
              Expert Web Development
            </span>
            <span className={`${styles.titleLine} ${styles.titleHighlight}`}>
              &amp; AI-Driven SEO
            </span>
          </Heading>
          <p className={styles.supportingCopy}>
            We build high-performance websites, scalable web applications and
            intelligent SEO strategies to help businesses boost their digital
            visibility and grow worldwide.
          </p>
        </div>

        <div className={styles.formColumn}>
          <HeroEnquiryForm />
        </div>

        <button
          aria-label={
            prefersReducedMotion
              ? "Automatic motion disabled"
              : isPaused
                ? "Play Hero animation"
                : "Pause Hero animation"
          }
          className={styles.pauseControl}
          disabled={prefersReducedMotion}
          onClick={() => setIsPaused((paused) => !paused)}
          type="button"
        >
          {prefersReducedMotion ? (
            <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
              <circle
                cx="10"
                cy="10"
                r="7"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M6.5 13.5 13.5 6.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          ) : isPaused ? (
            <svg aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
              <path d="M6.5 4.5 15 10l-8.5 5.5v-11Z" />
            </svg>
          ) : (
            <svg aria-hidden="true" fill="currentColor" viewBox="0 0 20 20">
              <rect height="11" rx="1" width="3" x="5" y="4.5" />
              <rect height="11" rx="1" width="3" x="12" y="4.5" />
            </svg>
          )}
        </button>
      </Container>
    </section>
  );
}
