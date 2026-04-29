// src/components/Checkout/Checkout.jsx
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { useCartStore } from "../../store/cartStore";

const STEPS = ["Details", "Delivery", "Payment"];

function loadPaystackScript() {
  return new Promise((resolve, reject) => {
    if (window.PaystackPop) {
      resolve(true);
      return;
    }
    const existing = document.querySelector(
      'script[src="https://js.paystack.co/v1/inline.js"]',
    );
    if (existing) {
      existing.onload = () => resolve(true);
      existing.onerror = () => reject(new Error("Paystack failed to load"));
      return;
    }
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Paystack failed to load"));
    document.head.appendChild(script);
  });
}

export default function Checkout({ onClose }) {
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [loading, setLoading] = useState(false);
  const [paystackReady, setPaystackReady] = useState(!!window.PaystackPop);
  const { items, clearCart } = useCartStore();
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "Ilorin",
    state: "Kwara State",
  });

  useEffect(() => {
    loadPaystackScript()
      .then(() => setPaystackReady(true))
      .catch((err) => console.error("Paystack load error:", err.message));
  }, []);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const saveOrderToFirebase = async (reference) => {
    try {
      await addDoc(collection(db, "orders"), {
        reference,
        customer: { ...form },
        items: items.map((i) => ({
          id: i.id,
          name: i.name,
          price: i.price,
          qty: i.qty,
        })),
        total,
        status: "paid",
        createdAt: serverTimestamp(),
      });
    } catch (e) {
      console.warn("Firebase save failed:", e.message);
    }
  };

  const initiatePaystack = async () => {
    setLoading(true);
    const ref = "MM-" + Math.floor(Math.random() * 1e9);

    if (!window.PaystackPop) {
      try {
        await loadPaystackScript();
      } catch {
        setLoading(false);
        alert(
          "Unable to connect to Paystack. Please check your internet connection and try again.",
        );
        return;
      }
    }

    try {
      const handler = window.PaystackPop.setup({
        key: "pk_test_1f567adf6f9e28bda3c8ca5235b497e7ee445169", // Your Paystack test key
        email: form.email || "test@minimart.ng",
        amount: total * 100,
        currency: "NGN",
        ref,
        firstname: form.firstName,
        lastname: form.lastName,
        phone: form.phone,
        metadata: {
          brand: "MINIMART",
          location: "GRA Ilorin",
          items: items.map((i) => i.name).join(", "),
        },
        onClose: () => setLoading(false),
        callback: (response) => {
          const oid = response.reference || ref;
          setOrderId(oid);
          saveOrderToFirebase(oid);
          clearCart();
          setSuccess(true);
          setLoading(false);
        },
      });
      handler.openIframe();
    } catch (err) {
      setLoading(false);
      console.error("Paystack error:", err);
      alert("Payment error: " + err.message);
    }
  };

  const OrderSummary = () => (
    <div
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        padding: 24,
        marginBottom: 32,
      }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "9px 0",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 12,
            color: "rgba(240,236,228,0.55)",
          }}
        >
          <span>
            {item.name} × {item.qty}
          </span>
          <span>₦{(item.price * item.qty).toLocaleString()}</span>
        </div>
      ))}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 12,
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 22,
          fontWeight: 300,
          color: "#f0ece4",
        }}
      >
        <span>Total</span>
        <span style={{ color: "#d4913f" }}>₦{total.toLocaleString()}</span>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        background: "#080808",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 40px",
        overflowY: "auto",
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: "fixed",
          top: 32,
          right: 32,
          width: 44,
          height: 44,
          background: "none",
          border: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "none",
          zIndex: 10,
          transition: "border-color 0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.22)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
        }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(240,236,228,0.5)"
          strokeWidth="1.5"
          strokeLinecap="square"
        >
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>

      <div style={{ width: "100%", maxWidth: 580 }}>
        <AnimatePresence mode="wait">
          {success ? (
            <SuccessScreen key="success" orderId={orderId} onClose={onClose} />
          ) : (
            <motion.div
              key="checkout"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            >
              {/* Progress bar */}
              <div style={{ display: "flex", gap: 0, marginBottom: 64 }}>
                {STEPS.map((s, i) => (
                  <div
                    key={s}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      position: "relative",
                    }}
                  >
                    {i < STEPS.length - 1 && (
                      <div
                        style={{
                          position: "absolute",
                          top: 5,
                          left: "50%",
                          width: "100%",
                          height: 1,
                          background:
                            i + 1 < step ? "#c47a2e" : "rgba(255,255,255,0.1)",
                          transition: "background 0.5s",
                        }}
                      />
                    )}
                    <div
                      style={{
                        width: 10,
                        height: 10,
                        background:
                          i + 1 <= step ? "#c47a2e" : "rgba(255,255,255,0.15)",
                        borderRadius: "50%",
                        margin: "0 auto 10px",
                        position: "relative",
                        zIndex: 1,
                        transition: "background 0.4s",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: 9,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color:
                          i + 1 === step ? "#c47a2e" : "rgba(240,236,228,0.25)",
                        transition: "color 0.4s",
                      }}
                    >
                      {s}
                    </span>
                  </div>
                ))}
              </div>

              {/* Step content */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <StepMotion key="s1">
                    <StepLabel>Step 1 of 3</StepLabel>
                    <StepTitle>Your Details</StepTitle>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 28,
                      }}
                    >
                      <LuxuryInput
                        label="First Name"
                        value={form.firstName}
                        onChange={set("firstName")}
                      />
                      <LuxuryInput
                        label="Last Name"
                        value={form.lastName}
                        onChange={set("lastName")}
                      />
                    </div>
                    <LuxuryInput
                      label="Email Address"
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                    />
                    <LuxuryInput
                      label="Phone Number"
                      type="tel"
                      value={form.phone}
                      onChange={set("phone")}
                    />
                    <CheckoutBtn onClick={() => setStep(2)}>
                      Continue
                    </CheckoutBtn>
                  </StepMotion>
                )}

                {step === 2 && (
                  <StepMotion key="s2">
                    <StepLabel>Step 2 of 3</StepLabel>
                    <StepTitle>Delivery</StepTitle>
                    <LuxuryInput
                      label="Street Address"
                      value={form.address}
                      onChange={set("address")}
                    />
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 28,
                      }}
                    >
                      <LuxuryInput
                        label="City"
                        value={form.city}
                        onChange={set("city")}
                      />
                      <LuxuryInput
                        label="State"
                        value={form.state}
                        onChange={set("state")}
                      />
                    </div>
                    <OrderSummary />
                    <CheckoutBtn onClick={() => setStep(3)}>
                      Continue to Payment
                    </CheckoutBtn>
                  </StepMotion>
                )}

                {step === 3 && (
                  <StepMotion key="s3">
                    <StepLabel>Step 3 of 3</StepLabel>
                    <StepTitle>Payment</StepTitle>
                    <OrderSummary />
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: 11,
                        color: "rgba(240,236,228,0.35)",
                        lineHeight: 2,
                        marginBottom: 32,
                        letterSpacing: "0.05em",
                      }}
                    >
                      Secure payment processed by Paystack. Your card details
                      are encrypted and never stored on our servers.
                    </p>

                    {!paystackReady && (
                      <p
                        style={{
                          fontFamily: "'Montserrat', sans-serif",
                          fontSize: 10,
                          color: "#c47a2e",
                          letterSpacing: "0.15em",
                          marginBottom: 16,
                          textAlign: "center",
                        }}
                      >
                        Loading payment gateway...
                      </p>
                    )}

                    <CheckoutBtn onClick={initiatePaystack} disabled={loading}>
                      {loading
                        ? "Connecting..."
                        : "Pay Now — ₦" + total.toLocaleString()}
                    </CheckoutBtn>
                  </StepMotion>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function StepMotion({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}
    >
      {children}
    </motion.div>
  );
}

function StepLabel({ children }) {
  return (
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
      {children}
    </p>
  );
}

function StepTitle({ children }) {
  return (
    <h2
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 42,
        fontWeight: 300,
        color: "#f0ece4",
        marginBottom: 44,
      }}
    >
      {children}
    </h2>
  );
}

function LuxuryInput({ label, type = "text", value, onChange }) {
  return (
    <div style={{ position: "relative", marginBottom: 28 }}>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        style={{
          width: "100%",
          background: "none",
          border: "none",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
          color: "#f0ece4",
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 13,
          fontWeight: 300,
          letterSpacing: "0.06em",
          padding: "12px 0",
          outline: "none",
          cursor: "none",
          transition: "border-color 0.3s",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = "#c47a2e";
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "rgba(255,255,255,0.12)";
        }}
      />
      <label
        style={{
          position: "absolute",
          top: 12,
          left: 0,
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 10,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "rgba(240,236,228,0.3)",
          pointerEvents: "none",
          transition: "top 0.3s, font-size 0.3s, color 0.3s",
        }}
      >
        {label}
      </label>
    </div>
  );
}

function CheckoutBtn({ children, onClick, disabled }) {
  return (
    <motion.button
      whileHover={!disabled ? { background: "#d4913f" } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        marginTop: 8,
        background: disabled ? "rgba(196,122,46,0.4)" : "#c47a2e",
        border: "none",
        color: "#080808",
        fontFamily: "'Montserrat', sans-serif",
        fontSize: 10,
        fontWeight: 500,
        letterSpacing: "0.26em",
        textTransform: "uppercase",
        padding: 16,
        cursor: disabled ? "not-allowed" : "none",
        transition: "background 0.3s",
      }}
    >
      {children}
    </motion.button>
  );
}

function SuccessScreen({ orderId, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "60px 0",
      }}
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        style={{
          width: 72,
          height: 72,
          border: "1px solid #c47a2e",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 40,
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#c47a2e"
          strokeWidth="1.5"
          strokeLinecap="square"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </motion.div>

      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 52,
          fontWeight: 300,
          color: "#f0ece4",
          marginBottom: 16,
        }}
      >
        Order Confirmed
      </h2>

      <p
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 12,
          letterSpacing: "0.1em",
          color: "rgba(240,236,228,0.5)",
          lineHeight: 2.2,
          marginBottom: 44,
          maxWidth: 380,
        }}
      >
        Your curated pieces are being prepared.
        <br />
        We will contact you within 24 hours to arrange delivery.
      </p>

      <p
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 9,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "rgba(240,236,228,0.25)",
          marginBottom: 8,
        }}
      >
        Order Reference
      </p>

      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 24,
          color: "#d4913f",
          letterSpacing: "0.12em",
          marginBottom: 52,
        }}
      >
        {orderId}
      </p>

      <button
        onClick={onClose}
        style={{
          background: "#c47a2e",
          border: "none",
          color: "#080808",
          padding: "15px 48px",
          fontFamily: "'Montserrat', sans-serif",
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: "0.26em",
          textTransform: "uppercase",
          cursor: "none",
          transition: "background 0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "#d4913f";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "#c47a2e";
        }}
      >
        Continue Exploring
      </button>
    </motion.div>
  );
}
