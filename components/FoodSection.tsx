import { ArrowRight } from "lucide-react";
import { SANDWICHES } from "@/lib/data";

const MONO_LABEL: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
};

export default function FoodSection() {
  return (
    <section id="food" style={{ background: "var(--bone)" }}>
      <div className="mx-auto max-w-[1440px] px-6 lg:px-24 py-20 lg:py-28">
        <div style={{ ...MONO_LABEL, fontSize: 12, color: "var(--cedar)" }}>
          Our most popular
        </div>
        <h2
          className="mt-4"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px, 7vw, 56px)",
            fontWeight: 400,
            color: "var(--ink)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
          }}
        >
          Sandwiches.
        </h2>

        <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left editorial (60%) */}
          <figure className="lg:col-span-7">
            <div className="overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SANDWICHES.left.img}
                alt={SANDWICHES.left.name}
                className="w-full h-full object-cover aspect-[4/5] transition-transform duration-200 ease-out hover:scale-[1.015]"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-3">
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 28,
                    fontWeight: 400,
                    color: "var(--ink)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {SANDWICHES.left.name}
                </div>
                <div
                  className="mt-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontStyle: "italic",
                    fontSize: 15,
                    color: "var(--cedar)",
                  }}
                >
                  {SANDWICHES.left.ingredients}
                </div>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 14,
                  color: "var(--ink)",
                  fontVariantNumeric: "tabular-nums",
                  whiteSpace: "nowrap",
                }}
              >
                · {SANDWICHES.left.price}
              </div>
            </figcaption>
          </figure>

          {/* Right column (40%) — two stacked */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {[SANDWICHES.topRight, SANDWICHES.bottomRight].map((s) => (
              <figure key={s.name}>
                <div className="overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.img}
                    alt={s.name}
                    className="w-full object-cover aspect-[4/3] transition-transform duration-200 ease-out hover:scale-[1.015]"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: 22,
                        fontWeight: 400,
                        color: "var(--ink)",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {s.name}
                    </div>
                    <div
                      className="mt-1"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontStyle: "italic",
                        fontSize: 14,
                        color: "var(--cedar)",
                      }}
                    >
                      {s.ingredients}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 14,
                      color: "var(--ink)",
                      fontVariantNumeric: "tabular-nums",
                      whiteSpace: "nowrap",
                    }}
                  >
                    · {s.price}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <a
          href="https://hushyssandwiches.com/menu"
          className="inline-flex items-center gap-2 mt-14 group transition-colors hover:text-hushy-red"
          style={{ ...MONO_LABEL, fontSize: 13, color: "var(--ink)" }}
        >
          See Full Menu
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  );
}
