"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function Header() {
  const [activeNav, setActiveNav] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const [hoverNav, setHoverNav] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const [pillStyle, setPillStyle] = useState({
    left: 0,
    width: 0,
    ready: false,
  });
  const navRef = useRef(null);

  const navLinks = ["Home", "Services", "Our Work", "Contact"];

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mounted) return;

    const measure = () => {
      if (!navRef.current) return;
      const links = navRef.current.querySelectorAll("a");
      const targetName = isHovered && hoverNav ? hoverNav : activeNav;
      const idx = navLinks.indexOf(targetName);
      
      if (links[idx]) {
        setPillStyle({
          left: links[idx].offsetLeft,
          width: links[idx].offsetWidth,
          ready: true,
        });
      }
    };

    const timer = setTimeout(measure, 50);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", measure);
    };
  }, [mounted, activeNav, hoverNav, isHovered]);

  const handleNav = (link) => {
    setActiveNav(link);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`w-full sticky top-0 z-[1000] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? "bg-transparent backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.02),0_16px_32px_-4px_rgba(0,0,0,0.06)] border-b border-black/[0.04] py-1"
            : "bg-transparent py-3"
        }`}
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] z-10 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#E8600A] via-[#FF8C42] to-[#E8600A] rounded-r-full"
            style={{
              width: `${scrollProgress}%`,
              transitionProperty: "width",
              transitionDuration: "150ms",
              transitionTimingFunction: "ease-out",
            }}
          />
        </div>

        {/* Responsive padding using clamp and responsive spacing */}
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between h-[60px] sm:h-[64px]">
          <div
            onClick={() => handleNav("Home")}
            className={`flex items-center cursor-pointer shrink-0 group transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.02] ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
            }`}
          >
            <Image
              src="/images/logo.png"
              alt="Aarambh Infinity"
              width={140}
              height={36}
              priority
              loading="eager"
              style={{ width: "clamp(120px, 12vw, 150px)", height: "auto" }}
              className="object-contain transition-all duration-500 drop-shadow-sm group-hover:brightness-95"
            />
          </div>

          <nav
            ref={navRef}
            onMouseLeave={() => setIsHovered(false)}
            className={`hidden lg:flex items-center gap-1.5 bg-black/[0.02] border border-black/[0.04] p-1.5 rounded-full backdrop-blur-md relative transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              mounted ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-3 scale-95"
            }`}
            style={{
              transitionProperty: "opacity, transform, scale",
              transitionDuration: "700ms",
              transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
              transitionDelay: mounted ? "100ms" : "0ms",
            }}
          >
            {pillStyle.ready && (
              <div
                className="absolute top-[5px] h-[calc(100%-10px)] rounded-full bg-gradient-to-r from-[#E8600A] to-[#FF8C42] shadow-[0_6px_16px_rgba(232,96,10,0.3)] pointer-events-none"
                style={{
                  left: pillStyle.left,
                  width: pillStyle.width,
                  transitionProperty: "left, width, opacity, transform",
                  transitionDuration: "400ms",
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  opacity: isHovered || activeNav ? 1 : 0,
                }}
              />
            )}

            {navLinks.map((link) => {
              const isActive = activeNav === link;
              const isPillTarget = isHovered && hoverNav ? hoverNav === link : isActive;
              
              return (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                  onMouseEnter={() => {
                    setHoverNav(link);
                    setIsHovered(true);
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link);
                  }}
                  className={`relative z-10 text-[13px] tracking-wide px-4 py-1.5 rounded-full cursor-pointer whitespace-nowrap transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] select-none transform active:scale-95 hover:scale-[1.02] ${
                    isPillTarget
                      ? "text-white font-medium"
                      : isActive
                      ? "text-[#1a1a1a] font-medium"
                      : "text-[#666] font-normal hover:text-[#1a1a1a]"
                  }`}
                >
                  {link}
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            className={`group relative hidden lg:inline-flex items-center overflow-hidden px-6 py-2.5 bg-gradient-to-r from-[#E8600A] via-[#FF7A28] to-[#D4550A] text-white text-[13px] font-medium tracking-wide rounded-xl cursor-pointer whitespace-nowrap shrink-0 select-none shadow-[0_4px_20px_rgba(232,96,10,0.2)] hover:shadow-[0_8px_25px_rgba(232,96,10,0.35)] active:scale-95 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
            }`}
            style={{
              transitionProperty: "opacity, transform, box-shadow",
              transitionDuration: "700ms",
              transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
              transitionDelay: mounted ? "200ms" : "0ms",
            }}
            onClick={(e) => {
              e.preventDefault();
              handleNav("Contact");
            }}
          >
            <span className="flex items-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
              <span>Let's Talk</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>

            <span className="absolute inset-0 flex items-center justify-center gap-2 bg-[#1a1a1a] text-white translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
              <span>Connect Now</span>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#FF7A28" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>

          <button
            className={`group flex lg:hidden flex-col justify-center items-center w-[38px] h-[38px] rounded-xl border border-black/[0.08] bg-white/80 backdrop-blur-md cursor-pointer shrink-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-black/[0.05] hover:border-black/[0.15] active:scale-90 ${
              mounted ? "opacity-100 scale-100" : "opacity-0 scale-75"
            }`}
            style={{
              transitionProperty: "opacity, transform, background-color, border-color",
              transitionDuration: "500ms",
              transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
              transitionDelay: mounted ? "150ms" : "0ms",
            }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block w-[16px] h-[1.5px] bg-[#1a1a1a] rounded-full origin-center"
              style={{
                transitionProperty: "transform",
                transitionDuration: "500ms",
                transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
                transform: mobileOpen ? "translateY(3.5px) rotate(45deg)" : "translateY(-3.5px)",
              }}
            />
            <span
              className="block w-[16px] h-[1.5px] bg-[#1a1a1a] rounded-full origin-center my-1"
              style={{
                transitionProperty: "opacity, transform",
                transitionDuration: "300ms",
                transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
                opacity: mobileOpen ? 0 : 1,
                transform: mobileOpen ? "scaleX(0)" : "none",
              }}
            />
            <span
              className="block w-[16px] h-[1.5px] bg-[#1a1a1a] rounded-full origin-center"
              style={{
                transitionProperty: "transform",
                transitionDuration: "500ms",
                transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
                transform: mobileOpen ? "translateY(-3.5px) rotate(-45deg)" : "translateY(3.5px)",
              }}
            />
          </button>
        </div>
      </header>

      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 z-[999] bg-black/30 backdrop-blur-sm lg:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{
          transitionProperty: "opacity",
          transitionDuration: "500ms",
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        onClick={() => setMobileOpen(false)}
      />

      {/* Modern Redesigned Mobile Drawer with Natural Flex Flow */}
      <div
        className={`fixed top-0 right-0 z-[1001] w-[min(320px,85vw)] h-[100dvh] bg-white/95 backdrop-blur-2xl shadow-[-16px_0_50px_rgba(0,0,0,0.08)] flex flex-col p-6 lg:hidden border-l border-black/[0.04] overflow-y-auto ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          transitionProperty: "transform",
          transitionDuration: "500ms",
          transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div
          className={`flex items-center justify-between mb-8 pb-4 border-b border-black/[0.05] shrink-0 ${
            mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}
          style={{
            transitionProperty: "opacity, transform",
            transitionDuration: "500ms",
            transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: mobileOpen ? "100ms" : "0ms",
          }}
        >
          <Image
            src="/images/logo.png"
            alt="Aarambh Infinity"
            width={120}
            height={32}
            style={{ width: "120px", height: "auto" }}
            className="object-contain"
          />
          <button
            className="flex flex-col justify-center items-center w-[36px] h-[36px] rounded-xl border border-black/[0.06] bg-black/[0.02] cursor-pointer transition-colors duration-200 hover:bg-black/[0.06] active:scale-90"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <span className="block w-[14px] h-[1.5px] bg-[#1a1a1a] rounded-full translate-y-[1px] rotate-45" />
            <span className="block w-[14px] h-[1.5px] bg-[#1a1a1a] rounded-full -translate-y-[1px] -rotate-45" />
          </button>
        </div>

        {/* Natural Container Flow for Links & Button (Prevents bottom pinning) */}
        <div className="flex flex-col gap-6 flex-1">
          <div className="flex flex-col gap-2">
            {navLinks.map((link, i) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                className={`block text-[15px] font-normal py-3 px-4 rounded-xl cursor-pointer transition-all duration-300 transform active:scale-95 hover:translate-x-1 ${
                  activeNav === link
                    ? "text-[#E8600A] bg-gradient-to-r from-[#E8600A]/[0.08] to-transparent font-medium shadow-sm"
                    : "text-[#666] hover:text-[#1a1a1a] hover:bg-black/[0.02]"
                } ${mobileOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
                style={{
                  transitionProperty: "opacity, transform, background-color, color, box-shadow",
                  transitionDuration: "500ms",
                  transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  transitionDelay: mobileOpen ? `${150 + i * 60}ms` : "0ms",
                }}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(link);
                }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Seamlessly flows right after links instead of sticking to the absolute bottom */}
          <a
            href="#contact"
            className={`flex items-center justify-center gap-2.5 py-3.5 px-5 bg-gradient-to-r from-[#E8600A] via-[#FF7A28] to-[#D4550A] text-white text-[14px] font-medium rounded-xl shadow-[0_4px_20px_rgba(232,96,10,0.25)] hover:shadow-[0_6px_22px_rgba(232,96,10,0.35)] active:scale-95 shrink-0 ${
              mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{
              transitionProperty: "opacity, transform, box-shadow",
              transitionDuration: "500ms",
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              transitionDelay: mobileOpen ? `${150 + 4 * 60}ms` : "0ms",
            }}
            onClick={(e) => {
              e.preventDefault();
              handleNav("Contact");
            }}
          >
            <span>Let's Talk</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
}