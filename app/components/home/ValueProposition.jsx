"use client";

import React from "react";

export default function ValueProposition() {
  const pillars = [
    {
      title: "Strategic Alignment",
      description: "Business intelligence drives every technical and creative decision.",
    },
    {
      title: "Purpose-Driven Design",
      description: "Interfaces built for usability, clarity, and high engagement.",
    },
    {
      title: "Scalable Architecture",
      description: "Technical solutions engineered for current performance and future expansion.",
    },
    {
      title: "Growth-Oriented",
      description: "Digital assets designed to evolve with your market trajectory.",
    },
  ];

  return (
    <section className="w-full py-24 px-4 sm:px-6 lg:px-12 bg-white text-[#1a1a1a]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="max-w-[1240px] mx-auto">
        <div className="max-w-3xl mb-16">
          <h2 className="text-[clamp(28px,3vw,40px)] font-normal tracking-tight text-[#1a1a1a] leading-[1.2] mb-6">
            Building Scalable Digital Foundations for Modern Businesses
          </h2>
          <p className="text-[15px] sm:text-[16px] font-normal text-[#555] leading-relaxed">
            A strong digital presence goes beyond aesthetics. It must articulate your value proposition, establish market trust, and drive measurable conversions. We integrate strategic planning, user-centric design, and robust technology to deliver digital ecosystems aligned with your commercial goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl bg-black/[0.01] border border-black/[0.04] hover:border-[#E8600A]/30 transition-all duration-500 hover:shadow-[0_10px_30px_rgba(232,96,10,0.06)] group"
            >
              <div className="text-[13px] font-medium text-[#E8600A] mb-4">
                0{index + 1}
              </div>
              <h3 className="text-[17px] font-medium text-[#1a1a1a] mb-3 group-hover:text-[#E8600A] transition-colors duration-300">
                {pillar.title}
              </h3>
              <p className="text-[14px] font-normal text-[#666] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}