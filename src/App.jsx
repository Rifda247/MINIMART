// src/App.jsx
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Cursor from "./components/Cursor/Cursor";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Manifesto from "./components/Manifesto/Manifesto";
import CategoryExplorer from "./components/CategoryExplorer/CategoryExplorer";
import CollectionOverlay from "./components/CategoryExplorer/CollectionOverlay";
import ProductGrid from "./components/ProductGrid/ProductGrid";
import ProductModal from "./components/ProductModal/ProductModal";
import CartSidebar from "./components/CartSidebar/CartSidebar";
import Checkout from "./components/Checkout/Checkout";
import Footer from "./components/Footer/Footer";

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [activeCollection, setActiveCollection] = useState(null);

  const handleSelectProduct = (product) => {
    // If coming from collection overlay, close it first
    setActiveCollection(null);
    setTimeout(() => setSelectedProduct(product), 100);
  };

  return (
    <>
      <Cursor />
      <Navbar />

      <main>
        <Hero />
        <Manifesto />
        <CategoryExplorer onOpenCollection={setActiveCollection} />
        <ProductGrid onSelectProduct={setSelectedProduct} />
        <Footer />
      </main>

      {/* Collection Overlay — cinematic browse by category */}
      <AnimatePresence>
        {activeCollection && (
          <CollectionOverlay
            category={activeCollection}
            onClose={() => setActiveCollection(null)}
            onSelectProduct={handleSelectProduct}
          />
        )}
      </AnimatePresence>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <CartSidebar onCheckout={() => setShowCheckout(true)} />

      {/* Checkout Flow */}
      <AnimatePresence>
        {showCheckout && <Checkout onClose={() => setShowCheckout(false)} />}
      </AnimatePresence>
    </>
  );
}
