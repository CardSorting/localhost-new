import React from 'react';
import { motion } from 'framer-motion';
import { Search, HelpCircle, MessageCircle, Phone, Mail, ArrowRight } from 'lucide-react';
import { FAQS } from '../constants';
import { FAQItem } from '../components/FAQItem';

export const FAQPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-slate-50">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-emerald-600 font-black uppercase tracking-[0.3em] text-sm mb-6 block">
            Help Center
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-8">
            Common <br />
            <span className="text-emerald-600">Questions</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Find answers to frequently asked questions about our services, process, and how we help local businesses grow.
          </p>
        </motion.div>
      </section>

      {/* Search Bar */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={24} />
          <input
            type="text"
            placeholder="Search for answers..."
            className="w-full bg-white border border-slate-200 rounded-[32px] pl-16 pr-8 py-6 text-lg focus:outline-none focus:border-emerald-500 shadow-xl shadow-slate-200/50 transition-all"
          />
        </div>
      </section>

      {/* FAQ Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-xl font-bold text-slate-900 mb-6 uppercase tracking-widest text-sm">Categories</h3>
            {[
              { name: 'General', count: 5 },
              { name: 'Services', count: 8 },
              { name: 'Pricing', count: 3 },
              { name: 'Process', count: 4 },
              { name: 'Support', count: 2 },
            ].map((cat) => (
              <button
                key={cat.name}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 hover:border-emerald-500 hover:text-emerald-600 transition-all group"
              >
                <span className="font-bold text-slate-600 group-hover:text-emerald-600 transition-colors">{cat.name}</span>
                <span className="bg-slate-100 text-slate-400 px-3 py-1 rounded-full text-xs font-bold group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-all">
                  {cat.count}
                </span>
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="space-y-2">
              {FAQS.map((faq, idx) => (
                <FAQItem key={idx} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Chat Support', desc: 'Get instant answers from our team.', icon: MessageCircle, color: 'bg-blue-500' },
            { title: 'Phone Support', desc: 'Call us directly for urgent help.', icon: Phone, color: 'bg-emerald-500' },
            { title: 'Email Support', desc: 'Send us a detailed message.', icon: Mail, color: 'bg-purple-500' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 text-center group"
            >
              <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-8 mx-auto text-white group-hover:scale-110 transition-transform`}>
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-500 mb-8 text-sm leading-relaxed">{item.desc}</p>
              <button className="text-emerald-600 font-bold flex items-center justify-center hover:text-emerald-700 group/btn">
                Contact Now
                <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
