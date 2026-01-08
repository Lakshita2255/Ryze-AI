import React from 'react';
import { motion } from 'framer-motion';
import { Link2, Brain, Rocket, BarChart3 } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Link2,
    title: 'Connect Your Accounts',
    description: 'Link your Google, Meta, LinkedIn, or other ad accounts in seconds with secure OAuth.',
    color: 'blue',
  },
  {
    number: '02',
    icon: Brain,
    title: 'AI Analyzes Everything',
    description: 'Our AI agents audit your account, analyze performance, and identify optimization opportunities.',
    color: 'purple',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Optimizations Applied',
    description: 'Approve AI recommendations or enable auto-pilot to let Ryze optimize continuously.',
    color: 'orange',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Watch Results Grow',
    description: 'Track improvements in real-time with clear dashboards and automated reporting.',
    color: 'green',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-orange-100/30 to-transparent rounded-full pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 mb-6"
          >
            <span className="text-sm font-semibold text-slate-700">How It Works</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight"
          >
            From Setup to Scale
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              in 4 Simple Steps
            </span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative"
              >
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-slate-300 to-slate-200" />
                )}
                
                <div className="relative text-center">
                  {/* Number Badge */}
                  <div className="inline-flex items-center justify-center w-32 h-32 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 mb-6 relative">
                    <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-900 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-white">{step.number}</span>
                    </div>
                    <Icon className="w-12 h-12 text-slate-700" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <button className="group relative px-8 py-4 bg-slate-900 text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/20">
            <span className="relative z-10">Start Your Free Trial</span>
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          <p className="mt-4 text-sm text-slate-500">No credit card required • 14-day free trial</p>
        </motion.div>
      </div>
    </section>
  );
}