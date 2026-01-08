import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import FAQSection from '@/components/landing/FAQSection';
import { Check, Zap, Sparkles, Building2, HelpCircle, ArrowRight } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for small teams and solo marketers getting started with AI-powered ads.',
    monthlyPrice: 99,
    yearlyPrice: 79,
    icon: Zap,
    color: 'slate',
    features: [
      { text: 'Up to 3 ad accounts', included: true },
      { text: 'Basic keyword optimization', included: true },
      { text: 'Weekly account audits', included: true },
      { text: 'Creative analysis (10/month)', included: true },
      { text: 'Email support', included: true },
      { text: 'Basic reporting', included: true },
      { text: 'Budget reallocation', included: false },
      { text: 'Creative generation', included: false },
      { text: 'White-label options', included: false },
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    description: 'For growing agencies managing multiple client accounts with advanced needs.',
    monthlyPrice: 299,
    yearlyPrice: 249,
    icon: Sparkles,
    color: 'orange',
    features: [
      { text: 'Up to 15 ad accounts', included: true },
      { text: 'Advanced keyword optimization', included: true },
      { text: 'Daily account audits', included: true },
      { text: 'Unlimited creative analysis', included: true },
      { text: 'Priority support (4hr response)', included: true },
      { text: 'Advanced reporting & insights', included: true },
      { text: 'AI budget reallocation', included: true },
      { text: 'AI creative generation', included: true },
      { text: 'White-label options', included: true },
    ],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions for large agencies, brands, and organizations.',
    monthlyPrice: null,
    yearlyPrice: null,
    icon: Building2,
    color: 'slate',
    features: [
      { text: 'Unlimited ad accounts', included: true },
      { text: 'Dedicated AI agents', included: true },
      { text: 'Real-time optimization', included: true },
      { text: 'Custom integrations & API', included: true },
      { text: 'Dedicated account manager', included: true },
      { text: 'Custom reporting & BI', included: true },
      { text: 'SLA guarantees (99.9%)', included: true },
      { text: 'On-premise deployment option', included: true },
      { text: 'Custom training & onboarding', included: true },
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

const comparisonFeatures = [
  { category: 'Ad Accounts', starter: '3', professional: '15', enterprise: 'Unlimited' },
  { category: 'Keyword Optimization', starter: 'Basic', professional: 'Advanced', enterprise: 'Custom AI' },
  { category: 'Account Audits', starter: 'Weekly', professional: 'Daily', enterprise: 'Real-time' },
  { category: 'Creative Analysis', starter: '10/month', professional: 'Unlimited', enterprise: 'Unlimited' },
  { category: 'Creative Generation', starter: '❌', professional: '✓', enterprise: 'Custom' },
  { category: 'Budget Reallocation', starter: '❌', professional: '✓', enterprise: 'Advanced' },
  { category: 'Support', starter: 'Email', professional: 'Priority (4hr)', enterprise: '24/7 Dedicated' },
  { category: 'White-label', starter: '❌', professional: '✓', enterprise: '✓' },
  { category: 'API Access', starter: '❌', professional: 'Limited', enterprise: 'Full' },
  { category: 'Custom Integrations', starter: '❌', professional: '❌', enterprise: '✓' },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50" />
          
          <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm mb-6"
            >
              <span className="text-sm font-semibold text-slate-700">Transparent Pricing</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl font-black text-slate-900 tracking-tight"
            >
              Simple, Predictable
              <br />
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                Pricing
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-xl text-slate-600 max-w-2xl mx-auto"
            >
              Start free, scale when you're ready. All plans include a 14-day trial with no credit card required.
            </motion.p>

            {/* Billing Toggle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-10 inline-flex items-center gap-4 bg-slate-100 p-1.5 rounded-full"
            >
              <button
                onClick={() => setIsYearly(false)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  !isYearly
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  isYearly
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Yearly
                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                  Save 20%
                </span>
              </button>
            </motion.div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-12 -mt-8">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan, index) => {
                const Icon = plan.icon;
                
                return (
                  <motion.div
                    key={plan.name}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className={`relative bg-white rounded-3xl p-8 ${
                      plan.popular
                        ? 'border-2 border-orange-500 shadow-2xl shadow-orange-500/10 scale-105 z-10'
                        : 'border border-slate-200 shadow-lg'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                        <span className="px-4 py-1.5 bg-orange-500 text-white text-sm font-semibold rounded-full shadow-lg">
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
                    <p className="text-slate-600 text-sm mb-6 h-12">{plan.description}</p>

                    {/* Price */}
                    <div className="mb-8">
                      {plan.monthlyPrice ? (
                        <>
                          <div className="flex items-baseline gap-1">
                            <span className="text-5xl font-black text-slate-900">
                              ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                            </span>
                            <span className="text-slate-500">/month</span>
                          </div>
                          {isYearly && (
                            <div className="text-sm text-slate-400 mt-1">
                              Billed annually (${plan.yearlyPrice * 12}/year)
                            </div>
                          )}
                        </>
                      ) : (
                        <div>
                          <span className="text-4xl font-bold text-slate-900">Custom</span>
                          <div className="text-sm text-slate-400 mt-1">Contact us for pricing</div>
                        </div>
                      )}
                    </div>

                    {/* CTA */}
                    <button
                      className={`w-full py-4 rounded-full font-semibold transition-all duration-300 mb-8 flex items-center justify-center gap-2 ${
                        plan.popular
                          ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20'
                          : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                      }`}
                    >
                      {plan.cta}
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    {/* Features */}
                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature.text} className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                            feature.included
                              ? plan.popular ? 'bg-orange-100' : 'bg-green-100'
                              : 'bg-slate-100'
                          }`}>
                            {feature.included ? (
                              <Check className={`w-3 h-3 ${plan.popular ? 'text-orange-600' : 'text-green-600'}`} />
                            ) : (
                              <span className="w-1.5 h-0.5 bg-slate-300 rounded" />
                            )}
                          </div>
                          <span className={feature.included ? 'text-slate-700' : 'text-slate-400'}>
                            {feature.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Compare Plans</h2>
              <p className="text-slate-600">A detailed breakdown of what's included in each plan</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-lg">
              <div className="grid grid-cols-4 bg-slate-50 border-b border-slate-200">
                <div className="p-4 font-semibold text-slate-900">Feature</div>
                <div className="p-4 font-semibold text-slate-900 text-center">Starter</div>
                <div className="p-4 font-semibold text-orange-600 text-center bg-orange-50">Professional</div>
                <div className="p-4 font-semibold text-slate-900 text-center">Enterprise</div>
              </div>
              {comparisonFeatures.map((row, index) => (
                <div 
                  key={row.category} 
                  className={`grid grid-cols-4 ${index !== comparisonFeatures.length - 1 ? 'border-b border-slate-100' : ''}`}
                >
                  <div className="p-4 text-slate-700 font-medium">{row.category}</div>
                  <div className="p-4 text-slate-600 text-center">{row.starter}</div>
                  <div className="p-4 text-slate-900 text-center bg-orange-50/50 font-medium">{row.professional}</div>
                  <div className="p-4 text-slate-600 text-center">{row.enterprise}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantee Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                30-Day Money-Back Guarantee
              </h3>
              <p className="text-slate-400 max-w-xl mx-auto mb-6">
                Try Ryze risk-free. If you're not completely satisfied within the first 30 days, 
                we'll refund your payment — no questions asked.
              </p>
              <button className="px-8 py-3 bg-white text-slate-900 font-semibold rounded-full hover:bg-slate-100 transition-colors">
                Start Your Free Trial
              </button>
            </div>
          </div>
        </section>

        <FAQSection />
      </main>
      
      <Footer />
    </div>
  );
}