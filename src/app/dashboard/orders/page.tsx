'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  CheckCircle2, 
  Clock, 
  XCircle,
  ChefHat,
  UtensilsCrossed
} from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';

const ORDERS = [
  { 
    id: 'ORD-7241', 
    table: '12', 
    items: ['Wagyu Burger x2', 'Truffle Fries x1'], 
    total: 60, 
    status: 'Preparing', 
    time: '5 mins ago' 
  },
  { 
    id: 'ORD-7242', 
    table: '08', 
    items: ['Garden Salad x1', 'Lava Cake x2'], 
    total: 36, 
    status: 'Pending', 
    time: '2 mins ago' 
  },
  { 
    id: 'ORD-7239', 
    table: '15', 
    items: ['Atlantic Salmon Bowl x1'], 
    total: 22, 
    status: 'Served', 
    time: '25 mins ago' 
  },
  { 
    id: 'ORD-7238', 
    table: '04', 
    items: ['Wild Mushroom Pasta x3', 'Coke x3'], 
    total: 72, 
    status: 'Paid', 
    time: '45 mins ago' 
  },
];

const getStatusStyles = (status: string) => {
  switch (status) {
    case 'Pending': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    case 'Preparing': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    case 'Served': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    case 'Paid': return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20';
    case 'Cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
    default: return 'bg-zinc-500/10 text-zinc-400';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Pending': return <Clock className="w-4 h-4" />;
    case 'Preparing': return <ChefHat className="w-4 h-4" />;
    case 'Served': return <CheckCircle2 className="w-4 h-4" />;
    case 'Paid': return <CheckCircle2 className="w-4 h-4" />;
    case 'Cancelled': return <XCircle className="w-4 h-4" />;
    default: return null;
  }
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in">
        {/* Actions Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-white transition-colors" />
            <input 
              type="text" 
              placeholder="Search by Order ID or Table..."
              className="w-full bg-zinc-900 border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>
          
          <div className="flex items-center gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 border border-white/5 rounded-2xl text-zinc-400 font-bold hover:bg-white/5 transition-all">
              <Filter className="w-5 h-5" /> Filter
            </button>
          </div>
        </div>

        {/* Status Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
          {['All', 'Pending', 'Preparing', 'Served', 'Paid'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-6 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all",
                activeTab === tab 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25" 
                  : "bg-white/5 text-zinc-500 hover:text-white hover:bg-white/10"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        <div className="rounded-[2.5rem] bg-zinc-900/50 border border-white/5 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 bg-white/2">
                  <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-zinc-500">Order ID</th>
                  <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-zinc-500">Table</th>
                  <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-zinc-500">Items</th>
                  <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-zinc-500">Total Price</th>
                  <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-zinc-500">Status</th>
                  <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-zinc-500">Time</th>
                  <th className="px-8 py-5 text-xs font-black uppercase tracking-widest text-zinc-500"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {ORDERS.filter(o => activeTab === 'All' || o.status === activeTab).map((order) => (
                  <tr key={order.id} className="hover:bg-white/2 transition-colors group">
                    <td className="px-8 py-6 font-mono text-sm font-bold">{order.id}</td>
                    <td className="px-8 py-6">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 font-black">
                        {order.table}
                      </div>
                    </td>
                    <td className="px-8 py-6 max-w-xs">
                      <p className="text-sm text-zinc-300 line-clamp-1">{order.items.join(', ')}</p>
                    </td>
                    <td className="px-8 py-6">
                      <span className="font-bold">{formatPrice(order.total)}</span>
                    </td>
                    <td className="px-8 py-6">
                      <div className={cn(
                        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border",
                        getStatusStyles(order.status)
                      )}>
                        {getStatusIcon(order.status)}
                        {order.status}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-xs text-zinc-500 font-medium">{order.time}</td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2.5 rounded-xl bg-white/5 text-zinc-500 hover:text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100">
                          <Eye className="w-5 h-5" />
                        </button>
                        <button className="p-2.5 rounded-xl bg-white/5 text-zinc-500 hover:text-white hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100">
                          <MoreVertical className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Empty State */}
        {ORDERS.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center mb-6">
              <UtensilsCrossed className="w-10 h-10 text-zinc-700" />
            </div>
            <h3 className="text-xl font-bold">No active orders</h3>
            <p className="text-zinc-500 max-w-sm mt-2">New orders from your AR Menu will appear here in real-time.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
