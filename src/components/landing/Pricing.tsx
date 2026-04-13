'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for small cafes testing the waters.",
    features: [
      { text: "5 AR Dish Models", included: true },
      { text: "Basic QR Menu", included: true },
      { text: "Custom Branding", included: false },
      { text: "POS Integration", included: false },
    ],
    cta: "Get Started",
    highlight: false
  },
  {
    name: "Pro",
    price: "$99",
    description: "For established restaurants scaling their digital presence.",
    features: [
      { text: "50 AR Dish Models", included: true },
      { text: "Full QR Customization", included: true },
      { text: "Advanced Analytics", included: true },
      { text: "Standard POS Sync", included: true },
    ],
    cta: "Join Pro",
    highlight: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for restaurant groups and chains.",
    features: [
      { text: "Unlimited AR Models", included: true },
      { text: "Multi-location Support", included: true },
      { text: "Custom POS API", included: true },
      { text: "24/7 Priority Support", included: true },
    ],
    cta: "Contact Sales",
    highlight: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-zinc-400 text-lg">
            Choose the plan that fits your culinary ambition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`p-10 rounded-[2.5rem] border ${
                plan.highlight 
                  ? 'bg-white border-white' 
                  : 'bg-white/5 border-white/10'
              } flex flex-col`}
            >
              <h3 className={`text-xl font-bold mb-2 ${plan.highlight ? 'text-black' : 'text-white'}`}>
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className={`text-4xl font-bold ${plan.highlight ? 'text-black' : 'text-white'}`}>
                  {plan.price}
                </span>
                {plan.price !== 'Custom' && (
                  <span className={`text-sm ${plan.highlight ? 'text-zinc-500' : 'text-zinc-400'}`}>
                    /month
                  </span>
                )}
              </div>
              <p className={`text-sm mb-8 leading-relaxed ${plan.highlight ? 'text-zinc-600' : 'text-zinc-400'}`}>
                {plan.description}
              </p>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className={`w-5 h-5 ${plan.highlight ? 'text-blue-600' : 'text-blue-400'}`} />
                    ) : (
                      <X className="w-5 h-5 text-zinc-600" />
                    )}
                    <span className={`text-sm ${
                      feature.included 
                        ? (plan.highlight ? 'text-black' : 'text-zinc-200') 
                        : 'text-zinc-500'
                    }`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
                plan.highlight 
                  ? 'bg-black text-white hover:scale-105' 
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
