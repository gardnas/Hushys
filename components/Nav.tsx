"use client";

import { useEffect, useState } from "react";
import OrderButton from "./OrderButton";

const MONO_LABEL: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
};

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 inset-x-0 z-40 transition-colors duration-300"
      style={{
        background: scrolled ? "rgba(42, 37, 32, 0.95)" : "transparent",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-24 h-16 flex items-center justify-between">
        <a
          href="#top"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 18,
            color: "var(--bone)",
            letterSpacing: "-0.01em",
            textDecoration: "none",
          }}
        >
          Hushy&apos;s <span style={{ fontStyle: "italic" }}>Sandwiches</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {[
            { l: "Menu", h: "#food" },
            { l: "Catering", h: "https://hushyssandwiches.com/catering" },
            { l: "Visit", h: "#info" },
          ].map((i) => (
            <a
              key={i.l}
              href={i.h}
              style={{ ...MONO_LABEL, fontSize: 12, color: "var(--bone)" }}
              className="hover:opacity-80 transition-opacity"
            >
              {i.l}
            </a>
          ))}
          <OrderButton size="sm" />
        </nav>
      </div>
    </header>
  );
}
