"use client";

import React from "react";

export default function PortfolioGrid() {
  return (
    <section id="portfolio" className="max-w-container-max mx-auto px-gutter py-section-gap select-none">
      {/* Section Header */}
      <header className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-[1px] w-12 bg-primary-container"></span>
          <span className="font-mono text-xs text-primary tracking-widest uppercase">Project Documentation</span>
        </div>
        <h2 className="font-mono text-3xl md:text-4xl font-bold text-primary mb-6 terminal-glow">
          SYSTEM_PORTFOLIO.V2
        </h2>
        <p className="font-sans text-base text-on-surface-variant max-w-2xl leading-relaxed">
          A deep dive into high-performance architectural solutions, distributed systems, and modern frontend ecosystems. Each project represents a unique engineering challenge solved with precision.
        </p>
      </header>

      <div className="space-y-section-gap">
        {/* Project 1: Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
          <div className="lg:col-span-8 group relative overflow-hidden glass-card rounded-xl min-h-[400px]">
            <img
              className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-[1.02] transition-all duration-700 absolute inset-0"
              alt="High-performance computing room"
              src="https://lh3.googleusercontent.com/aida/AP1WRLvCKjglWrb1v9mEQSG1d6xsll5D4fl8ULxSZQf41cz6O4Z3fSIIIRri4Bx7cCxttDZIh3hbk5aXRxjC0lvz59CTzbI93HKfKB0RQZW375j9mLa6sULutjnvpDvvlufqaNbgUog9IUsYSTHHVGYFyZJc0-Z5EQzeC1mUzNqlICPKPoqb1k4Zuo9scSKwQi7oZD-jc1i5Ochstr4W9hGJE7itGRJW1il4GmIKyBd0MRAuGBPpWP8BGAHB0Yfp"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <h3 className="font-mono text-2xl font-bold text-primary mb-2">NEURAL_NET_MONITOR</h3>
              <p className="font-mono text-xs text-primary-fixed-dim uppercase tracking-wider">
                REAL-TIME TRAFFIC ANALYSIS CLUSTER
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-gutter justify-between">
            <div className="glass-card p-6 flex-1 rounded-xl border-l-2 border-primary-container flex flex-col justify-center">
              <h4 className="font-mono text-xs text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">terminal</span>
                TECH_USED
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Rust", "gRPC", "InfluxDB", "React", "ThreeJS"].map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1 bg-surface-container-high text-on-surface-variant border border-white/5 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl flex flex-col gap-4">
              <a
                href="#"
                className="w-full py-3 bg-white/5 hover:bg-white/10 text-primary border border-white/10 flex items-center justify-center gap-2 rounded transition-all font-mono text-sm"
              >
                <span className="material-symbols-outlined text-base">code</span>
                Source Code
              </a>
              <a
                href="#"
                className="w-full py-3 bg-primary-container text-on-primary-container flex items-center justify-center gap-2 rounded hover:brightness-110 active:scale-[0.98] transition-all font-mono font-bold text-sm"
              >
                <span className="material-symbols-outlined text-base">open_in_new</span>
                Live Demo
              </a>
            </div>
          </div>

          <div className="lg:col-span-12 glass-card p-8 rounded-xl grid md:grid-cols-2 gap-8 border-t border-white/10">
            <div>
              <h4 className="font-mono text-xs text-primary-container mb-3 flex items-center gap-2 uppercase tracking-widest">
                <span className="material-symbols-outlined text-base">error</span>
                The Challenge
              </h4>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                The existing monitoring infrastructure suffered from severe latency during peak traffic spikes, often delaying critical alerts by up to 120 seconds. We needed a low-level solution capable of processing 1M+ packets per second while providing 3D visualizations of data flow patterns.
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs text-primary-container mb-3 flex items-center gap-2 uppercase tracking-widest">
                <span className="material-symbols-outlined text-base">check_circle</span>
                The Solution
              </h4>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                Leveraging Rust's memory safety and zero-cost abstractions, we built a custom gRPC streaming engine. The frontend utilized ThreeJS for hardware-accelerated rendering of the network topology, reducing alert latency to sub-50ms across the entire global infrastructure.
              </p>
            </div>
          </div>
        </div>

        {/* Project 2: Reverse Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
          <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-gutter justify-between">
            <div className="glass-card p-8 rounded-xl flex-1 flex flex-col justify-center">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-mono text-2xl font-bold text-primary">CORE_LEDGER</h3>
                <span className="font-mono text-xs text-primary-container px-2.5 py-1 border border-primary-container/30 rounded neon-glow bg-primary-container/5">
                  STABLE
                </span>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-mono text-xs text-secondary-fixed mb-3 flex items-center gap-2 uppercase">
                    <span className="material-symbols-outlined text-sm">bolt</span> TECH_USED
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {["Solidity", "Hardhat", "Next.js"].map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-3 py-1 bg-surface-container-high text-on-surface-variant border border-white/5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  A decentralized autonomous finance protocol optimized for high-frequency settlement and multi-chain liquidity provisioning.
                </p>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="flex-1 py-2.5 text-center border border-white/10 hover:border-primary-container/50 hover:bg-white/5 rounded transition-all font-mono text-sm text-primary"
                  >
                    GitHub
                  </a>
                  <a
                    href="#"
                    className="flex-1 py-2.5 text-center bg-primary-container text-on-primary-container rounded hover:brightness-110 active:scale-[0.98] transition-all font-mono font-bold text-sm"
                  >
                    Mainnet
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl border-r-2 border-primary-container flex flex-col justify-center">
              <h4 className="font-mono text-xs text-primary-container mb-3 uppercase tracking-wider">
                Architectural Solution
              </h4>
              <p className="font-sans text-sm text-on-surface-variant italic border-l-4 border-white/5 pl-4 leading-relaxed">
                &ldquo;Implemented an EIP-2535 Diamond proxy pattern to overcome contract size limits while maintaining a modular upgrade path for the governance modules.&rdquo;
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 group relative overflow-hidden glass-card rounded-xl min-h-[400px]">
            <img
              className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000 absolute inset-0"
              alt="Blockchain security model"
              src="https://lh3.googleusercontent.com/aida/AP1WRLtNZ7iYvm9oFmQvtjPvATVZwRTFxWMj2ROjPwFJU7a8ku2486PH1XcvNtHH6kTzZQigA6g_SzCOINbDfwCL-5RCC22qs_yVMFRLPdxXfEFj2jDOX6EIXo7mweM3wiWdwhDaElA6KHI7VdFpFEmmbP1Fo2tLCZxsaAdRZWV9rO1HqowPbL2pae3EOpmMc0a7iSG862vpM46q1o1_U7YIOT0T6e89udAg7JLPsp2OHp4mdb5prfoU4VsaleU"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-surface/80 via-transparent to-transparent pointer-events-none"></div>
          </div>
        </div>

        {/* Project 3: Wide Layout */}
        <div className="glass-card rounded-xl overflow-hidden border border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[350px]">
              <img
                className="w-full h-full object-cover opacity-60 absolute inset-0"
                alt="Quantum cryptography visual"
                src="https://lh3.googleusercontent.com/aida/AP1WRLtd21fEN4rIPO2_ArbON3nAXVA9NVGhW-Z-WEeZJ6HdptZJYc7pBGH5G2OpChKtmZpTelRFoXxXnt_jzu9a0sCWybwJqjmNREb3yzajjSUes1jH0qVLQrVFgyDBmDEmJOC36XmbuQZ2mIk-Xzb7OGUU5fes7gwBqlW_EVGKiL6iLcjv1uY3nR3ugk1Q2ey-3UUUq2xPmBrM90Ck6DuftbamdvCGvs_iPpmnYFq-CyIDYjCiGctuAdG0aojx"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-surface/20">
                <div className="p-5 bg-surface/85 backdrop-blur-md border border-primary-container/20 rounded-xl neon-glow animate-pulse">
                  <span className="material-symbols-outlined text-4xl text-primary-container">security</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-center">
              <div className="font-mono text-xs text-primary-container mb-3 tracking-widest uppercase">
                Encryption Standard v4.2
              </div>
              <h3 className="font-mono text-3xl font-bold text-primary mb-6">QUANTUM_SHIELD</h3>
              <p className="font-sans text-sm text-on-surface-variant mb-8 leading-relaxed">
                Developed a post-quantum cryptographic wrapper for enterprise identity providers. This project addressed the vulnerability of current RSA/ECC algorithms to Shor's algorithm, implementing lattice-based cryptography for long-term data persistence.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="font-mono text-xs text-secondary mb-2 uppercase tracking-wide">PERFORMANCE</h4>
                  <p className="font-mono text-sm text-primary">0.4ms Verification</p>
                </div>
                <div>
                  <h4 className="font-mono text-xs text-secondary mb-2 uppercase tracking-wide">ENTROPY</h4>
                  <p className="font-mono text-sm text-primary">256-bit Lattice</p>
                </div>
              </div>
              <div className="flex gap-4">
                <button className="px-6 py-3 bg-surface-container-highest hover:bg-surface-container-high text-primary border border-white/5 rounded transition-all font-mono text-xs cursor-pointer">
                  View Whitepaper
                </button>
                <button className="px-6 py-3 bg-primary-container text-on-primary-container hover:brightness-110 font-bold rounded transition-all font-mono text-xs cursor-pointer">
                  Implementation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
