// src/components/ProductModal/ProductModal.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCartStore } from '../../store/cartStore'

export default function ProductModal({ product, onClose }) {
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem, openCart } = useCartStore()

  if (!product) return null

  const handleAdd = () => {
    addItem(product, qty)
    setAdded(true)
    setTimeout(() => {
      onClose()
      openCart()
    }, 800)
  }

  return (
    <AnimatePresence>
      <motion.div
        key="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'rgba(8,8,8,0.88)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 40,
        }}
      >
        <motion.div
          key="modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 10 }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          onClick={e => e.stopPropagation()}
          style={{
            width: '100%', maxWidth: 1100,
            background: '#0f0f0f',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            maxHeight: '88vh',
            overflow: 'hidden',
          }}
        >
          {/* Left: Image */}
          <div style={{
            position: 'relative', overflow: 'hidden',
            minHeight: 520,
            backgroundImage: `url(${product.image})`,
            backgroundSize: 'cover', backgroundPosition: 'center',
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(135deg, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.05) 100%)',
            }} />
            {/* Category badge */}
            <div style={{
              position: 'absolute', top: 28, left: 28,
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 9, letterSpacing: '0.28em',
              textTransform: 'uppercase', color: '#c47a2e',
              padding: '8px 14px',
              background: 'rgba(8,8,8,0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(196,122,46,0.3)',
            }}>
              {product.category}
            </div>
          </div>

          {/* Right: Info */}
          <div style={{
            padding: '64px 56px',
            overflowY: 'auto',
            display: 'flex', flexDirection: 'column',
          }}>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(26px, 2.8vw, 40px)',
                fontWeight: 300, lineHeight: 1.15,
                color: '#f0ece4', marginBottom: 14,
              }}
            >
              {product.name}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 30, fontWeight: 300,
                color: '#d4913f', marginBottom: 36,
              }}
            >
              ₦{product.price.toLocaleString()}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 12, fontWeight: 300,
                lineHeight: 2.1, color: 'rgba(240,236,228,0.55)',
                marginBottom: 44,
              }}
            >
              {product.description}
            </motion.p>

            {/* Specs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginBottom: 44 }}
            >
              {product.specs.map(([key, val]) => (
                <div key={key} style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center', padding: '13px 0',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <span style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: 9, letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(240,236,228,0.28)',
                  }}>
                    {key}
                  </span>
                  <span style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: 12, fontWeight: 300,
                    color: 'rgba(240,236,228,0.6)',
                  }}>
                    {val}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Qty + Add */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  style={{
                    width: 36, height: 36, background: 'none',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(240,236,228,0.55)', fontSize: 18,
                    cursor: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'border-color 0.3s, color 0.3s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#c47a2e'; e.currentTarget.style.color = '#f0ece4' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(240,236,228,0.55)' }}
                >
                  −
                </button>
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 22, color: '#f0ece4', minWidth: 32, textAlign: 'center',
                }}>
                  {qty}
                </span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  style={{
                    width: 36, height: 36, background: 'none',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(240,236,228,0.55)', fontSize: 18,
                    cursor: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'border-color 0.3s, color 0.3s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#c47a2e'; e.currentTarget.style.color = '#f0ece4' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(240,236,228,0.55)' }}
                >
                  +
                </button>
                <span style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 10, color: 'rgba(240,236,228,0.3)', letterSpacing: '0.1em',
                }}>
                  units
                </span>
              </div>

              <motion.button
                whileHover={{ backgroundColor: '#d4913f' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAdd}
                style={{
                  width: '100%', background: added ? '#2a7a3b' : '#c47a2e',
                  border: 'none', color: '#080808',
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: 10, fontWeight: 500,
                  letterSpacing: '0.26em', textTransform: 'uppercase',
                  padding: 16, cursor: 'none',
                  transition: 'background 0.4s',
                }}
              >
                {added ? '✓ Added to Collection' : 'Add to Collection'}
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'fixed', top: 28, right: 28,
            width: 44, height: 44,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'none', zIndex: 210,
            transition: 'background 0.3s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.09)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(240,236,228,0.6)" strokeWidth="1.5" strokeLinecap="square">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </motion.div>
    </AnimatePresence>
  )
}
