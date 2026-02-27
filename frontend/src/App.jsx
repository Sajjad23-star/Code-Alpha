import React, { useState } from 'react';
import './index.css';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  React.useEffect(() => {
    fetch('http://localhost:8000/api/products/')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen">
      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[2000] bg-white transition-transform duration-700 ease-in-out flex flex-col items-center justify-center gap-10 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-4xl font-light">×</button>
        <a href="#shop" className="text-4xl font-serif font-bold text-gray-900" onClick={() => setIsMenuOpen(false)}>Shop</a>
        <a href="#collections" className="text-4xl font-serif font-bold text-gray-900" onClick={() => setIsMenuOpen(false)}>Collections</a>
        <a href="#about" className="text-4xl font-serif font-bold text-gray-900" onClick={() => setIsMenuOpen(false)}>Our Story</a>
      </div>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
      />

      <header className="fixed w-full z-[1000] top-0 glass border-b border-gray-100">
        <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
          <div className="text-2xl font-serif font-black tracking-tighter text-accent-gold">LUXE.</div>

          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-widest text-gray-600">
              <a href="#shop" className="hover:text-accent-gold transition-colors">Shop</a>
              <a href="#collections" className="hover:text-accent-gold transition-colors">Collections</a>
              <a href="#about" className="hover:text-accent-gold transition-colors">Heritage</a>
            </div>

            <div className="flex items-center gap-6">
              <button
                onClick={() => setIsCartOpen(true)}
                className="text-xs font-bold uppercase tracking-widest text-gray-900 flex items-center gap-2"
              >
                BAG ({cart.reduce((acc, item) => acc + item.quantity, 0)})
              </button>

              <button
                className="md:hidden text-2xl"
                onClick={() => setIsMenuOpen(true)}
              >
                ☰
              </button>
            </div>
          </div>
        </nav>
      </header>

      <main>
        {/* Luxury Hero Section */}
        <section className="relative h-screen flex items-center overflow-hidden bg-[#F3EFEC]">
          <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="reveal">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.3em] text-accent-gold mb-6">Established 2026</span>
              <h1 className="text-6xl md:text-8xl leading-none mb-8 text-gray-900">
                Purity in <br /><span className="italic font-light">Design.</span>
              </h1>
              <p className="text-lg text-gray-500 max-w-md mb-12 font-light leading-relaxed">
                Meticulously crafted essentials for the uncompromising connoisseur. Discover the art of modern luxury.
              </p>
              <div className="flex gap-6">
                <button className="btn-premium">Shop Now</button>
                <button className="hidden md:block px-10 py-4 font-bold uppercase tracking-widest text-xs border-b border-gray-300 hover:border-accent-gold transition-all">Discover Heritage</button>
              </div>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-1/2 h-full hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
              alt="Luxury Interior"
              className="w-full h-full object-cover grayscale-[0.2] brightness-[1.05]"
            />
          </div>
        </section>

        {/* Product Section */}
        <section id="shop" className="py-32 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-accent-gold block mb-4">Curated Pieces</span>
                <h2 className="text-4xl md:text-5xl text-gray-900">The Series One</h2>
              </div>
              <a href="#all" className="text-xs font-bold uppercase tracking-widest border-b border-gray-900 pb-1 hover:text-accent-gold hover:border-accent-gold transition-all">View Full Series →</a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {loading ? (
                <div className="col-span-full py-20 text-center animate-pulse">
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">Loading Collection...</span>
                </div>
              ) : products.length > 0 ? (
                products.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => addToCart(product)}
                  />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <p className="text-gray-400 font-light">No items found in this series.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
