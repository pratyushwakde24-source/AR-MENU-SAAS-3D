'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Eye, 
  Box,
  Image as ImageIcon,
  Filter,
  UtensilsCrossed
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { formatPrice } from '@/lib/utils';

const ITEMS = [
  { id: '1', name: 'Wagyu Burger', price: 24, category: 'Main', status: 'Active', ar: true, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=300' },
  { id: '2', name: 'Truffle Fries', price: 12, category: 'Sides', status: 'Active', ar: false, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=300' },
  { id: '3', name: 'Garden Salad', price: 16, category: 'Salads', status: 'Out of Stock', ar: true, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=300' },
  { id: '4', name: 'Lava Cake', price: 10, category: 'Dessert', status: 'Active', ar: true, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=300' },
];

export default function MenuManagement() {
  const [search, setSearch] = useState('');

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in">
        {/* Actions Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-white transition-colors" />
            <input 
              type="text" 
              placeholder="Search dishes, categories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900 border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 border border-white/5 rounded-2xl text-zinc-400 font-bold hover:bg-white/5 transition-all">
              <Filter className="w-5 h-5" /> Filter
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white text-black rounded-2xl font-bold hover:bg-zinc-200 transition-all shadow-xl shadow-white/5">
              <Plus className="w-5 h-5" /> Add New Item
            </button>
          </div>
        </div>

        {/* Categories Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
          {['All Items', 'Starters', 'Main Course', 'Desserts', 'Drinks'].map((cat, i) => (
            <button 
              key={cat}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                i === 0 ? 'bg-blue-600 text-white' : 'bg-white/5 text-zinc-500 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Items Table/Grid */}
        <div className="grid grid-cols-1 gap-4">
          {ITEMS.map((item) => (
            <div key={item.id} className="p-4 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-white/10 transition-all flex items-center gap-6 group">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  {item.ar && (
                    <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider">
                      <Box className="w-3 h-3" /> AR Ready
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1.5"><Filter className="w-3 h-3" /> {item.category}</span>
                  <span className={`flex items-center gap-1.5 ${item.status === 'Active' ? 'text-emerald-500' : 'text-amber-500'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'Active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="text-right px-4 hidden md:block">
                <span className="text-xl font-bold">{formatPrice(item.price)}</span>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold mt-1">Base Price</p>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-3 rounded-xl bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                  <Eye className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-xl bg-white/5 text-zinc-400 hover:text-blue-400 hover:bg-blue-400/5 transition-all">
                  <Edit2 className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-xl bg-white/5 text-zinc-400 hover:text-red-400 hover:bg-red-400/5 transition-all">
                  <Trash2 className="w-5 h-5" />
                </button>
                <button className="p-3 rounded-xl bg-white/5 text-zinc-400 hover:text-white transition-all">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State Mock */}
        {ITEMS.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center mb-6">
              <UtensilsCrossed className="w-10 h-10 text-zinc-700" />
            </div>
            <h3 className="text-xl font-bold mb-2">No menu items yet</h3>
            <p className="text-zinc-500 max-w-sm mb-8">Start by adding your first dish. You can upload images and 3D models for AR visualization.</p>
            <button className="px-8 py-4 bg-white text-black rounded-2xl font-black hover:scale-105 transition-all">
              Add Your First Item
            </button>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
