import { ArrowRight } from "lucide-react";

const MONO_LABEL: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
};

const linkBase: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: 16,
  color: "var(--bone)",
  letterSpacing: "-0.01em",
  textDecoration: "none",
};

export default function InfoStrip() {
  return (
    <section id="info" style={{ background: "var(--charcoal)" }}>
      <div className="mx-auto max-w-[1440px] px-6 lg:px-24 py-16 lg:py-20">
        <div
          className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-pencil"
        >
          {/* HOURS */}
          <div
            className="py-6 md:py-0 md:pr-12 border-b md:border-b-0 border-pencil"
          >
            <div style={{ ...MONO_LABEL, fontSize: 11, color: "var(--cedar)" }}>
              Hours
            </div>
            <div
              className="mt-5 grid gap-y-2"
              style={{
                gridTemplateColumns: "auto 1fr",
                columnGap: 32,
                fontFamily: "var(--font-display)",
                fontSize: 16,
                color: "var(--bone)",
                letterSpacing: "-0.01em",
              }}
            >
              <div>Mon – Fri</div>
              <div>11AM – 6PM</div>
              <div>Sat – Sun</div>
              <div>10AM – 6PM</div>
            </div>
          </div>

          {/* VISIT */}
          <div
            className="py-6 md:py-0 md:px-12 border-b md:border-b-0 border-pencil"
          >
            <div style={{ ...MONO_LABEL, fontSize: 11, color: "var(--cedar)" }}>
              Visit
            </div>
            <div
              className="mt-5"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 16,
                color: "var(--bone)",
                letterSpacing: "-0.01em",
                lineHeight: 1.4,
              }}
            >
              3400 Stone Way N<br />
              Seattle, WA 98103
            </div>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href="https://maps.google.com/?q=3400+Stone+Way+N+Seattle"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 transition-colors hover:text-terracotta"
                style={linkBase}
              >
                Get Directions
                <ArrowRight
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              <a
                href="tel:2068556117"
                className="transition-colors hover:text-terracotta"
                style={linkBase}
              >
                206.855.6117
              </a>
            </div>
          </div>

          {/* ORDER */}
          <div className="py-6 md:py-0 md:pl-12">
            <div style={{ ...MONO_LABEL, fontSize: 11, color: "var(--cedar)" }}>
              Order
            </div>
            <div className="mt-5 flex flex-col gap-2">
              {[
                "Pickup via Toast",
                "Delivery via DoorDash",
                "Catering",
                "Gift Cards",
              ].map((l) => (
                <a
                  key={l}
                  href="#"
                  className="group inline-flex items-center gap-2 transition-colors hover:text-terracotta"
                  style={linkBase}
                >
                  {l}
                  <ArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
