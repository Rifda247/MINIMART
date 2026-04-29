// src/components/ProductGrid/ProductGrid.jsx
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FEATURED_PRODUCTS } from "../../data/products";
import { useCartStore } from "../../store/cartStore";

export default function ProductGrid({ onSelectProduct }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="catalogue" ref={ref} style={{ padding: "80px 60px 160px" }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: 80,
          paddingBottom: 40,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 9,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#c47a2e",
              marginBottom: 14,
            }}
          >
            Featured Catalogue
          </p>
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(32px, 4vw, 52px)",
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
            gap: 14,
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(240,236,228,0.45)",
            textDecoration: "none",
            cursor: "none",
            transition: "color 0.3s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "#c47a2e";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "rgba(240,236,228,0.45)";
          }}
        >
          <span
            style={{
              display: "block",
              width: 28,
              height: 1,
              background: "currentColor",
            }}
          />
          Browse all collections
        </a>
      </motion.div>

      {/* Editorial Grid — 5 featured products */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gridTemplateRows: "auto",
          gap: 2,
        }}
      >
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
    </section>
  );
}

function ProductCard({ product, index, inView, onSelectProduct }) {
  const [hovered, setHovered] = useState(false);
  const { addItem, openCart } = useCartStore();

  const gridStyle = (() => {
    if (index === 0) return { gridColumn: "span 2", aspectRatio: "16/8" };
    if (index === 1) return { gridColumn: "span 1", aspectRatio: "3/4" };
    if (index === 2) return { gridColumn: "span 1", aspectRatio: "4/3" };
    if (index === 3) return { gridColumn: "span 1", aspectRatio: "4/3" };
    if (index === 4) return { gridColumn: "span 2", aspectRatio: "16/7" };
    return {};
  })();

  const handleAddToCart = (e) => {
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
      style={{
        position: "relative",
        overflow: "hidden",
        cursor: "none",
        background: "#161616",
        ...gridStyle,
      }}
    >
      {/* Image */}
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

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.08) 55%, transparent 100%)",
        }}
      />

      {/* Info */}
      <motion.div
        animate={{ y: hovered ? 0 : 8 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "28px 32px",
        }}
      >
        <motion.p
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 9,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#c47a2e",
            marginBottom: 6,
          }}
        >
          {product.category}
        </motion.p>

        <h3
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(18px, 1.8vw, 26px)",
            fontWeight: 300,
            color: "#f0ece4",
            marginBottom: 6,
            lineHeight: 1.2,
          }}
        >
          {product.name}
        </h3>

        <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: 12 }}>
          <span style={{ color: "#d4913f", fontWeight: 400 }}>
            ₦{product.price.toLocaleString()}
          </span>
        </p>
      </motion.div>

      {/* Add to cart */}
      <motion.button
        animate={{
          opacity: hovered ? 1 : 0,
          y: hovered ? 0 : -10,
          scale: hovered ? 1 : 0.88,
        }}
        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
        onClick={handleAddToCart}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          width: 44,
          height: 44,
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
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f0ece4"
          strokeWidth="1.5"
          strokeLinecap="square"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </motion.button>
    </motion.div>
  );
}
