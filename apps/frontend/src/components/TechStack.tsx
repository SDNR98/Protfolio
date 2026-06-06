"use client";

import React, { useEffect, useRef, useState } from "react";

export default function TechStack() {
  const [typedTitle, setTypedTitle] = useState("");
  const titleText = "Technical Ecosystem";
  const [animationTriggered, setAnimationTriggered] = useState(false);

  // Typewriter effect on title
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedTitle((prev) => prev + titleText.charAt(index));
      index++;
      if (index >= titleText.length) {
        clearInterval(interval);
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Animate skill bars on mount/scroll
  useEffect(() => {
    setAnimationTriggered(true);
  }, []);

  return (
    <section id="techstack" className="max-w-container-max mx-auto px-gutter py-section-gap relative select-none">
      <div className="scanline absolute top-0 left-0 w-full h-full -z-10 pointer-events-none"></div>

      {/* Header */}
      <header className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-container/10 border border-primary-container/20 mb-6">
          <span className="w-2 h-2 rounded-full bg-primary-container pulse-dot"></span>
          <span className="font-mono text-xs text-primary-container tracking-wider">SYSTEM STATUS: OPTIMIZED</span>
        </div>
        <h2 className="font-mono text-3xl md:text-4xl font-bold mb-6 terminal-glow typing-cursor h-[56px] flex items-center text-primary">
          {typedTitle.startsWith("Technical") ? (
            <>
              Technical <span className="text-primary-container ml-3">{typedTitle.substring(10)}</span>
            </>
          ) : (
            typedTitle
          )}
        </h2>
        <p className="font-sans text-base text-on-surface-variant max-w-2xl leading-relaxed">
          A highly decoupled, scalable technology matrix built on modern principles. 
          Focusing on performance, reliability, and developer experience.
        </p>
      </header>

      {/* Skill Matrix Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-section-gap">
        {/* Frontend Card */}
        <div className="md:col-span-8 glass-card p-8 rounded-xl flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <h3 className="font-mono text-xl font-bold flex items-center gap-3 text-primary">
              <span className="material-symbols-outlined text-primary-container">web</span>
              Frontend
            </h3>
            <span className="font-mono text-xs text-on-surface-variant">LAYERS: UI / UX / STATE</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6">
            {/* Skill Item */}
            {[
              { name: "React / Next.js", val: 98 },
              { name: "TypeScript", val: 95 },
              { name: "Tailwind CSS", val: 100 },
              { name: "Three.js / WebGL", val: 82 },
            ].map((skill) => (
              <div key={skill.name} className="space-y-2.5 skill-row group/row">
                <div className="flex justify-between font-mono text-xs text-on-surface">
                  <span>{skill.name}</span>
                  <span className="text-primary-container">{skill.val}%</span>
                </div>
                <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div
                    className="progress-fill h-full bg-primary-container shadow-[0_0_8px_#00f5ff] rounded-full"
                    style={{
                      width: animationTriggered ? `${skill.val}%` : "0%",
                      transition: "width 1.8s cubic-bezier(0.19, 1, 0.22, 1)",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {["Redux Toolkit", "Framer Motion", "GSAP", "WebAssembly"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-surface-container-high rounded font-mono text-xs text-on-surface-variant border border-white/5"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Tools Card */}
        <div className="md:col-span-4 glass-card p-8 rounded-xl flex flex-col gap-6">
          <h3 className="font-mono text-xl font-bold flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-primary-container">construction</span>
            Tools
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "terminal", name: "Git/Zsh" },
              { icon: "auto_fix_high", name: "CI/CD" },
              { icon: "monitoring", name: "Grafana" },
              { icon: "security", name: "Auth0" },
            ].map((tool) => (
              <div
                key={tool.name}
                className="p-4 bg-surface-container-lowest border border-white/5 rounded-lg text-center hover:border-primary-container/30 hover:bg-surface-container-low transition-all"
              >
                <span className="material-symbols-outlined text-3xl mb-2 text-secondary block">
                  {tool.icon}
                </span>
                <p className="font-mono text-xs font-medium text-on-surface">{tool.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Cloud Card */}
        <div className="md:col-span-4 glass-card p-8 rounded-xl flex flex-col gap-6 float-animation">
          <h3 className="font-mono text-xl font-bold flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-primary-container">cloud</span>
            Cloud
          </h3>
          <div className="space-y-6">
            {[
              { icon: "dns", title: "AWS Ecosystem", desc: "Lambda, S3, EC2, RDS" },
              { icon: "layers", title: "Kubernetes", desc: "Orchestration & Scaling" },
              { icon: "settings_ethernet", title: "Terraform", desc: "Infrastructure as Code" },
            ].map((cloud) => (
              <div key={cloud.title} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface-container-high rounded-lg flex items-center justify-center border border-white/10 shrink-0">
                  <span className="material-symbols-outlined text-secondary">{cloud.icon}</span>
                </div>
                <div>
                  <p className="font-mono text-xs font-medium text-on-surface">{cloud.title}</p>
                  <p className="font-mono text-[11px] text-on-surface-variant/80 mt-0.5">{cloud.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Backend Card */}
        <div className="md:col-span-8 glass-card p-8 rounded-xl flex flex-col gap-6 float-animation-delay">
          <h3 className="font-mono text-xl font-bold flex items-center gap-3 text-primary">
            <span className="material-symbols-outlined text-primary-container">storage</span>
            Backend
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-4">
              {[
                { tag: "GO", title: "Golang / Microservices", dots: 4 },
                { tag: "PY", title: "Python / FastAPI", dots: 3 },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 p-4 bg-surface-container-low border border-white/5 rounded-xl hover:bg-surface-container-high transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container font-mono text-xs font-bold shrink-0 border border-primary-container/20">
                    {item.tag}
                  </div>
                  <div>
                    <p className="font-mono text-xs font-medium text-on-surface">{item.title}</p>
                    <div className="flex gap-1.5 mt-2">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-2.5 h-2.5 rounded-full ${
                            idx < item.dots ? "bg-primary-container shadow-[0_0_4px_#00f5ff]" : "bg-primary-container/20"
                          }`}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {[
                { tag: "RS", title: "Rust / Axum", dots: 3 },
                { tag: "SQL", title: "PostgreSQL / Redis", dots: 5 },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 p-4 bg-surface-container-low border border-white/5 rounded-xl hover:bg-surface-container-high transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container font-mono text-xs font-bold shrink-0 border border-primary-container/20">
                    {item.tag}
                  </div>
                  <div>
                    <p className="font-mono text-xs font-medium text-on-surface">{item.title}</p>
                    <div className="flex gap-1.5 mt-2">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <div
                          key={idx}
                          className={`w-2.5 h-2.5 rounded-full ${
                            idx < item.dots ? "bg-primary-container shadow-[0_0_4px_#00f5ff]" : "bg-primary-container/20"
                          }`}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* System Architecture Diagram Section */}
      <div className="mb-section-gap">
        <header className="mb-12">
          <h3 className="font-mono text-2xl font-bold flex items-center gap-4 text-primary">
            <span className="material-symbols-outlined text-primary-container text-3xl">hub</span>
            System Architecture
          </h3>
          <p className="font-sans text-sm text-on-surface-variant mt-2">
            Typical microservices orchestration mapping user traffic to distributed data stores.
          </p>
        </header>

        <div className="glass-card p-12 rounded-xl border-white/5 overflow-x-auto relative">
          <div className="arch-scan-bar"></div>
          <div className="min-w-[800px] flex flex-col gap-16 relative">
            {/* Top Row: Entry Points */}
            <div className="flex justify-center gap-24 relative">
              <div className="w-48 p-4 bg-surface-container-high border border-primary-container/40 rounded-lg text-center z-20 shadow-md">
                <span className="font-mono text-[10px] text-primary-container tracking-widest block">USER_INTERFACE</span>
                <div className="font-mono text-xs font-bold mt-2 text-on-surface">Next.js App</div>
              </div>
              <div className="w-48 p-4 bg-surface-container-high border border-primary-container/40 rounded-lg text-center z-20 shadow-md">
                <span className="font-mono text-[10px] text-primary-container tracking-widest block">EXTERNAL_API</span>
                <div className="font-mono text-xs font-bold mt-2 text-on-surface">Public Gateway</div>
              </div>
            </div>

            {/* Middle Row Connectors */}
            <div className="absolute top-[60px] left-1/2 -translate-x-1/2 w-[288px] h-[60px] border-x border-b border-primary-container/20 pointer-events-none"></div>

            {/* Middle Row: Load Balancer */}
            <div className="flex justify-center items-center relative">
              <div className="w-64 p-6 bg-surface-container-low border border-white/10 rounded-xl text-center relative z-20 shadow-lg">
                <span className="font-mono text-[10px] text-secondary tracking-widest block">LOAD_BALANCER</span>
                <div className="font-mono text-xs font-bold mt-2 text-on-surface">Nginx / Kong API Gateway</div>
                <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[1px] h-16 bg-gradient-to-b from-primary-container/50 to-transparent"></div>
              </div>
            </div>

            {/* Bottom Row: Microservices */}
            <div className="grid grid-cols-4 gap-6 relative">
              {[
                { name: "AUTH_SVC", tech: "Node.js" },
                { name: "ORDER_SVC", tech: "Go / gRPC" },
                { name: "ASSET_SVC", tech: "Python" },
                { name: "LOG_SVC", tech: "Rust / Axum" },
              ].map((svc) => (
                <div
                  key={svc.name}
                  className="p-4 bg-surface-container border border-white/5 rounded-lg text-center group hover:border-primary-container/40 hover:bg-surface-container-high transition-all duration-300 shadow-sm"
                >
                  <div className="font-mono text-xs text-on-surface font-bold group-hover:text-primary-container transition-colors">
                    {svc.name}
                  </div>
                  <div className="font-mono text-[10px] text-on-surface-variant/60 mt-1">{svc.tech}</div>
                </div>
              ))}
            </div>

            {/* Data Layer */}
            <div className="mt-8 flex justify-between px-12 border-t border-white/5 pt-12">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container">database</span>
                <span className="font-mono text-xs text-on-surface">PostgreSQL (Primary DB)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container">bolt</span>
                <span className="font-mono text-xs text-on-surface">Redis (Cache Layer)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary-container">cloud_done</span>
                <span className="font-mono text-xs text-on-surface">S3 (Asset Storage)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA Block */}
      <div className="text-center">
        <div className="glass-card py-16 px-8 rounded-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary-container/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <h3 className="font-mono text-2xl font-bold mb-4 relative z-10 text-primary">Interested in my architecture?</h3>
          <p className="font-sans text-sm text-on-surface-variant mb-10 max-w-xl mx-auto relative z-10 leading-relaxed">
            Let's discuss how I can help build your next-generation system with scalable and performant microservices.
          </p>
          <div className="flex justify-center gap-4 relative z-10">
            <button
              onClick={() => {
                const el = document.getElementById("contact");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3.5 bg-primary-container text-on-primary-container font-mono font-bold rounded-lg hover:shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all cursor-pointer"
            >
              Contact Me
            </button>
            <a
              href="#"
              className="px-8 py-3.5 bg-transparent border border-white/20 text-on-surface hover:bg-white/5 rounded-lg transition-all font-mono text-sm inline-block"
            >
              View GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
