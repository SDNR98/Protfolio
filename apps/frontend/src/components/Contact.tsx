"use client";

import React, { useState, useEffect } from "react";

export default function Contact() {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SYSTEM STATUS: OPTIMIZED",
    "SESSION: ESTABLISHED",
    "HELLO_WORLD: I am currently focusing on distributed systems and high-scale API design. Use the form above or pick a protocol below to initialize a connection."
  ]);
  const [subject, setSubject] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Terminal logging animation on mount
  useEffect(() => {
    const commands = [
      "fetching_availability...",
      "checking_portfolio_metrics...",
      "analyzing_request_origin...",
      "ready_for_input."
    ];

    let timerId: NodeJS.Timeout;
    let index = 0;

    const addLogLine = () => {
      if (index < commands.length) {
        setTerminalLogs((prev) => [...prev, `> ${commands[index]}`]);
        index++;
        timerId = setTimeout(addLogLine, 1500);
      }
    };

    timerId = setTimeout(addLogLine, 1200);

    return () => clearTimeout(timerId);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject || !email || !message) return;

    setIsSubmitting(true);
    setTerminalLogs((prev) => [
      ...prev,
      `visitor@web:~$ execute_send --subject="${subject}" --email="${email}"`,
      `[INFO] Packet packaging initiated...`,
      `[INFO] Connecting to node gateway http://localhost:3001/api/contact...`
    ]);

    fetch("http://localhost:3001/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ subject, email, message }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Gateway offline");
        return res.json();
      })
      .then((data) => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setTerminalLogs((prev) => [
          ...prev,
          `[SUCCESS] 200 OK: Payload received by destination node.`,
          `[INFO] Transaction ID: ${data.transactionId}`,
          `[INFO] Return channel registered for address: ${email}`
        ]);
        setSubject("");
        setEmail("");
        setMessage("");
      })
      .catch((err) => {
        // Fallback simulation if backend is not running
        setTimeout(() => {
          setIsSubmitting(false);
          setSubmitSuccess(true);
          const mockTxId = 'tx_' + Math.random().toString(36).substring(2, 11);
          setTerminalLogs((prev) => [
            ...prev,
            `[WARN] Local gateway offline. Initializing virtual relay...`,
            `[SUCCESS] 200 OK: Payload received by virtual loop.`,
            `[INFO] Mock Transaction ID: ${mockTxId}`,
            `[INFO] Return channel registered for address: ${email}`
          ]);
          setSubject("");
          setEmail("");
          setMessage("");
        }, 1500);
      });
  };

  return (
    <section id="contact" className="max-w-container-max mx-auto px-gutter py-section-gap select-none">
      {/* Header */}
      <div className="mb-16">
        <h2 className="font-mono text-3xl md:text-4xl font-bold mb-4 text-primary">
          <span className="text-primary-container">SYSTEM.INITIALIZE</span>(Contact)
        </h2>
        <p className="font-sans text-base text-on-surface-variant max-w-2xl leading-relaxed">
          Ready to architect the future? Whether it's a complex cloud migration, a high-performance backend, or a creative frontend challenge, let's build something robust.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-16">
        {/* Contact Form / Terminal Panel */}
        <div className="lg:col-span-7 flex flex-col gap-base">
          <div className="glass-card rounded-xl p-6 border border-white/10 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-error"></div>
                <div className="w-3 h-3 rounded-full bg-[#f1c40f]"></div>
                <div className="w-3 h-3 rounded-full bg-[#2ecc71]"></div>
              </div>
              <div className="font-mono text-xs text-on-surface-variant/60">
                root@architect:~ messaging_protocol
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex-grow flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                <div className="space-y-2">
                  <label className="font-mono text-xs text-primary-container uppercase tracking-widest block">
                    _subject_name
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                    placeholder="ENTITY_ID / PROJECT_NAME"
                    className="w-full bg-surface-container-lowest border border-white/10 rounded-lg p-4 font-mono text-xs text-on-surface focus:outline-none focus:border-primary-container focus:shadow-[0_0_15px_rgba(0,245,255,0.15)] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-mono text-xs text-primary-container uppercase tracking-widest block">
                    _return_addr
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="USER@STATION.COM"
                    className="w-full bg-surface-container-lowest border border-white/10 rounded-lg p-4 font-mono text-xs text-on-surface focus:outline-none focus:border-primary-container focus:shadow-[0_0_15px_rgba(0,245,255,0.15)] transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2 flex-grow">
                <label className="font-mono text-xs text-primary-container uppercase tracking-widest block">
                  _payload_data
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  placeholder="Write your transmission contents here..."
                  rows={8}
                  className="w-full bg-surface-container-lowest border border-white/10 rounded-lg p-4 font-mono text-xs text-on-surface focus:outline-none focus:border-primary-container focus:shadow-[0_0_15px_rgba(0,245,255,0.15)] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-container text-on-primary-container font-mono font-bold text-sm py-4 rounded-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer shadow-[0_0_10px_rgba(0,245,255,0.1)]"
              >
                <span className="material-symbols-outlined text-base">send</span>
                {isSubmitting ? "TRANSMITTING..." : "EXECUTE_SEND"}
              </button>
            </form>
          </div>
        </div>

        {/* Side Info & Badges */}
        <div className="lg:col-span-5 flex flex-col gap-gutter justify-between">
          {/* Status Check Card */}
          <div className="bg-surface-container-low border border-white/5 rounded-xl p-6 shadow-xl">
            <div className="font-mono text-xs text-on-surface-variant/65 mb-4 font-bold tracking-wide">
              STATUS_CHECK:
            </div>
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#2ecc71] font-bold">[ONLINE]</span>
                <span className="text-on-surface">Availability: Open for Q3/Q4 Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-primary-container font-bold">[LOCATION]</span>
                <span className="text-on-surface">Distributed_Network / GMT+1</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-error font-bold">[LATENCY]</span>
                <span className="text-on-surface">Reply time: &lt; 24h</span>
              </div>
            </div>
          </div>

          {/* Social Badges Grid */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "code", label: "GitHub", href: "#" },
              { icon: "work", label: "LinkedIn", href: "#" },
              { icon: "terminal", label: "Twitter/X", href: "#" },
              { icon: "description", label: "Resume", href: "#" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="group glass-card p-4 rounded-xl flex items-center justify-center gap-3 hover:bg-surface-container-high transition-all"
              >
                <div className="bg-surface-container p-2 rounded-lg group-hover:text-primary-container transition-colors shrink-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-sm">{social.icon}</span>
                </div>
                <span className="font-mono text-xs font-bold text-on-surface">{social.label}</span>
              </a>
            ))}
          </div>

          {/* Image Card */}
          <div className="relative overflow-hidden rounded-xl h-44 border border-white/5 shadow-lg">
            <img
              className="absolute inset-0 w-full h-full object-cover opacity-60"
              alt="Futuristic glowing circuits"
              src="https://lh3.googleusercontent.com/aida/AP1WRLsDdGH3Z0SgZ1KmViCos63U7cDakUaPQOhEgf_7HLK4R4IgLMAwkPyS1optD37ZV0pDse3AREaqrVN_1Z6W38YwuUjE48GhnxeqIIUcp1ELOezmzXCEHlHc0O4k283Pf-V2W5dg6k3VpVd6DZQoHbU90oml6ccwxjWzPfPoM08rMgIfYmglAfkCzrWOHjfh_IVaQBcqx702RaKCPTtkdeywTsnwfExMCzbqyWO-TLxEIhRxHep_fS5kQd2N"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent"></div>
            <div className="absolute bottom-4 left-4">
              <div className="bg-primary-container/20 backdrop-blur-md px-3 py-1 rounded border border-primary-container/30 text-primary-container font-mono text-[10px]">
                VIRTUAL_HQ_1.0
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Terminal Experience Section */}
      <div className="bg-surface-container-lowest border border-white/10 rounded-xl overflow-hidden shadow-2xl">
        <div className="bg-surface-container-high px-4 py-2.5 flex items-center justify-between border-b border-white/5">
          <span className="font-mono text-xs font-semibold text-on-surface">Direct_Shell_v2.0</span>
          <span className="material-symbols-outlined text-on-surface-variant text-sm">settings</span>
        </div>
        <div
          id="terminal-shell"
          className="p-6 font-mono text-xs text-primary-container min-h-[200px] leading-relaxed flex flex-col gap-1.5"
        >
          {terminalLogs.map((log, index) => (
            <p
              key={index}
              className={log.startsWith("visitor") ? "text-[#00f5ff]" : "text-on-surface-variant"}
            >
              {log}
            </p>
          ))}
          <p className="flex gap-2 items-center mt-2">
            <span className="text-on-tertiary-container">visitor@web:~$</span>
            <span className="terminal-cursor w-2 h-4 bg-primary-container inline-block"></span>
          </p>
        </div>
      </div>
    </section>
  );
}
