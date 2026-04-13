import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { 
  User, 
  Bell, 
  Shield, 
  CreditCard, 
  Store, 
  Smartphone,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const SETTING_SECTIONS = [
  { icon: <Store className="w-5 h-5 text-blue-500" />, title: 'Restaurant Profile', desc: 'Manage your branding, location, and contact info.' },
  { icon: <CreditCard className="w-5 h-5 text-purple-500" />, title: 'Billing & Subscriptions', desc: 'View invoices and upgrade your SaaS plan.' },
  { icon: <User className="w-5 h-5 text-emerald-500" />, title: 'Team Management', desc: 'Invite staff and manage role-based permissions.' },
  { icon: <Bell className="w-5 h-5 text-amber-500" />, title: 'Notifications', desc: 'Configure order alerts and email updates.' },
  { icon: <Smartphone className="w-5 h-5 text-rose-500" />, title: 'Mobile App Settings', desc: 'Customize the AR customer experience.' },
  { icon: <Shield className="w-5 h-5 text-zinc-500" />, title: 'Security', desc: 'Manage passwords and two-factor authentication.' },
];

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl space-y-8 animate-in">
        <div>
          <h2 className="text-2xl font-bold">Settings</h2>
          <p className="text-zinc-500 text-sm">Manage your account and restaurant preferences</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {SETTING_SECTIONS.map((section, i) => (
            <button key={i} className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5 flex items-center justify-between group hover:border-white/10 hover:bg-white/5 transition-all text-left">
              <div className="flex items-center gap-6">
                <div className="p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
                  {section.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{section.title}</h3>
                  <p className="text-sm text-zinc-500">{section.desc}</p>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-zinc-700 group-hover:text-white transition-all group-hover:translate-x-1" />
            </button>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 space-y-4">
           <h4 className="text-sm font-black uppercase tracking-widest text-zinc-500 ml-1">Danger Zone</h4>
           <button className="w-full p-6 rounded-3xl bg-red-500/5 border border-red-500/10 text-red-500 font-bold hover:bg-red-500/10 transition-all text-left">
              Delete Account & Data
           </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
