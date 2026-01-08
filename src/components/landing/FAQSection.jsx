import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How does Ryze AI optimize my ads?',
    answer: 'Ryze uses advanced AI agents that continuously analyze your ad performance across all connected platforms. It identifies underperforming keywords, reallocates budget to top performers, generates optimized ad copy, and provides actionable insights — all automatically or with your approval.',
  },
  {
    question: 'Which ad platforms does Ryze support?',
    answer: 'Ryze currently supports Google Ads, Meta Ads (Facebook & Instagram), LinkedIn Ads, TikTok Ads, Reddit Ads, and Amazon Ads. We\'re constantly adding new platforms based on customer demand.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use enterprise-grade encryption for all data in transit and at rest. We\'re SOC 2 Type II certified and GDPR compliant. Your ad account credentials are secured via OAuth — we never see or store your passwords.',
  },
  {
    question: 'Can I control what the AI does?',
    answer: 'Yes! Ryze offers multiple control modes: Suggestion Mode (AI recommends, you approve), Assisted Mode (AI handles routine tasks, flags major changes), and Auto-Pilot Mode (full automation with guardrails). You choose your comfort level.',
  },
  {
    question: 'How long until I see results?',
    answer: 'Most customers see measurable improvements within the first 2 weeks. On average, our users achieve 63% better ROAS within the first 30 days. Results vary based on account complexity and current optimization level.',
  },
  {
    question: 'Do you offer a free trial?',
    answer: 'Yes! All plans include a 14-day free trial with full access to features. No credit card required to start. If you\'re not satisfied, we also offer a 30-day money-back guarantee after subscribing.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full mb-6"
          >
            <HelpCircle className="w-4 h-4 text-slate-600" />
            <span className="text-sm font-semibold text-slate-700">FAQ</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight"
          >
            Questions? Answers.
          </motion.h2>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all duration-200"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-lg font-semibold text-slate-900">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-200 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center p-8 bg-slate-900 rounded-3xl"
        >
          <h3 className="text-xl font-bold text-white mb-2">Still have questions?</h3>
          <p className="text-slate-400 mb-6">Can't find the answer you're looking for? Our team is here to help.</p>
          <button className="px-6 py-3 bg-white text-slate-900 font-semibold rounded-full hover:bg-slate-100 transition-colors">
            Contact Support
          </button>
        </motion.div>
      </div>
    </section>
  );
}