'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Menu as MenuIcon, 
  QrCode, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  LogOut,
  UtensilsCrossed
} from 'lucide-react';

interface SidebarItemProps {
  href: string;
  icon: ReactNode;
  label: string;
  active?: boolean;
}

const SidebarItem = ({ href, icon, label, active }: SidebarItemProps) => (
  <Link 
    href={href}
    className={cn(
      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
      active 
        ? "bg-white text-black shadow-lg shadow-white/5" 
        : "text-zinc-500 hover:text-white hover:bg-white/5"
    )}
  >
    <div className={cn(
      "transition-transform group-hover:scale-110",
      active ? "text-black" : "text-zinc-500 group-hover:text-white"
    )}>
      {icon}
    </div>
    <span className="font-medium">{label}</span>
  </Link>
);

export function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const navigation = [
    { href: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { href: '/dashboard/menu', label: 'Menu Management', icon: <MenuIcon className="w-5 h-5" /> },
    { href: '/dashboard/qr', label: 'Table QRs', icon: <QrCode className="w-5 h-5" /> },
    { href: '/dashboard/orders', label: 'Active Orders', icon: <ShoppingCart className="w-5 h-5" /> },
    { href: '/dashboard/analytics', label: 'Analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { href: '/dashboard/settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/5 bg-zinc-950/50 backdrop-blur-xl fixed inset-y-0 hidden lg:block">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-3 mb-10 group">
            <div className="p-2 bg-white rounded-xl group-hover:rotate-12 transition-transform">
              <UtensilsCrossed className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tight">AR Menu</span>
          </Link>

          <nav className="space-y-2">
            {navigation.map((item) => (
              <SidebarItem 
                key={item.href}
                href={item.href}
                icon={item.icon}
                label={item.label}
                active={pathname === item.href}
              />
            ))}
          </nav>
        </div>

        <div className="absolute bottom-8 left-8 right-8">
          <button className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-zinc-500 hover:text-red-400 hover:bg-red-400/5 transition-all group">
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 min-h-screen">
        <header className="h-20 border-b border-white/5 bg-black/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-20">
          <h1 className="text-lg font-bold">
            {navigation.find(n => n.href === pathname)?.label || 'Dashboard'}
          </h1>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end text-right">
              <span className="text-sm font-medium">Bistro Paradise</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest">Pro Plan</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border-2 border-white/10" />
          </div>
        </header>

        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
