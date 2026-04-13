import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  DollarSign, 
  ArrowUpRight,
  Utensils,
  QrCode,
  BarChart3
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  { label: 'Total Revenue', value: '$12,450', icon: <DollarSign />, trend: '+12.5%', color: 'text-emerald-500' },
  { label: 'Active Orders', value: '45', icon: <ShoppingCart />, trend: '+4 today', color: 'text-blue-500' },
  { label: 'Total Visits', value: '2,840', icon: <Users />, trend: '+18.2%', color: 'text-purple-500' },
  { label: 'Popular Item', value: 'Classic Burger', icon: <Utensils />, trend: 'Top Seller', color: 'text-orange-500' },
];

export default function Dashboard() {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 hover:border-white/10 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-2xl bg-white/5 ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-lg">
                  <ArrowUpRight className="w-3 h-3" /> {stat.trend}
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-zinc-500 text-sm mb-1">{stat.label}</span>
                <span className="text-2xl font-bold">{stat.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Orders Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 p-8 rounded-[2.5rem] bg-zinc-900/50 border border-white/5 overflow-hidden relative">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Recent Orders</h2>
              <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">View All</button>
            </div>
            
            <div className="space-y-4">
              {[1, 2, 3, 4].map((id) => (
                <div key={id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                      T{id + 10}
                    </div>
                    <div>
                      <h4 className="font-medium">Table {id + 10}</h4>
                      <p className="text-xs text-zinc-500">4 items • 5 mins ago</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-bold text-sm">$42.00</span>
                    <span className="text-[10px] uppercase tracking-wider text-amber-500 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full">
                      Preparing
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-zinc-900/50 border border-white/5">
            <h2 className="text-xl font-bold mb-8">Quick Actions</h2>
            <div className="flex flex-col gap-3">
              <button className="flex items-center gap-3 p-4 rounded-2xl bg-blue-500 text-white font-bold hover:scale-[1.02] transition-all justify-center">
                <Utensils className="w-5 h-5" /> Add Menu Item
              </button>
              <button className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 text-white font-bold hover:bg-white/10 transition-all justify-center">
                <QrCode className="w-5 h-5" /> Generate QR Table
              </button>
              <button className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 text-white font-bold hover:bg-white/10 transition-all justify-center">
                <BarChart3 className="w-5 h-5" /> Export Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
