// src/components/Hero/Hero.jsx
import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.4, ease: [0.19, 1, 0.22, 1], delay },
});

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: "relative",
        height: "100vh",
        minHeight: 600,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        overflow: "hidden",
      }}
    >
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: [0.19, 1, 0.22, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1800&q=85&auto=format)",
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          zIndex: 0,
        }}
      />

      {/* Overlays */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(to right, rgba(8,8,8,0.92) 30%, rgba(8,8,8,0.4) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(to top, rgba(8,8,8,0.95) 0%, transparent 50%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(196,122,46,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 50% 50%, black 0%, transparent 80%)",
        }}
      />

      {/* Content */}
      <div className="hero-content" style={{ position: "relative", zIndex: 3 }}>
        <motion.p
          {...fadeUp(0.5)}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            fontWeight: 400,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: "#c47a2e",
            marginBottom: 20,
          }}
        >
          Ilorin, Kwara State &nbsp;·&nbsp; Est. 2018
        </motion.p>

        <motion.h1
          {...fadeUp(0.7)}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(40px, 8vw, 96px)",
            fontWeight: 300,
            lineHeight: 1.04,
            color: "#f0ece4",
            marginBottom: 24,
            letterSpacing: "-0.01em",
          }}
        >
          Where <em style={{ fontStyle: "italic", color: "#d4913f" }}>Form</em>
          <br />
          Meets Intention
        </motion.h1>

        <motion.p
          {...fadeUp(0.95)}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 12,
            fontWeight: 300,
            letterSpacing: "0.15em",
            color: "rgba(240,236,228,0.6)",
            lineHeight: 2.1,
            maxWidth: 460,
            marginBottom: 44,
          }}
        >
          Curated home appliances, chandeliers, furniture and decor pieces —
          crafted for those who demand nothing less than extraordinary.
        </motion.p>

        <motion.div {...fadeUp(1.15)} className="hero-actions">
          <a
            href="#collections"
            style={{
              background: "#c47a2e",
              color: "#080808",
              border: "none",
              padding: "14px 36px",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 10,
              fontWeight: 500,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "inline-block",
              cursor: "none",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#d4913f")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#c47a2e")}
          >
            Explore Collections
          </a>
          <a
            href="#catalogue"
            style={{
              background: "none",
              border: "1px solid rgba(255,255,255,0.18)",
              color: "rgba(240,236,228,0.65)",
              padding: "14px 36px",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 10,
              fontWeight: 400,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              textDecoration: "none",
              display: "inline-block",
              cursor: "none",
              transition: "color 0.3s, border-color 0.3s, background 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#f0ece4";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(240,236,228,0.65)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
              e.currentTarget.style.background = "none";
            }}
          >
            View Catalogue
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        style={{
          position: "absolute",
          bottom: 36,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
          zIndex: 3,
        }}
      >
        <motion.div
          animate={{ scaleY: [1, 1.2, 1], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 1,
            height: 48,
            background: "linear-gradient(to bottom, #c47a2e, transparent)",
          }}
        />
        <span
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 9,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(240,236,228,0.28)",
          }}
        >
          Scroll
        </span>
      </motion.div>

      {/* Ambient circles */}
      <svg
        style={{
          position: "absolute",
          right: 0,
          top: "10%",
          zIndex: 2,
          opacity: 0.1,
          pointerEvents: "none",
        }}
        width="400"
        height="400"
        viewBox="0 0 400 400"
      >
        <circle
          cx="320"
          cy="200"
          r="240"
          fill="none"
          stroke="rgba(196,122,46,0.5)"
          strokeWidth="0.5"
        />
        <circle
          cx="320"
          cy="200"
          r="170"
          fill="none"
          stroke="rgba(196,122,46,0.4)"
          strokeWidth="0.5"
        />
        <circle
          cx="320"
          cy="200"
          r="100"
          fill="none"
          stroke="rgba(196,122,46,0.3)"
          strokeWidth="0.5"
        />
      </svg>

      <style>{`
        .hero-content {
          max-width: 860px;
          padding: 0 60px;
          margin-left: 0;
        }
        .hero-actions {
          display: flex;
          gap: 16px;
          align-items: center;
          flex-wrap: wrap;
        }
        @media (max-width: 768px) {
          .hero-content {
            padding: 0 28px;
          }
          .hero-actions {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .hero-actions a {
            width: 100%;
            text-align: center;
          }
        }
      `}</style>
    </section>
  );
}
