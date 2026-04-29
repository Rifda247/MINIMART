// src/components/Manifesto/Manifesto.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { number: "6+", label: "Years of curation" },
  { number: "500+", label: "Pieces placed" },
  { number: "12+", label: "Global brands" },
  { number: "4.9", label: "Client satisfaction" },
];

export default function Manifesto() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const fadeUp = (i = 0) => ({
    initial: { opacity: 0, y: 36 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.1, ease: [0.19, 1, 0.22, 1], delay: i * 0.12 },
  });

  return (
    <section id="about" ref={ref} className="manifesto-section">
      {/* Left */}
      <div>
        <motion.p
          {...fadeUp(0)}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 9,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#c47a2e",
            marginBottom: 20,
          }}
        >
          Our Philosophy
        </motion.p>

        <motion.h2
          {...fadeUp(1)}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(32px, 4vw, 56px)",
            fontWeight: 300,
            lineHeight: 1.15,
            color: "#f0ece4",
            marginBottom: 28,
          }}
        >
          Luxury is not a<br />
          price point.
          <br />
          It is{" "}
          <em style={{ fontStyle: "italic", color: "#d4913f" }}>precision</em>.
        </motion.h2>

        <motion.p
          {...fadeUp(2)}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 13,
            fontWeight: 300,
            lineHeight: 2.1,
            color: "rgba(240,236,228,0.55)",
            maxWidth: 420,
          }}
        >
          Every piece in our collection is selected with singular intent — to
          transform the spaces where you live into a reflection of your most
          refined aspirations.
          <br />
          <br />
          From the GRA, Ilorin, we serve clients who understand that the objects
          surrounding them speak before they do.
        </motion.p>
      </div>

      {/* Stats grid */}
      <div className="stats-grid">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            {...fadeUp(i * 0.1 + 1)}
            whileHover={{ background: "rgba(255,255,255,0.07)" }}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "36px 28px",
              cursor: "default",
              transition: "background 0.4s",
            }}
          >
            <div
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(36px, 5vw, 52px)",
                fontWeight: 300,
                color: "#f0ece4",
                lineHeight: 1,
                marginBottom: 10,
              }}
            >
              {s.number.replace(/[+.].*/, "")}
              <span
                style={{ color: "#c47a2e", fontSize: "clamp(20px, 3vw, 28px)" }}
              >
                {s.number.match(/[+.].*/)?.[0]}
              </span>
            </div>
            <div
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 10,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(240,236,228,0.28)",
              }}
            >
              {s.label}
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        .manifesto-section {
          padding: 120px 60px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: center;
          position: relative;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2px;
        }
        @media (max-width: 900px) {
          .manifesto-section {
            grid-template-columns: 1fr;
            gap: 52px;
            padding: 80px 28px;
          }
        }
        @media (max-width: 480px) {
          .manifesto-section {
            padding: 64px 24px;
          }
          .stats-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2px;
          }
        }
      `}</style>
    </section>
  );
}
