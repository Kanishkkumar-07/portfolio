"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapMotionProvider({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Top reading progress bar
      const progressBar = el.querySelector<HTMLElement>("[data-scroll-progress]");
      if (progressBar) {
        gsap.set(progressBar, { scaleX: 0, transformOrigin: "left center" });
        gsap.to(progressBar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.2,
          },
        });
      }

      // 2. Crisp hero entrance choreography
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .fromTo(
          "[data-hero-item]",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72, stagger: 0.08, clearProps: "transform" }
        )
        .fromTo(
          "[data-hero-card]",
          { y: 26, opacity: 0, scale: 0.985 },
          { y: 0, opacity: 1, scale: 1, duration: 0.85, clearProps: "transform" },
          "-=0.45"
        )
        .fromTo(
          "[data-hero-rule]",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.7, ease: "power2.out" },
          "-=0.5"
        );

      // Gentle ambient float on hero accent dot
      gsap.to("[data-hero-float]", {
        y: -5,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // 3. Scroll-triggered section reveals
      const revealSections = gsap.utils.toArray<HTMLElement>("[data-reveal-section]");
      revealSections.forEach((section) => {
        const heading = section.querySelectorAll("[data-reveal-heading]");
        const rules = section.querySelectorAll("[data-reveal-rule]");
        const items = section.querySelectorAll("[data-reveal-item]");

        if (heading.length) {
          gsap.fromTo(
            heading,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                once: true,
              },
            }
          );
        }

        if (rules.length) {
          gsap.fromTo(
            rules,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.75,
              ease: "power2.out",
              scrollTrigger: {
                trigger: section,
                start: "top 85%",
                once: true,
              },
            }
          );
        }

        if (items.length) {
          gsap.fromTo(
            items,
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                once: true,
              },
            }
          );
        }
      });

      // 4. Scrubbed vertical timeline spine in Experience section
      const spine = el.querySelector<HTMLElement>("[data-timeline-spine]");
      const timelineWrap = el.querySelector<HTMLElement>("[data-timeline-wrap]");
      if (spine && timelineWrap) {
        gsap.set(spine, { scaleY: 0, transformOrigin: "top center" });
        gsap.to(spine, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineWrap,
            start: "top 78%",
            end: "bottom 62%",
            scrub: 0.5,
          },
        });
      }

      // 5. Subtle parallax depth on hero visual panel
      const heroVisual = el.querySelector<HTMLElement>("[data-hero-card]");
      if (heroVisual) {
        gsap.to(heroVisual, {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-hero-section]",
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, containerRef);

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-x-clip">
      {/* Subtle fixed reading progress indicator */}
      <div
        aria-hidden="true"
        data-scroll-progress
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
        style={{ transform: "scaleX(0)" }}
      />
      {children}
    </div>
  );
}
