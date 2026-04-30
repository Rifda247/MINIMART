// src/components/ProductGrid/ProductGrid.jsx
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FEATURED_PRODUCTS } from "../../data/products";
import { useCartStore } from "../../store/cartStore";

export default function ProductGrid({ onSelectProduct }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="catalogue" ref={ref} className="products-section">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
        className="products-header"
      >
        <div>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 9,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#c47a2e",
              marginBottom: 12,
            }}
          >
            Featured Catalogue
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(28px, 4vw, 52px)",
              fontWeight: 300,
              color: "#f0ece4",
            }}
          >
            Selected <em style={{ fontStyle: "italic" }}>Works</em>
          </h2>
        </div>
        <a
          href="#collections"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(240,236,228,0.4)",
            textDecoration: "none",
            cursor: "none",
            transition: "color 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#c47a2e";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "rgba(240,236,228,0.4)";
          }}
        >
          <span
            style={{
              display: "block",
              width: 24,
              height: 1,
              background: "currentColor",
            }}
          />
          Browse all
        </a>
      </motion.div>

      {/* Editorial grid */}
      <div className="products-grid">
        {FEATURED_PRODUCTS.map((product, i) => (
          <ProductCard
            key={product.id}
            product={product}
            index={i}
            inView={inView}
            onSelectProduct={onSelectProduct}
          />
        ))}
      </div>

      <style>{`
        .products-section {
          padding: 80px 60px 140px;
        }
        .products-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 64px;
          padding-bottom: 36px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }
        .products-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 2px;
        }
        @media (max-width: 900px) {
          .products-section {
            padding: 60px 28px 100px;
          }
          .products-header {
            margin-bottom: 40px;
            padding-bottom: 28px;
          }
          .products-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 480px) {
          .products-section {
            padding: 52px 20px 80px;
          }
          .products-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}

function ProductCard({ product, index, inView, onSelectProduct }) {
  const [hovered, setHovered] = useState(false);
  const { addItem, openCart } = useCartStore();

  // Responsive grid spans — only on large screens
  const gridStyle = (() => {
    if (typeof window !== "undefined" && window.innerWidth <= 900) {
      return { aspectRatio: "4/3" };
    }
    if (index === 0) return { gridColumn: "span 2", aspectRatio: "16/8" };
    if (index === 1) return { gridColumn: "span 1", aspectRatio: "3/4" };
    if (index === 2) return { gridColumn: "span 1", aspectRatio: "4/3" };
    if (index === 3) return { gridColumn: "span 1", aspectRatio: "4/3" };
    if (index === 4) return { gridColumn: "span 2", aspectRatio: "16/7" };
    return {};
  })();

  const handleAdd = (e) => {
    e.stopPropagation();
    addItem(product, 1);
    openCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 1.1,
        ease: [0.19, 1, 0.22, 1],
        delay: index * 0.08,
      }}
      onClick={() => onSelectProduct(product)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`product-card-item ${index === 0 ? "span-2" : ""} ${index === 4 ? "span-2" : ""}`}
      style={{
        position: "relative",
        overflow: "hidden",
        cursor: "none",
        background: "#161616",
        aspectRatio: index === 1 ? "3/4" : "4/3",
      }}
    >
      <motion.div
        animate={{ scale: hovered ? 1.04 : 1 }}
        transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${product.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.08) 55%, transparent 100%)",
        }}
      />

      <motion.div
        animate={{ y: hovered ? 0 : 8 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "20px 24px",
        }}
      >
        <motion.p
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
          transition={{ duration: 0.3 }}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 9,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#c47a2e",
            marginBottom: 5,
          }}
        >
          {product.category}
        </motion.p>

        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(16px, 2vw, 24px)",
            fontWeight: 300,
            color: "#f0ece4",
            marginBottom: 4,
            lineHeight: 1.2,
          }}
        >
          {product.name}
        </h3>

        <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 11 }}>
          <span style={{ color: "#d4913f", fontWeight: 400 }}>
            ₦{product.price.toLocaleString()}
          </span>
        </p>
      </motion.div>

      <motion.button
        animate={{
          opacity: hovered ? 1 : 0,
          y: hovered ? 0 : -8,
          scale: hovered ? 1 : 0.88,
        }}
        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
        onClick={handleAdd}
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          width: 40,
          height: 40,
          background: "rgba(8,8,8,0.65)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "none",
          transition: "background 0.3s, border-color 0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#c47a2e";
          e.currentTarget.style.borderColor = "#c47a2e";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(8,8,8,0.65)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f0ece4"
          strokeWidth="1.5"
          strokeLinecap="square"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </motion.button>

      <style>{`
        @media (min-width: 901px) {
          .span-2 { grid-column: span 2 !important; }
          .product-card-item:nth-child(1) { aspect-ratio: 16/8 !important; }
          .product-card-item:nth-child(2) { aspect-ratio: 3/4 !important; }
          .product-card-item:nth-child(5) { aspect-ratio: 16/7 !important; }
        }
        @media (max-width: 900px) {
          .span-2 { grid-column: span 1 !important; }
          .product-card-item { aspect-ratio: 4/3 !important; }
        }
      `}</style>
    </motion.div>
  );
}
