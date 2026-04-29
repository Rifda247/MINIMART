// src/components/CategoryExplorer/CategoryExplorer.jsx
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { CATEGORIES } from "../../data/products";

export default function CategoryExplorer({ onOpenCollection }) {
  const [active, setActive] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="collections" ref={ref} className="cat-section">
      <div className="cat-inner">
        {/* Left: list */}
        <div className="cat-list-col">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 9,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#c47a2e",
              marginBottom: 48,
            }}
          >
            Our Collections
          </motion.p>

          {CATEGORIES.map((cat, i) => (
            <CategoryItem
              key={cat.id}
              cat={cat}
              index={i}
              inView={inView}
              isActive={active === cat.id}
              isDimmed={active !== null && active !== cat.id}
              onEnter={() => setActive(cat.id)}
              onLeave={() => setActive(null)}
              onClickCount={() => onOpenCollection(cat)}
            />
          ))}
        </div>

        {/* Right: visual — desktop only */}
        <div className="cat-visual-col">
          <AnimatePresence>
            {active === null && (
              <motion.div
                key="default"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    width: 1,
                    height: 140,
                    background:
                      "linear-gradient(to bottom, transparent, rgba(255,255,255,0.12), transparent)",
                  }}
                />
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 13,
                    fontStyle: "italic",
                    color: "rgba(240,236,228,0.22)",
                    letterSpacing: "0.1em",
                    textAlign: "center",
                  }}
                >
                  Hover a collection
                  <br />
                  to reveal its world
                </p>
                <div
                  style={{
                    width: 1,
                    height: 140,
                    background:
                      "linear-gradient(to bottom, transparent, rgba(255,255,255,0.12), transparent)",
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {active && (
              <CategoryPanel
                key={active}
                cat={CATEGORIES.find((c) => c.id === active)}
                onOpenCollection={() =>
                  onOpenCollection(CATEGORIES.find((c) => c.id === active))
                }
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      <style>{`
        .cat-section {
          padding: 100px 0 120px;
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .cat-inner {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 620px;
        }
        .cat-list-col {
          padding: 52px 72px 52px 60px;
          border-right: 1px solid rgba(255,255,255,0.08);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .cat-visual-col {
          position: relative;
          overflow: hidden;
          background: #0f0f0f;
        }
        @media (max-width: 900px) {
          .cat-inner {
            grid-template-columns: 1fr;
            min-height: auto;
          }
          .cat-list-col {
            padding: 48px 28px;
            border-right: none;
            border-bottom: 1px solid rgba(255,255,255,0.08);
          }
          .cat-visual-col {
            height: 380px;
          }
          .cat-section {
            padding: 72px 0 80px;
          }
        }
        @media (max-width: 480px) {
          .cat-list-col {
            padding: 40px 24px;
          }
          .cat-visual-col {
            height: 300px;
          }
        }
      `}</style>
    </section>
  );
}

function CategoryItem({
  cat,
  index,
  inView,
  isActive,
  isDimmed,
  onEnter,
  onLeave,
  onClickCount,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{
        duration: 1,
        ease: [0.19, 1, 0.22, 1],
        delay: index * 0.1 + 0.2,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{
        position: "relative",
        padding: "20px 0",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        cursor: "none",
        overflow: "hidden",
      }}
    >
      {index === 0 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: "rgba(255,255,255,0.08)",
          }}
        />
      )}

      <motion.div
        animate={{ scaleX: isActive ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "#c47a2e",
          transformOrigin: "left",
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
        }}
      >
        <motion.span
          animate={{
            color: isActive
              ? "#d4913f"
              : isDimmed
                ? "rgba(240,236,228,0.2)"
                : "#f0ece4",
            x: isDimmed ? -6 : 0,
          }}
          transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(26px, 3.5vw, 44px)",
            fontWeight: 300,
            lineHeight: 1,
            letterSpacing: "-0.01em",
          }}
        >
          {cat.name}
        </motion.span>

        <motion.button
          animate={{ opacity: isDimmed ? 0.15 : 1 }}
          transition={{ duration: 0.4 }}
          onClick={(e) => {
            e.stopPropagation();
            onClickCount();
          }}
          style={{
            background: "none",
            border: "none",
            cursor: "none",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <motion.span
            animate={{ color: isActive ? "#c47a2e" : "rgba(240,236,228,0.35)" }}
            transition={{ duration: 0.4 }}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 10,
              letterSpacing: "0.15em",
            }}
          >
            {cat.count} pieces
          </motion.span>
          <motion.span
            animate={{
              opacity: isActive ? 1 : 0,
              x: isActive ? 0 : -6,
              color: "#c47a2e",
            }}
            transition={{ duration: 0.4 }}
            style={{ fontSize: 12 }}
          >
            →
          </motion.span>
        </motion.button>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 9,
              letterSpacing: "0.18em",
              color: "rgba(196,122,46,0.6)",
              textTransform: "uppercase",
              marginTop: 6,
            }}
          >
            Click the count to browse all
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function CategoryPanel({ cat, onOpenCollection }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1.0 }}
        transition={{ duration: 6, ease: "linear" }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${cat.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.3) 50%, rgba(8,8,8,0.1) 100%)",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
        style={{ position: "relative", zIndex: 2, padding: "0 36px 36px" }}
      >
        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(24px, 3vw, 36px)",
            fontWeight: 300,
            color: "#f0ece4",
            marginBottom: 8,
          }}
        >
          {cat.name}
        </h3>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 11,
            letterSpacing: "0.1em",
            color: "rgba(240,236,228,0.55)",
            lineHeight: 1.8,
            maxWidth: 300,
            marginBottom: 20,
          }}
        >
          {cat.description}
        </p>
        <button
          onClick={onOpenCollection}
          style={{
            background: "none",
            border: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 9,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#c47a2e",
            cursor: "none",
            padding: 0,
          }}
        >
          <motion.span
            animate={{ width: [32, 48, 32] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ display: "block", height: 1, background: "#c47a2e" }}
          />
          Browse Collection
        </button>
      </motion.div>
    </motion.div>
  );
}
