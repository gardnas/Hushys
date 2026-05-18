import OrderButton from "./OrderButton";
import { HERO_IMAGE } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative w-full"
      style={{ height: "100vh", minHeight: 600 }}
    >
      {/* Background image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO_IMAGE}
        alt="The Hushy's dining room"
        className="absolute inset-0 w-full h-full object-cover hushy-rise"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(20, 17, 14, 0.55) 0%, transparent 28%, transparent 52%, rgba(20, 17, 14, 0.72) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative h-full mx-auto max-w-[1440px] px-6 lg:px-24 pt-20 lg:pt-28 pb-10 lg:pb-14 flex flex-col justify-between">
        {/* Top row */}
        <div className="flex items-start justify-between">
          <div
            className="hushy-rise"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--bone)",
              lineHeight: 0.92,
              letterSpacing: "-0.02em",
              textShadow: "0 2px 16px rgba(0,0,0,0.45)",
            }}
          >
            <div
              style={{
                fontSize: "clamp(40px, 6vw, 72px)",
                textTransform: "uppercase",
              }}
            >
              Hushy&apos;s
            </div>
            <div
              style={{
                fontSize: "clamp(32px, 5vw, 56px)",
                fontStyle: "italic",
                marginTop: 4,
              }}
            >
              Sandwiches
            </div>
          </div>

          <a
            href="tel:2068556117"
            className="hidden md:block transition-opacity hover:opacity-70"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              color: "var(--bone)",
              letterSpacing: "-0.01em",
              textDecoration: "none",
              textShadow: "0 2px 12px rgba(0,0,0,0.5)",
            }}
          >
            206.855.6117
          </a>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div
            className="hushy-rise"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 16,
              color: "var(--bone)",
              letterSpacing: "-0.01em",
              lineHeight: 1.6,
              textShadow: "0 2px 12px rgba(0,0,0,0.5)",
            }}
          >
            <div>3400 Stone Way N · Fremont, Seattle</div>
            <div>Mon–Fri 11AM–6PM · Sat–Sun 10AM–6PM</div>
          </div>
          <div className="hidden md:block">
            <OrderButton />
          </div>
        </div>
      </div>
    </section>
  );
}
