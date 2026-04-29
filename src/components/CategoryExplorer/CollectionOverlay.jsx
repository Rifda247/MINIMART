// src/components/CategoryExplorer/CollectionOverlay.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getProductsByCategory } from "../../data/products";
import { useCartStore } from "../../store/cartStore";

export default function CollectionOverlay({
  category,
  onClose,
  onSelectProduct,
}) {
  const [products, setProducts] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);
  const { addItem, openCart } = useCartStore();

  useEffect(() => {
    if (category) setProducts(getProductsByCategory(category.id));
  }, [category]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleAdd = (e, product) => {
    e.stopPropagation();
    addItem(product, 1);
    openCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 250,
        background: "#080808",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
      }}
    >
      {/* Sticky header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
        className="overlay-header"
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "rgba(240,236,228,0.4)",
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 10,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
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
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="square"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            <span className="back-label">Back</span>
          </button>
          <div
            style={{
              width: 1,
              height: 20,
              background: "rgba(255,255,255,0.1)",
            }}
          />
          <div>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 9,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#c47a2e",
                marginBottom: 3,
              }}
            >
              Collection
            </p>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(18px, 3vw, 24px)",
                fontWeight: 300,
                color: "#f0ece4",
              }}
            >
              {category?.name}
            </h2>
          </div>
        </div>

        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 10,
            letterSpacing: "0.2em",
            color: "rgba(240,236,228,0.2)",
          }}
        >
          {products.length} pieces
        </p>
      </motion.div>

      {/* Description */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
        className="overlay-desc"
      >
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(20px, 3vw, 34px)",
            fontWeight: 300,
            fontStyle: "italic",
            color: "rgba(240,236,228,0.45)",
            maxWidth: 640,
            lineHeight: 1.5,
          }}
        >
          {category?.description}
        </p>
      </motion.div>

      {/* Divider */}
      <div
        className="overlay-divider"
        style={{
          height: 1,
          background:
            "linear-gradient(90deg, rgba(196,122,46,0.4), rgba(255,255,255,0.06), transparent)",
        }}
      />

      {/* Product grid */}
      <div className="overlay-grid">
        {products.map((product, i) => (
          <CollectionCard
            key={product.id}
            product={product}
            index={i}
            isHovered={hoveredId === product.id}
            onHover={() => setHoveredId(product.id)}
            onLeave={() => setHoveredId(null)}
            onSelect={() => onSelectProduct(product)}
            onAdd={(e) => handleAdd(e, product)}
          />
        ))}
      </div>

      <style>{`
        .overlay-header {
          position: sticky;
          top: 0;
          z-index: 10;
          padding: 22px 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(8,8,8,0.92);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255,255,255,0.07);
        }
        .overlay-desc {
          padding: 44px 60px 32px;
        }
        .overlay-divider {
          margin: 0 60px;
        }
        .overlay-grid {
          padding: 44px 60px 100px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2px;
        }
        @media (max-width: 900px) {
          .overlay-header { padding: 18px 28px; }
          .overlay-desc { padding: 32px 28px 24px; }
          .overlay-divider { margin: 0 28px; }
          .overlay-grid {
            padding: 32px 28px 80px;
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .overlay-header { padding: 16px 20px; }
          .back-label { display: none; }
          .overlay-desc { padding: 24px 20px 20px; }
          .overlay-divider { margin: 0 20px; }
          .overlay-grid {
            padding: 24px 20px 60px;
            grid-template-columns: repeat(2, 1fr);
            gap: 2px;
          }
        }
      `}</style>
    </motion.div>
  );
}

function CollectionCard({
  product,
  index,
  isHovered,
  onHover,
  onLeave,
  onSelect,
  onAdd,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        delay: index * 0.07,
        ease: [0.19, 1, 0.22, 1],
      }}
      onClick={onSelect}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{
        position: "relative",
        aspectRatio: "3/4",
        overflow: "hidden",
        cursor: "none",
        background: "#111",
      }}
    >
      <motion.div
        animate={{ scale: isHovered ? 1.06 : 1 }}
        transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${product.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <motion.div
        animate={{ opacity: isHovered ? 1 : 0.7 }}
        transition={{ duration: 0.5 }}
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.3) 50%, rgba(8,8,8,0.05) 100%)",
        }}
      />

      <motion.div
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "#c47a2e",
          transformOrigin: "left",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "clamp(16px, 3vw, 28px)",
        }}
      >
        <motion.p
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 8 }}
          transition={{ duration: 0.4 }}
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 9,
            letterSpacing: "0.28em",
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
            fontSize: "clamp(16px, 2.5vw, 22px)",
            fontWeight: 300,
            color: "#f0ece4",
            marginBottom: 4,
            lineHeight: 1.2,
          }}
        >
          {product.name}
        </h3>

        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 11,
            color: "#d4913f",
            fontWeight: 400,
          }}
        >
          ₦{product.price.toLocaleString()}
        </p>
      </div>

      <motion.button
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.85,
          y: isHovered ? 0 : -8,
        }}
        transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
        onClick={onAdd}
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          width: 40,
          height: 40,
          background: "rgba(8,8,8,0.7)",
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
          e.currentTarget.style.background = "rgba(8,8,8,0.7)";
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

      <div
        style={{
          position: "absolute",
          top: 18,
          left: 18,
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 11,
          color: "rgba(240,236,228,0.18)",
          letterSpacing: "0.1em",
        }}
      >
        {String(index + 1).padStart(2, "0")}
      </div>
    </motion.div>
  );
}
