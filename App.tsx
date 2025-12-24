
import React, { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import ProductDetail from './components/ProductDetail';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import OrderSuccess from './components/OrderSuccess';
import AIShopper from './components/AIShopper';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AIDiscovery from './components/AIDiscovery';
import Inventory from './components/Inventory';
import StoreSettings from './components/StoreSettings';
import { Product, CartItem, Order, StoreView, ShopifyConfig } from './types';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'sport-1',
    title: 'Carbon-Grip Dumbbells',
    description: 'Aerospace-grade carbon finish for superior anti-slip performance. Each unit is calibrated for precise balance during rapid movements.',
    price: 249.00,
    category: 'WEIGHTS',
    imageUrl: 'https://images.unsplash.com/photo-1583454110551-21f2fa2adfcd?auto=format&fit=crop&q=80&w=800',
    tags: ['Training', 'Weights'],
    sizes: ['15', '25', '35', '50'],
    rating: 4.9,
    reviews: 242
  },
  {
    id: 'sport-2',
    title: 'Neural Running Shoes',
    description: 'Adaptive foam technology that responds to your stride velocity. The woven upper provides a second-skin feel while maintaining structural rigidity.',
    price: 185.00,
    category: 'FOOTWEAR',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    tags: ['Speed', 'Elite'],
    sizes: ['8', '8.5', '9', '9.5', '10', '11', '12'],
    rating: 4.8,
    reviews: 1105
  },
  {
    id: 'sport-3',
    title: 'Titanium Speed Racket',
    description: 'Ultra-lightweight frame with reinforced titanium mesh. Engineered for high-frequency swings and explosive energy return upon contact.',
    price: 320.00,
    category: 'COURT',
    imageUrl: 'https://images.unsplash.com/photo-1622279457486-62dcc4a4977b?auto=format&fit=crop&q=80&w=800',
    tags: ['Tennis', 'Pro'],
    sizes: ['Standard', 'Extended Grip'],
    rating: 5.0,
    reviews: 84
  },
  {
    id: 'sport-4',
    title: 'Aero-Willow Pro Bat',
    description: 'Grade 1 English Willow with a pressurized sweet spot for peak velocity. Features a multi-layered carbon fiber handle for zero-vibration power delivery.',
    price: 550.00,
    category: 'CRICKET',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800',
    tags: ['Power', 'Willow'],
    sizes: ['Short Handle', 'Long Handle'],
    rating: 4.9,
    reviews: 156
  },
  {
    id: 'sport-5',
    title: 'Volt-Lite Racket Set',
    description: 'Nano-carbon frame construction weighing only 72g. Tension-locked at 32lbs for clinical overhead smash precision. Includes 6 aero-grade shuttlecocks.',
    price: 215.00,
    category: 'BADMINTON',
    imageUrl: 'https://images.unsplash.com/photo-1626225967045-2c390f055088?auto=format&fit=crop&q=80&w=800',
    tags: ['Speed', 'Smash'],
    sizes: ['Standard Set', 'Pro Bundle'],
    rating: 4.7,
    reviews: 89
  },
  {
    id: 'sport-6',
    title: 'Onyx-Core Baseball Bat',
    description: 'Composite barrel with an oversized sweet spot. Engineered using high-density resin to maximize exit velocity while maintaining a lightweight swing feel.',
    price: 395.00,
    category: 'BASEBALL',
    imageUrl: 'https://images.unsplash.com/photo-1593787406536-3676a152d9cb?auto=format&fit=crop&q=80&w=800',
    tags: ['HomeRun', 'Composite'],
    sizes: ['31 inch', '32 inch', '33 inch'],
    rating: 4.8,
    reviews: 312
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<StoreView | 'admin'>('home');
  const [adminSubView, setAdminSubView] = useState('dashboard');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [inventory, setInventory] = useState<Product[]>(INITIAL_PRODUCTS);
  const [shopifyConfig, setShopifyConfig] = useState<ShopifyConfig>({
    storeUrl: 'mock',
    accessToken: '',
    isConnected: false
  });

  useEffect(() => {
    const savedCart = localStorage.getItem('elitesport_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  const updateCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('elitesport_cart', JSON.stringify(newCart));
  };

  const addToCart = (product: Product, size?: string) => {
    const existing = cart.find(item => item.id === product.id && item.selectedSize === size);
    
    if (existing) {
      updateCart(cart.map(item => (item.id === product.id && item.selectedSize === size) ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      updateCart([...cart, { ...product, quantity: 1, selectedSize: size }]);
    }
    setIsCartOpen(true);
  };

  const openProductDetail = (product: Product) => {
    setSelectedProduct(product);
    setView('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen selection:bg-[#ff4d00]/30 selection:text-white flex flex-col">
      {view !== 'admin' && (
        <Navbar 
          cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
          onCartClick={() => setIsCartOpen(true)}
          onLogoClick={() => { setView('home'); setSelectedProduct(null); }}
          onAdminClick={() => setView('admin')}
        />
      )}

      <div className={`flex flex-1 ${view === 'admin' ? '' : 'pt-20'}`}>
        {view === 'admin' && (
          <Sidebar activeView={adminSubView} setActiveView={setAdminSubView} onExit={() => setView('home')} />
        )}

        <main className={`flex-1 transition-all duration-500 ${view === 'admin' ? 'bg-[#050505]' : ''}`}>
          {view === 'home' && (
            <div className="reveal">
              <Hero onQuickAdd={(id) => {
                const product = inventory.find(p => p.id === id) || inventory[0];
                if (product) openProductDetail(product);
              }} />
              <ProductGrid 
                products={inventory} 
                onAddToCart={addToCart} 
                onViewDetails={openProductDetail}
              />
            </div>
          )}

          {view === 'product' && selectedProduct && (
            <ProductDetail 
              product={selectedProduct} 
              onBack={() => setView('home')} 
              onAddToCart={addToCart} 
            />
          )}

          {view === 'checkout' && (
            <Checkout cart={cart} onComplete={(order) => { setLastOrder(order); updateCart([]); setView('success'); }} onBack={() => setView('home')} />
          )}

          {view === 'success' && lastOrder && (
            <OrderSuccess order={lastOrder} onContinue={() => setView('home')} />
          )}

          {view === 'admin' && (
            <div className="min-h-full">
              {adminSubView === 'dashboard' && <Dashboard inventory={inventory} />}
              {adminSubView === 'discover' && <AIDiscovery shopifyConfig={shopifyConfig} onPublishSuccess={(p) => setInventory([p, ...inventory])} />}
              {adminSubView === 'inventory' && <Inventory items={inventory} />}
              {adminSubView === 'settings' && <StoreSettings config={shopifyConfig} setConfig={setShopifyConfig} />}
            </div>
          )}
        </main>
      </div>

      {view !== 'admin' && (
        <footer className="py-12 border-t border-zinc-900 bg-black">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-2">
                <Zap className="text-[#ff4d00]" size={20} fill="#ff4d00" />
                <span className="text-xl font-black font-sport uppercase tracking-tighter">ELITESPORT</span>
              </div>
              <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest">
                &copy; 2025 ELITE PERFORMANCE LTD.
              </p>
              <div className="flex gap-8 text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">
                <a href="#" className="hover:text-white">Privacy</a>
                <a href="#" className="hover:text-white">Terms</a>
                <a href="#" className="hover:text-white">Contact</a>
              </div>
            </div>
          </div>
        </footer>
      )}

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={(id, q) => updateCart(q <= 0 ? cart.filter(i => i.id !== id) : cart.map(i => i.id === id ? { ...i, quantity: q } : i))}
        onCheckout={() => { setIsCartOpen(false); setView('checkout'); }}
      />

      {view !== 'admin' && <AIShopper products={inventory} />}
    </div>
  );
};

export default App;
