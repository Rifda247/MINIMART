// src/components/Navbar/Navbar.jsx
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "../../store/cartStore";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCartStore();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handler = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = ["Collections", "Catalogue", "About", "Contact"];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1], delay: 1.2 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: scrolled ? "16px 32px" : "24px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled || menuOpen ? "rgba(8,8,8,0.95)" : "transparent",
          backdropFilter: scrolled || menuOpen ? "blur(28px)" : "none",
          WebkitBackdropFilter: scrolled || menuOpen ? "blur(28px)" : "none",
          borderBottom:
            scrolled || menuOpen
              ? "1px solid rgba(255,255,255,0.08)"
              : "1px solid transparent",
          transition: "all 0.6s cubic-bezier(0.19,1,0.22,1)",
        }}
      >
        {/* Logo */}
        <a href="#" style={{ textDecoration: "none", zIndex: 110 }}>
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: "0.18em",
              color: "#f0ece4",
            }}
          >
            MINI<span style={{ color: "#c47a2e", fontWeight: 300 }}>MART</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul
          style={{
            display: "flex",
            gap: 40,
            listStyle: "none",
            "@media(max-width:768px)": { display: "none" },
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                style={{
                  fontSize: 10,
                  fontWeight: 400,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(240,236,228,0.55)",
                  textDecoration: "none",
                  transition: "color 0.3s",
                  cursor: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#f0ece4";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "rgba(240,236,228,0.55)";
                }}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side: cart + hamburger */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            zIndex: 110,
          }}
        >
          {/* Cart button */}
          <button
            onClick={openCart}
            style={{
              position: "relative",
              background: "none",
              border: "1px solid rgba(255,255,255,0.14)",
              color: "rgba(240,236,228,0.55)",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              padding: "9px 18px",
              cursor: "none",
              transition: "color 0.3s, border-color 0.3s, background 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#f0ece4";
              e.currentTarget.style.borderColor = "#c47a2e";
              e.currentTarget.style.background = "rgba(196,122,46,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(240,236,228,0.55)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
              e.currentTarget.style.background = "none";
            }}
          >
            Cart
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{
                  position: "absolute",
                  top: -6,
                  right: -6,
                  width: 17,
                  height: 17,
                  background: "#c47a2e",
                  borderRadius: "50%",
                  fontSize: 9,
                  fontWeight: 500,
                  color: "#080808",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {count}
              </motion.span>
            )}
          </button>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="hamburger-btn"
            style={{
              display: "none",
              background: "none",
              border: "none",
              padding: "6px",
              cursor: "none",
              flexDirection: "column",
              gap: 5,
              alignItems: "flex-end",
            }}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={
                menuOpen
                  ? { rotate: 45, y: 7, width: 24 }
                  : { rotate: 0, y: 0, width: 24 }
              }
              style={{
                display: "block",
                height: 1.5,
                background: "#f0ece4",
                transformOrigin: "center",
                borderRadius: 1,
              }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            />
            <motion.span
              animate={menuOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
              style={{
                display: "block",
                height: 1.5,
                width: 16,
                background: "#f0ece4",
                borderRadius: 1,
              }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              animate={
                menuOpen
                  ? { rotate: -45, y: -7, width: 24 }
                  : { rotate: 0, y: 0, width: 24 }
              }
              style={{
                display: "block",
                height: 1.5,
                background: "#f0ece4",
                transformOrigin: "center",
                borderRadius: 1,
              }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 90,
              background: "rgba(8,8,8,0.98)",
              backdropFilter: "blur(24px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 0,
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.19, 1, 0.22, 1],
                }}
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(36px, 10vw, 56px)",
                  fontWeight: 300,
                  color: "rgba(240,236,228,0.7)",
                  textDecoration: "none",
                  letterSpacing: "0.04em",
                  padding: "14px 0",
                  cursor: "none",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  width: "72%",
                  textAlign: "center",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#c47a2e";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "rgba(240,236,228,0.7)";
                }}
              >
                {link}
              </motion.a>
            ))}

            {/* Location tag at bottom */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                position: "absolute",
                bottom: 48,
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 10,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "rgba(240,236,228,0.2)",
              }}
            >
              GRA, Ilorin · Kwara State
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .hamburger-btn { display: none !important; }
          .desktop-nav { display: flex !important; }
        }
      `}</style>
    </>
  );
}
