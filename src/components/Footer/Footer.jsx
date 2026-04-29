// src/components/Footer/Footer.jsx
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const LINKS = {
  Collections: ["Furniture", "Chandeliers", "Decor Pieces", "Appliances"],
  Company: ["Our Philosophy", "Consultations", "Press", "Careers"],
  Contact: [
    "GRA, Ilorin, KW",
    "+234 800 000 0000",
    "hello@minimart.ng",
    "Instagram",
  ],
};

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer
      ref={ref}
      style={{
        borderTop: "1px solid rgba(255,255,255,0.07)",
        padding: "80px 60px 40px",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr 1fr 1fr",
          gap: 60,
          marginBottom: 60,
        }}
      >
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: "0.18em",
              color: "#f0ece4",
              marginBottom: 16,
            }}
          >
            MINI<span style={{ color: "#c47a2e", fontWeight: 300 }}>MART</span>
          </p>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 11,
              fontWeight: 300,
              lineHeight: 2,
              color: "rgba(240,236,228,0.28)",
              maxWidth: 220,
            }}
          >
            Curated luxury for the considered home. GRA, Ilorin, Kwara State,
            Nigeria.
          </p>
        </motion.div>

        {/* Columns */}
        {Object.entries(LINKS).map(([heading, links], ci) => (
          <motion.div
            key={heading}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 1,
              ease: [0.19, 1, 0.22, 1],
              delay: (ci + 1) * 0.08,
            }}
          >
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 9,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#c47a2e",
                marginBottom: 24,
              }}
            >
              {heading}
            </p>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: 12,
                      fontWeight: 300,
                      color: "rgba(240,236,228,0.3)",
                      textDecoration: "none",
                      cursor: "none",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#f0ece4";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "rgba(240,236,228,0.3)";
                    }}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.07)",
          paddingTop: 36,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            color: "rgba(240,236,228,0.2)",
            letterSpacing: "0.1em",
          }}
        >
          © MINIMART. All rights reserved.
        </p>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            color: "rgba(240,236,228,0.2)",
            letterSpacing: "0.1em",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
          GRA, Ilorin, Kwara State
        </p>
      </div>
    </footer>
  );
}
