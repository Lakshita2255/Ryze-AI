import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Palette, 
  PieChart, 
  FileSearch, 
  Layers, 
  Zap,
  ArrowRight 
} from 'lucide-react';

const features = [
  {
    icon: Search,
    title: 'Keyword Optimization',
    description: 'AI continuously analyzes search terms, identifies negatives, and discovers high-intent keywords to maximize conversions.',
    color: 'blue',
    stats: '40% lower CPA',
  },
  {
    icon: Palette,
    title: 'Creative Generation',
    description: 'Generate scroll-stopping ad creatives, headlines, and copy variations optimized for each platform.',
    color: 'purple',
    stats: '2x engagement',
  },
  {
    icon: FileSearch,
    title: 'Creative Analysis',
    description: 'Get instant feedback on CTA strength, visual appeal, and copy effectiveness with actionable improvements.',
    color: 'orange',
    stats: '90% accuracy',
  },
  {
    icon: PieChart,
    title: 'Budget Reallocation',
    description: 'Automatically shift budget to top-performing channels and campaigns in real-time.',
    color: 'green',
    stats: '63% better ROAS',
  },
  {
    icon: Layers,
    title: 'Account Audits',
    description: 'Deep-dive audits covering 15+ dimensions from bidding to placements — in minutes, not days.',
    color: 'cyan',
    stats: '5x faster',
  },
  {
    icon: Zap,
    title: '24/7 Automation',
    description: 'AI agents work around the clock, making micro-optimizations that compound into massive results.',
    color: 'yellow',
    stats: 'Always on',
  },
];

const colorClasses = {
  blue: {
    bg: 'bg-blue-50',
    icon: 'text-blue-600',
    border: 'border-blue-100',
    statBg: 'bg-blue-100',
    statText: 'text-blue-700',
  },
  purple: {
    bg: 'bg-purple-50',
    icon: 'text-purple-600',
    border: 'border-purple-100',
    statBg: 'bg-purple-100',
    statText: 'text-purple-700',
  },
  orange: {
    bg: 'bg-orange-50',
    icon: 'text-orange-600',
    border: 'border-orange-100',
    statBg: 'bg-orange-100',
    statText: 'text-orange-700',
  },
  green: {
    bg: 'bg-green-50',
    icon: 'text-green-600',
    border: 'border-green-100',
    statBg: 'bg-green-100',
    statText: 'text-green-700',
  },
  cyan: {
    bg: 'bg-cyan-50',
    icon: 'text-cyan-600',
    border: 'border-cyan-100',
    statBg: 'bg-cyan-100',
    statText: 'text-cyan-700',
  },
  yellow: {
    bg: 'bg-yellow-50',
    icon: 'text-yellow-600',
    border: 'border-yellow-100',
    statBg: 'bg-yellow-100',
    statText: 'text-yellow-700',
  },
};

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f8fafc_1px,transparent_1px),linear-gradient(to_bottom,#f8fafc_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-full mb-6"
          >
            <Zap className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-semibold text-orange-700">Powerful Features</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight"
          >
            Everything You Need to
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              Scale Your Ads
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto"
          >
            From keyword discovery to budget optimization, our AI agents handle 
            the heavy lifting so you can focus on strategy.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const colors = colorClasses[feature.color];
            const Icon = feature.icon;
            
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className={`h-full p-6 bg-white rounded-2xl border ${colors.border} hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300`}>
                  {/* Icon */}
                  <div className={`w-12 h-12 ${colors.bg} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${colors.icon}`} />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  
                  {/* Stats Badge */}
                  <div className={`inline-flex items-center px-3 py-1.5 ${colors.statBg} rounded-full`}>
                    <span className={`text-sm font-semibold ${colors.statText}`}>
                      {feature.stats}
                    </span>
                  </div>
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
          className="mt-16 text-center"
        >
          <button className="group inline-flex items-center gap-2 text-slate-900 font-semibold hover:text-orange-600 transition-colors">
            Explore all features
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}