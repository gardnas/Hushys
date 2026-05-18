const MONO_LABEL: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
};

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer style={{ background: "var(--charcoal)" }}>
      <div
        className="mx-auto max-w-[1440px] px-6 lg:px-24 py-10 border-t border-pencil"
      >
        <div className="flex items-center justify-between">
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              color: "var(--bone)",
              letterSpacing: "-0.01em",
            }}
          >
            Hushy&apos;s <span style={{ fontStyle: "italic" }}>Sandwiches</span>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            style={{ color: "var(--bone)" }}
            className="hover:opacity-70 transition-opacity"
          >
            <InstagramIcon />
          </a>
        </div>
        <div
          className="mt-6"
          style={{ ...MONO_LABEL, fontSize: 12, color: "var(--cedar)" }}
        >
          © Hushy&apos;s Sandwiches · 3400 Stone Way N · Seattle
        </div>
      </div>
    </footer>
  );
}
