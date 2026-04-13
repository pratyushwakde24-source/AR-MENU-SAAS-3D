'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Minus, 
  ShoppingCart, 
  Box, 
  ChevronLeft,
  Search,
  UtensilsCrossed
} from 'lucide-react';
import { ARViewer } from '@/components/ar/ARViewer';
import { cn, formatPrice } from '@/lib/utils';

// Mock Data
const MENU_ITEMS = [
  {
    id: '1',
    name: 'Wagyu Truffle Burger',
    description: 'Premium Wagyu beef, black truffle aioli, aged cheddar, and caramelized onions on a toasted brioche bun.',
    price: 24,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    modelUrl: 'https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/burger/model.gltf',
    category: 'Burgers'
  },
  {
    id: '2',
    name: 'Atlantic Salmon Bowl',
    description: 'Pan-seared salmon served with quinoa, roasted vegetables, and a lemon-herb vinaigrette.',
    price: 22,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800',
    modelUrl: null,
    category: 'Healthy'
  },
  {
    id: '3',
    name: 'Wild Mushroom Pasta',
    description: 'Handmade pappardelle with wild mushrooms, garlic, and a creamy parmesan sauce.',
    price: 19,
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800',
    modelUrl: null,
    category: 'Pasta'
  }
];

export default function RestaurantMenu() {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Burgers', 'Pasta', 'Healthy', 'Drinks'];

  const addToCart = (id: string) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) newCart[id]--;
      else delete newCart[id];
      return newCart;
    });
  };

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2 bg-white/5 rounded-full">
              <ChevronLeft className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Bistro Paradise</h1>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Table 12</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-3 rounded-full bg-white/5 text-white">
              <Search className="w-5 h-5" />
            </button>
            <div className="relative">
              <button className="p-3 rounded-full bg-white text-black active:scale-90 transition-transform">
                <ShoppingCart className="w-5 h-5" />
              </button>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="pt-24 pb-32 container mx-auto px-6">
        {/* Banner */}
        <div className="relative h-48 rounded-[2.5rem] overflow-hidden mb-10 group">
          <Image 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200" 
            alt="Bistro Paradise"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white p-3 shadow-2xl">
                <UtensilsCrossed className="w-full h-full text-black" />
              </div>
              <div className="mb-1">
                <h3 className="text-xl font-bold">Bistro Paradise</h3>
                <p className="text-sm text-zinc-300">Modern Cuisines • Open until 11pm</p>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex items-center gap-3 overflow-x-auto pb-8 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-3 rounded-full text-sm font-bold whitespace-nowrap transition-all",
                activeCategory === cat 
                  ? "bg-white text-black shadow-lg shadow-white/5" 
                  : "bg-white/5 text-zinc-400 hover:bg-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MENU_ITEMS.filter(item => activeCategory === 'All' || item.category === activeCategory).map((item) => (
            <motion.div
              layout
              key={item.id}
              className="p-4 rounded-[2.25rem] bg-zinc-900/50 border border-white/5 flex gap-5 group hover:border-white/10 transition-colors"
            >
              <div className="relative w-32 h-32 rounded-3xl overflow-hidden shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
                {item.modelUrl && (
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedItem(item);
                    }}
                    className="absolute top-2 right-2 p-2 bg-blue-600/90 text-white rounded-xl backdrop-blur-md shadow-lg active:scale-90 transition-transform"
                  >
                    <Box className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="flex flex-col justify-between py-1 flex-1">
                <div>
                  <h4 className="font-bold text-lg mb-1 group-hover:text-blue-400 transition-colors">{item.name}</h4>
                  <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xl font-bold tracking-tight">{formatPrice(item.price)}</span>
                  <div className="flex items-center gap-3">
                    {cart[item.id] > 0 ? (
                      <div className="flex items-center gap-4 px-2 py-1 bg-white/5 rounded-full border border-white/5">
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 rounded-full bg-white/5 hover:bg-white/10"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-sm font-bold w-4 text-center">{cart[item.id]}</span>
                        <button 
                          onClick={() => addToCart(item.id)}
                          className="p-1.5 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => addToCart(item.id)}
                        className="p-3 rounded-2xl bg-white text-black hover:scale-105 active:scale-90 transition-all shadow-xl shadow-white/5"
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Cart Summary (Float) */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-8 inset-x-6 z-40"
          >
            <div className="container mx-auto max-w-lg p-5 rounded-[2rem] bg-white text-black shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Your Order</span>
                <span className="text-xl font-black">{cartCount} Items</span>
              </div>
              <button className="px-8 py-4 bg-black text-white rounded-2xl font-black flex items-center gap-3 hover:scale-105 active:scale-95 transition-all">
                Checkout <ShoppingCart className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AR Overlay */}
      <AnimatePresence>
        {selectedItem && (
          <ARViewer 
            modelUrl={selectedItem.modelUrl} 
            itemName={selectedItem.name}
            onClose={() => setSelectedItem(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
