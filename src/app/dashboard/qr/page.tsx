'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { 
  Plus, 
  Download, 
  ExternalLink, 
  Trash2, 
  QrCode as QrIcon,
  Printer,
  Copy
} from 'lucide-react';
import { cn } from '@/lib/utils';

const TABLES = [
  { id: '1', number: '10', slug: 'bistro-paradise/table-10', scans: 142 },
  { id: '2', number: '11', slug: 'bistro-paradise/table-11', scans: 89 },
  { id: '3', number: '12', slug: 'bistro-paradise/table-12', scans: 256 },
  { id: '4', number: '14', slug: 'bistro-paradise/table-14', scans: 12 },
];

export default function QRManagement() {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in">
        {/* Header Actions */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Table QR Codes</h2>
            <p className="text-zinc-500 text-sm">Manage and download QR codes for your restaurant tables</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white text-black rounded-2xl font-bold hover:bg-zinc-200 transition-all shadow-xl">
            <Plus className="w-5 h-5" /> Add New Table
          </button>
        </div>

        {/* QR Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TABLES.map((table) => (
            <div key={table.id} className="p-8 rounded-[2.5rem] bg-zinc-900/50 border border-white/5 group hover:border-white/10 transition-all">
              <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                  <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">Table Number</span>
                  <span className="text-3xl font-black">{table.number}</span>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center">
                  <QrIcon className="w-10 h-10 text-black px-1" />
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center justify-between text-sm py-2 border-b border-white/5">
                  <span className="text-zinc-500">Unique Scans</span>
                  <span className="font-bold">{table.scans}</span>
                </div>
                <div className="flex items-center justify-between text-sm py-2 cursor-pointer group/link">
                  <span className="text-zinc-500">Menu Link</span>
                  <span className="text-blue-500 font-medium flex items-center gap-1 group-hover/link:underline">
                    View <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-xs font-bold text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                  <Download className="w-4 h-4" /> Download
                </button>
                <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-xs font-bold text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                  <Printer className="w-4 h-4" /> Print
                </button>
                <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-xs font-bold text-zinc-400 hover:text-white hover:bg-white/10 transition-all">
                  <Copy className="w-4 h-4" /> Copy Link
                </button>
                <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-xs font-bold text-zinc-400 hover:text-red-400 hover:bg-red-400/5 transition-all">
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
