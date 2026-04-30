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
    <footer ref={ref} className="footer-section">
      <div className="footer-grid">
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
          className="footer-brand"
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: "0.18em",
              color: "#f0ece4",
              marginBottom: 14,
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

        {/* Link columns */}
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
                marginBottom: 20,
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
      <div className="footer-bottom">
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            color: "rgba(240,236,228,0.2)",
            letterSpacing: "0.1em",
          }}
        >
          © 2025 MINIMART. All rights reserved.
        </p>
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            color: "rgba(240,236,228,0.2)",
            letterSpacing: "0.1em",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <svg
            width="10"
            height="10"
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

      <style>{`
        .footer-section {
          border-top: 1px solid rgba(255,255,255,0.07);
          padding: 72px 60px 36px;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr 1fr 1fr;
          gap: 52px;
          margin-bottom: 52px;
        }
        .footer-brand {
          grid-column: span 1;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.07);
          padding-top: 28px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        @media (max-width: 900px) {
          .footer-section {
            padding: 60px 28px 32px;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 40px;
          }
          .footer-brand {
            grid-column: span 2;
          }
        }
        @media (max-width: 480px) {
          .footer-section {
            padding: 52px 24px 28px;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 32px;
          }
          .footer-brand {
            grid-column: span 2;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }
        }
      `}</style>
    </footer>
  );
}
