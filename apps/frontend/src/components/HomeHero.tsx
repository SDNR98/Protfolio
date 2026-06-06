"use client";

import React from "react";
import NeuralCanvas from "./NeuralCanvas";
import { useTypingEffect } from "../hooks/useTypingEffect";

interface HomeHeroProps {
  onViewProjectsClick?: () => void;
  onTechSpecsClick?: () => void;
}

export default function HomeHero({ onViewProjectsClick, onTechSpecsClick }: HomeHeroProps) {
  const typedWord = useTypingEffect("Architect", 150, 2000);

  const handleScrollTo = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[921px] flex items-center max-w-container-max mx-auto px-gutter overflow-hidden select-none"
    >
      {/* Dynamic 3D WebGL Neural Background Network */}
      <NeuralCanvas />

      {/* Floating System Online Indicator */}
      <div className="fixed bottom-gutter right-gutter z-40 flex items-center gap-3 bg-surface-container/90 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md status-glitch cursor-default group">
        <span className="w-2 h-2 rounded-full bg-primary-container status-pulse shadow-[0_0_8px_#00f5ff]"></span>
        <span className="font-mono text-xs text-primary tracking-widest glitch-label">
          SYSTEM: ONLINE
        </span>
      </div>

      <div className="max-w-3xl z-10">
        {/* Core Tagline */}
        <div className="inline-flex items-center gap-3 mb-6 px-4 py-1.5 border border-primary/20 rounded-lg bg-primary/5 shadow-[0_0_10px_rgba(0,245,255,0.05)]">
          <span className="w-2 h-2 rounded-full bg-primary-container pulse-dot shadow-[0_0_6px_#00f5ff]"></span>
          <span className="font-mono text-xs text-primary tracking-widest uppercase">
            BUILDING DIGITAL FORTRESSES
          </span>
        </div>

        {/* Hero Headline */}
        <h1 className="font-sans text-5xl md:text-6xl font-bold text-on-surface mb-6 tracking-tight leading-tight">
          Full-Stack Systems{" "}
          <span className="text-primary-container neon-text typing-text">
            {typedWord}
          </span>
        </h1>

        {/* Hero Paragraph */}
        <p className="font-sans text-lg md:text-xl text-on-surface-variant mb-10 max-w-2xl leading-relaxed">
          Specializing in high-concurrency distributed systems and resilient microservices.
          I bridge the gap between abstract architecture and production-ready implementation, 
          engineering clean pipelines and scalable web experiences.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={onViewProjectsClick || (() => handleScrollTo("portfolio"))}
            className="px-8 py-4 bg-primary-container text-on-primary-container font-mono font-bold rounded shadow-lg hover:translate-y-[-2px] hover:shadow-[0_4px_20px_rgba(0,245,255,0.3)] active:translate-y-0 transition-all duration-300 cursor-pointer"
          >
            View Projects
          </button>
          <button
            onClick={onTechSpecsClick || (() => handleScrollTo("techstack"))}
            className="px-8 py-4 border border-outline text-on-surface font-mono font-bold rounded hover:bg-white/5 hover:border-primary-container/65 transition-all cursor-pointer"
          >
            Technical Specs
          </button>
        </div>
      </div>
    </section>
  );
}
