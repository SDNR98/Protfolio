"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="w-full py-10 mt-section-gap bg-surface-container-lowest border-t border-white/5 select-none">
      <div className="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-mono text-lg font-bold text-primary tracking-tighter">
          ENGINEER_CORE_V2
        </div>
        <div className="flex gap-8 flex-wrap justify-center">
          {["Source", "Documentation", "LinkedIn", "GitHub"].map((link) => (
            <a
              key={link}
              href="#"
              className="font-mono text-xs text-on-surface-variant hover:text-primary transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
        <div className="font-mono text-[11px] text-on-surface-variant/60 text-center md:text-right">
          © 2026 SYSTEM_ARCHITECT. ALL RIGHTS RESERVED.{" "}
          <span className="text-primary-container font-bold ml-2">STATUS: OPTIMIZED</span>
        </div>
      </div>
    </footer>
  );
}
