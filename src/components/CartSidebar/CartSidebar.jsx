// src/components/CartSidebar/CartSidebar.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "../../store/cartStore";

export default function CartSidebar({ onCheckout }) {
  const { items, isOpen, closeCart, removeItem, updateQty } = useCartStore();
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={closeCart}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 140,
              background: "rgba(8,8,8,0.5)",
              backdropFilter: "blur(4px)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        className="cart-sidebar"
      >
        {/* Header */}
        <div
          style={{
            padding: "32px 32px 24px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 24,
              fontWeight: 300,
              color: "#f0ece4",
            }}
          >
            Your Collection
          </h2>
          <button
            onClick={closeCart}
            style={{
              background: "none",
              border: "1px solid rgba(255,255,255,0.1)",
              width: 36,
              height: 36,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "none",
              transition: "border-color 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(240,236,228,0.5)"
              strokeWidth="1.5"
              strokeLinecap="square"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 32px" }}>
          <AnimatePresence>
            {items.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  paddingTop: 100,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                  textAlign: "center",
                }}
              >
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="rgba(240,236,228,0.2)"
                  strokeWidth="0.8"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: 11,
                    letterSpacing: "0.12em",
                    color: "rgba(240,236,228,0.25)",
                  }}
                >
                  Your collection is empty
                </p>
              </motion.div>
            ) : (
              items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "64px 1fr auto",
                    gap: 14,
                    padding: "18px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.06)",
                    alignItems: "start",
                  }}
                >
                  {/* Thumbnail */}
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      backgroundImage: `url(${item.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      flexShrink: 0,
                    }}
                  />

                  {/* Info */}
                  <div>
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 16,
                        fontWeight: 300,
                        color: "#f0ece4",
                        marginBottom: 3,
                        lineHeight: 1.3,
                      }}
                    >
                      {item.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: 9,
                        letterSpacing: "0.1em",
                        color: "rgba(240,236,228,0.3)",
                        marginBottom: 10,
                      }}
                    >
                      {item.category}
                    </p>
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      {["-", "+"].map((btn) => (
                        <button
                          key={btn}
                          onClick={() =>
                            updateQty(
                              item.id,
                              btn === "-" ? item.qty - 1 : item.qty + 1,
                            )
                          }
                          style={{
                            width: 26,
                            height: 26,
                            background: "none",
                            border: "1px solid rgba(255,255,255,0.1)",
                            color: "rgba(240,236,228,0.4)",
                            fontSize: 14,
                            cursor: "none",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            transition: "border-color 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = "#c47a2e";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor =
                              "rgba(255,255,255,0.1)";
                          }}
                        >
                          {btn}
                        </button>
                      ))}
                      <span
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: 12,
                          color: "rgba(240,236,228,0.7)",
                          minWidth: 16,
                          textAlign: "center",
                        }}
                      >
                        {item.qty}
                      </span>
                    </div>
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: 12,
                        color: "#d4913f",
                        fontWeight: 400,
                        marginTop: 8,
                      }}
                    >
                      ₦{(item.price * item.qty).toLocaleString()}
                    </p>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "rgba(240,236,228,0.2)",
                      fontSize: 20,
                      cursor: "none",
                      padding: 4,
                      transition: "color 0.2s",
                      lineHeight: 1,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "#f0ece4";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = "rgba(240,236,228,0.2)";
                    }}
                  >
                    ×
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <AnimatePresence>
          {items.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              style={{
                padding: "24px 32px",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 20,
                }}
              >
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: 10,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(240,236,228,0.3)",
                  }}
                >
                  Total
                </span>
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 28,
                    fontWeight: 300,
                    color: "#f0ece4",
                  }}
                >
                  ₦{total.toLocaleString()}
                </span>
              </div>
              <motion.button
                whileHover={{ background: "#d4913f" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  closeCart();
                  onCheckout();
                }}
                style={{
                  width: "100%",
                  background: "#c47a2e",
                  border: "none",
                  color: "#080808",
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 10,
                  fontWeight: 500,
                  letterSpacing: "0.26em",
                  textTransform: "uppercase",
                  padding: 15,
                  cursor: "none",
                  transition: "background 0.3s",
                }}
              >
                Proceed to Checkout
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <style>{`
        .cart-sidebar {
          position: fixed;
          top: 0; right: 0; bottom: 0;
          width: 440px;
          z-index: 150;
          background: #0f0f0f;
          border-left: 1px solid rgba(255,255,255,0.08);
          display: flex;
          flex-direction: column;
        }
        @media (max-width: 480px) {
          .cart-sidebar {
            width: 100vw;
          }
        }
      `}</style>
    </>
  );
}
