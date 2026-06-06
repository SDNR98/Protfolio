"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import HomeHero from "@/components/HomeHero";
import PortfolioGrid from "@/components/PortfolioGrid";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Premium Floating Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative min-h-screen bg-surface overflow-x-hidden">
        {/* Hero & Background Canvas */}
        <HomeHero />

        {/* Portfolio / Bento Projects */}
        <PortfolioGrid />

        {/* TechStack & Flowchart Diagram */}
        <TechStack />

        {/* Contact messaging console */}
        <Contact />
      </main>

      {/* Structured Footer */}
      <Footer />
    </>
  );
}
