'use client';

import { motion } from 'framer-motion';
import { Box, QrCode, Zap, PieChart, Smartphone, Layers } from 'lucide-react';

const features = [
  {
    icon: <Box className="w-6 h-6" />,
    title: "AR Visualization",
    description: "Guests scan a QR code and see a photorealistic 3D model of their chosen dish appearing directly on the table."
  },
  {
    icon: <QrCode className="w-6 h-6" />,
    title: "QR Menu System",
    description: "Dynamic menus that update in real-time. No more reprinting paper menus for seasonal changes."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Live Ordering",
    description: "Integration with your POS for seamless one-tap ordering directly from the AR view."
  },
  {
    icon: <PieChart className="w-6 h-6" />,
    title: "Smart Analytics",
    description: "Understand which dishes your customers are interacting with most. Track conversion rates with precision."
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile-First",
    description: "Zero app installation required. Works directly in the mobile browser using WebXR technology."
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Multi-Tenant",
    description: "Robust architecture for restaurant groups and chains with centralized management."
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Crafted for Culinary Excellence
          </h2>
          <p className="text-zinc-400 text-lg">
            Elevate the dining journey with features designed to bridge the gap between imagination and appetite.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
