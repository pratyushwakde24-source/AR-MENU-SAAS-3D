'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  UtensilsCrossed, 
  Mail, 
  Lock, 
  User, 
  Store, 
  ChevronRight 
} from 'lucide-react';

export default function SignupPage() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-zinc-900 via-black to-black">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-flex items-center gap-3 mb-6 group">
            <div className="p-3 bg-white rounded-2xl group-hover:rotate-12 transition-transform">
              <UtensilsCrossed className="w-8 h-8 text-black" />
            </div>
            <span className="text-3xl font-black tracking-tight text-white">AR Menu</span>
          </Link>
          <h1 className="text-2xl font-bold text-white mb-2">Create Your Restaurant</h1>
          <p className="text-zinc-500">Step {step} of 2 • Basic Information</p>
        </div>

        <div className="p-10 rounded-[3rem] bg-zinc-900/50 border border-white/5 backdrop-blur-xl shadow-2xl">
          <form className="space-y-6">
            {step === 1 ? (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-400 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-400 ml-1">Work Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                    <input 
                      type="email" 
                      placeholder="john@restaurant.com"
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-400 ml-1">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                    <input 
                      type="password" 
                      placeholder="••••••••"
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                </div>

                <button 
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full py-4 bg-white text-black rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-zinc-200 active:scale-95 transition-all shadow-xl"
                >
                  Continue <ChevronRight className="w-5 h-5" />
                </button>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-400 ml-1">Restaurant Name</label>
                  <div className="relative">
                    <Store className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                    <input 
                      type="text" 
                      placeholder="The Golden Spoon"
                      className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-400 ml-1">Cuisine Type</label>
                  <select className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none">
                    <option className="bg-zinc-900">Italian</option>
                    <option className="bg-zinc-900">American</option>
                    <option className="bg-zinc-900">Japanese</option>
                    <option className="bg-zinc-900">Mexican</option>
                    <option className="bg-zinc-900">Other</option>
                  </select>
                </div>

                <div className="flex gap-4">
                   <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 bg-white/5 text-white border border-white/5 rounded-2xl font-black hover:bg-white/10 active:scale-95 transition-all"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    className="flex-[2] py-4 bg-blue-600 text-white rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-500 active:scale-95 transition-all shadow-xl shadow-blue-600/20"
                  >
                    Complete Setup <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </form>
        </div>

        <p className="text-center mt-8 text-zinc-500 text-sm">
          Already have an account? <Link href="/login" className="text-white font-bold hover:text-blue-400">Log In</Link>
        </p>
      </motion.div>
    </div>
  );
}
