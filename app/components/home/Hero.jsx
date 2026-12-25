"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [mounted, setMounted] = useState(false);
  const marqueeRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    let position = 0;
    let animationFrame;

    const speed = 0.3;

    const animate = () => {
      position -= speed;

      if (marqueeRef.current) {
        const segment = marqueeRef.current.scrollWidth / 4;

        if (Math.abs(position) >= segment) {
          position += segment;
        }

        marqueeRef.current.style.transform = `translateX(${position}px)`;
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section className="relative h-[88vh] min-h-[350px] w-full overflow-hidden bg-[#fbf8f9]  #fdfbfc">
      {/* Background */}
      <div
        className="pointer-events-none absolute right-0 h-[100%] w-3/4 bg-gradient-to-b from-[#fbf8f9] to-[#fdfbfc]"
        style={{
          transform: `translate3d(0, ${scrollY * 0.1}px, 0)`,
          willChange: "transform",
        }}
      >
        <Image
          src="/images/hero-bg2.JPG"
          alt="Aarambh Infinity Digital Solutions"
          fill
          priority
          quality={100}
          sizes="75vw"
          className="object-contain object-right-top"
        />
      </div>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1536px] items-center px-6 pb-24 pt-20 sm:px-10 lg:px-14 xl:px-[60px]">
        <div
          className={`w-full max-w-[600px] transition-all duration-1000 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {/* Eyebrow */}
          <div className="mb-5">
            <p className="text-[13px] font-semibold uppercase leading-[1.5] tracking-[0.02em] text-[#F15A24] sm:text-[14px]">
              A DIGITAL COMPANY OF
              <br />
              AARAMBH GROW GROUP OF COMPANIES
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span className="h-[6px] w-[6px] rounded-full bg-[#F15A24]" />
              <span className="h-[2px] w-[105px] bg-[#F15A24]" />
              <span className="h-[6px] w-[6px] rounded-full bg-[#F15A24]" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="max-w-[620px] text-[40px] font-bold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[48px] lg:text-[56px] xl:text-[62px]">
            Digital Experiences
            <br />
            Engineered for
            <br />
            <span className="text-[#F15A24]">Business Growth</span>
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-[500px] text-[15px] leading-[1.6] text-[#4B5563] sm:text-[16px]">
            Aarambh Infinity transforms business objectives into scalable digital identities, meaningful user experiences, and sustainable
            revenue channels.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="group inline-flex h-[48px] items-center justify-center gap-5 rounded-[7px] bg-[#F15A24] px-5 text-[14px] font-semibold text-white transition-all duration-300 hover:bg-[#e14d17] hover:shadow-[0_10px_25px_rgba(241,90,36,0.25)]"
            >
              <span>Start a Conversation</span>

              <span className="text-[19px] transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>

            <a
              href="#services"
              className="group inline-flex h-[48px] items-center justify-center gap-5 rounded-[7px] border border-[#F15A24] bg-white/80 px-5 text-[14px] font-semibold text-[#171717] backdrop-blur-sm transition-all duration-300 hover:bg-[#F15A24] hover:text-white"
            >
              <span>Explore Our Services</span>

              <span className="text-[19px] text-[#F15A24] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                →
              </span>
            </a>
          </div>

          {/* Features */}
          <div className="mt-8 flex flex-wrap items-center gap-y-5">
            {/* Feature 1 */}
            <div className="flex items-center pr-5">
              <div className="mr-3 flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border-2 border-[#F15A24] text-[#F15A24]">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="8" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                </svg>
              </div>

              <div>
                <p className="text-[12px] font-semibold leading-5 text-[#171717]">Strategy-Led</p>
                <p className="text-[12px] leading-5 text-[#171717]">Solutions</p>
              </div>
            </div>

            <div className="hidden h-[35px] w-px bg-[#D8D8D8] lg:block" />

            {/* Feature 2 */}
            <div className="flex items-center px-5">
              <div className="mr-3 flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border-2 border-[#F15A24] text-[#F15A24]">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 19V9" />
                  <path d="M10 19V5" />
                  <path d="M16 19v-8" />
                  <path d="M22 19V3" />
                  <path d="M3 21h19" />
                  <path d="M16 5l3-2 2 3" />
                </svg>
              </div>

              <div>
                <p className="text-[12px] font-semibold leading-5 text-[#171717]">Business-Focused</p>
                <p className="text-[12px] leading-5 text-[#171717]">Approach</p>
              </div>
            </div>

            <div className="hidden h-[35px] w-px bg-[#D8D8D8] lg:block" />

            {/* Feature 3 */}
            <div className="flex items-center pl-5">
              <div className="mr-3 flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full border-2 border-[#F15A24] text-[#F15A24]">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 3l8 3v6c0 5-3.4 8-8 10-4.6-2-8-5-8-10V6l8-3z" />
                  <path d="M8 12l2.5 2.5L16 9" />
                </svg>
              </div>

              <div>
                <p className="text-[12px] font-semibold leading-5 text-[#171717]">Built for Long-Term</p>
                <p className="text-[12px] leading-5 text-[#171717]">Growth</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
