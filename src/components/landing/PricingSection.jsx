import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Building2 } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small teams getting started with AI-powered ads',
    monthlyPrice: 99,
    yearlyPrice: 79,
    icon: Zap,
    features: [
      'Up to 3 ad accounts',
      'Basic keyword optimization',
      'Weekly account audits',
      'Creative analysis (10/month)',
      'Email support',
      'Basic reporting',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    description: 'For growing agencies managing multiple client accounts',
    monthlyPrice: 299,
    yearlyPrice: 249,
    icon: Sparkles,
    features: [
      'Up to 15 ad accounts',
      'Advanced keyword optimization',
      'Daily account audits',
      'Unlimited creative analysis',
      'Budget reallocation AI',
      'Creative generation',
      'Priority support',
      'Custom reporting',
      'White-label options',
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions for large agencies and brands',
    monthlyPrice: null,
    yearlyPrice: null,
    icon: Building2,
    features: [
      'Unlimited ad accounts',
      'Dedicated AI agents',
      'Real-time optimization',
      'Custom integrations',
      'Dedicated account manager',
      'SLA guarantees',
      'On-premise deployment',
      'Custom training',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function PricingSection() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden" id="pricing">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 mb-6"
          >
            <span className="text-sm font-semibold text-slate-700">Simple Pricing</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight"
          >
            Choose Your Plan
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-slate-600 max-w-xl mx-auto"
          >
            Start free, upgrade when you're ready. All plans include a 14-day trial.
          </motion.p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 inline-flex items-center gap-4 bg-white p-1.5 rounded-full border border-slate-200"
          >
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                !isYearly
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                isYearly
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Yearly
              <span className="px-2 py-0.5 bg-orange-500 text-white text-xs rounded-full">
                -20%
              </span>
            </button>
          </motion.div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-white rounded-3xl p-8 ${
                  plan.popular
                    ? 'border-2 border-orange-500 shadow-xl shadow-orange-500/10'
                    : 'border border-slate-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 bg-orange-500 text-white text-sm font-semibold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  plan.popular ? 'bg-orange-100' : 'bg-slate-100'
                }`}>
                  <Icon className={`w-7 h-7 ${plan.popular ? 'text-orange-600' : 'text-slate-700'}`} />
                </div>

                {/* Plan Info */}
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-600 mb-6">{plan.description}</p>

                {/* Price */}
                <div className="mb-8">
                  {plan.monthlyPrice ? (
                    <>
                      <span className="text-5xl font-black text-slate-900">
                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-slate-500">/month</span>
                      {isYearly && (
                        <div className="text-sm text-slate-400 mt-1">
                          Billed annually
                        </div>
                      )}
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-slate-900">Custom</span>
                  )}
                </div>

                {/* CTA */}
                <button
                  className={`w-full py-3.5 rounded-full font-semibold transition-all duration-300 mb-8 ${
                    plan.popular
                      ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20'
                      : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                  }`}
                >
                  {plan.cta}
                </button>

                {/* Features */}
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'bg-orange-100' : 'bg-slate-100'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.popular ? 'text-orange-600' : 'text-slate-700'}`} />
                      </div>
                      <span className="text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-slate-500">
            <span className="font-semibold text-slate-700">30-day money-back guarantee</span>
            {' '}• No questions asked
          </p>
        </motion.div>
      </div>
    </section>
  );
}