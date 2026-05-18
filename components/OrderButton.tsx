"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const MONO_LABEL: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
};

export default function OrderButton({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const pad = size === "sm" ? "10px 18px" : "18px 32px";
  const fs = size === "sm" ? 12 : 13;

  return (
    <div ref={ref} className={`relative ${className}`}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          ...MONO_LABEL,
          fontSize: fs,
          padding: pad,
          background: "var(--hushy-red)",
          color: "var(--bone)",
          borderRadius: 0,
          border: 0,
          cursor: "pointer",
          transition: "background 200ms ease-out",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--ink)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "var(--hushy-red)")}
      >
        Order Online
      </button>
      {open && (
        <div
          className="absolute z-50 right-0 mt-2 w-64 border"
          style={{ background: "var(--bone)", borderColor: "var(--pencil)" }}
        >
          {[
            { label: "Pickup via Toast", href: "#" },
            { label: "Delivery via DoorDash", href: "#" },
          ].map((o) => (
            <a
              key={o.label}
              href={o.href}
              className="flex items-center justify-between px-4 py-3 group"
              style={{ ...MONO_LABEL, fontSize: 12, color: "var(--ink)" }}
            >
              <span>{o.label}</span>
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
