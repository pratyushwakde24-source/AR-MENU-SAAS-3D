import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  ArrowUpRight, 
  ArrowDownRight,
  ChevronDown
} from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8 animate-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">Business Analytics</h2>
            <p className="text-zinc-500 text-sm">Deep dive into your restaurant performance</p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-white/5 rounded-2xl text-zinc-400 font-bold hover:text-white transition-all">
            Last 30 Days <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* Overview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-[2.5rem] bg-zinc-900/50 border border-white/5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest">Total Revenue</span>
              <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-lg">
                <ArrowUpRight className="w-3 h-3" /> 12%
              </div>
            </div>
            <h3 className="text-4xl font-black mb-1">{formatPrice(12450)}</h3>
            <p className="text-zinc-500 text-sm">Maintained steady growth this month</p>
          </div>
          
          <div className="p-8 rounded-[2.5rem] bg-zinc-900/50 border border-white/5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest">AR Interactivity</span>
              <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-lg">
                <ArrowUpRight className="w-3 h-3" /> 45%
              </div>
            </div>
            <h3 className="text-4xl font-black mb-1">82%</h3>
            <p className="text-zinc-500 text-sm">Customers loved the AR 3D views</p>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-zinc-900/50 border border-white/5">
            <div className="flex items-center justify-between mb-4">
              <span className="text-zinc-500 text-sm font-bold uppercase tracking-widest">Conv. Rate</span>
              <div className="flex items-center gap-1 text-red-500 text-xs font-bold bg-red-500/10 px-2 py-1 rounded-lg">
                <ArrowDownRight className="w-3 h-3" /> 2%
              </div>
            </div>
            <h3 className="text-4xl font-black mb-1">24.5%</h3>
            <p className="text-zinc-500 text-sm">View-to-order ratio slightly down</p>
          </div>
        </div>

        {/* Placeholder Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="h-[400px] p-8 rounded-[3rem] bg-zinc-900/50 border border-white/5 flex flex-col items-center justify-center text-center">
             <BarChart3 className="w-16 h-16 text-zinc-800 mb-6" />
             <h4 className="text-xl font-bold mb-2">Revenue Growth</h4>
             <p className="text-zinc-500 max-w-xs">Connecting to your data source to visualize sales trends...</p>
          </div>
          <div className="h-[400px] p-8 rounded-[3rem] bg-zinc-900/50 border border-white/5 flex flex-col items-center justify-center text-center">
             <PieChart className="w-16 h-16 text-zinc-800 mb-6" />
             <h4 className="text-xl font-bold mb-2">Popular Categories</h4>
             <p className="text-zinc-500 max-w-xs">Analyzing item interactivity to find your best sellers...</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
