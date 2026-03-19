import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Zap, Target, Users, TrendingUp, Search, Share2, Mail, PenTool, Smartphone, Globe } from 'lucide-react';
import { SERVICES } from '../constants';
import { IconWrapper } from '../components/IconWrapper';

export const ServicesPage: React.FC = () => {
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
            Our Services
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-8">
            Comprehensive <br />
            <span className="text-emerald-600">Digital Solutions</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We offer a full spectrum of digital marketing services designed to help local businesses thrive in an increasingly competitive online landscape.
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-10 rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-emerald-500/50 transition-all group relative overflow-hidden"
            >
              {/* Decorative background number */}
              <div className="absolute top-8 right-8 text-8xl font-black text-slate-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 select-none">
                0{idx + 1}
              </div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <IconWrapper iconName={service.icon} />
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-4 mb-10">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center text-slate-500 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="w-full bg-slate-50 hover:bg-emerald-600 hover:text-white text-slate-900 px-6 py-4 rounded-2xl font-bold transition-all flex items-center justify-center group/btn">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-slate-900 py-24 mb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Our Proven Process</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We follow a systematic approach to ensure every campaign delivers maximum impact and ROI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'We dive deep into your business goals, audience, and competition.', icon: Search },
              { step: '02', title: 'Strategy', desc: 'We develop a customized roadmap tailored to your specific needs.', icon: Target },
              { step: '03', title: 'Execution', desc: 'Our experts implement the strategy with precision and creativity.', icon: Zap },
              { step: '04', title: 'Optimization', desc: 'We continuously monitor and refine to ensure peak performance.', icon: TrendingUp },
            ].map((item, idx) => (
              <div key={idx} className="relative group">
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-1/4 left-full w-full h-0.5 bg-gradient-to-r from-emerald-500/50 to-transparent z-0 -translate-y-1/2" />
                )}
                <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 relative z-10 hover:border-emerald-500/50 transition-all">
                  <div className="text-emerald-500 font-black text-4xl mb-6 opacity-20 group-hover:opacity-100 transition-opacity">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-black text-slate-900 mb-8">Have questions?</h2>
        <p className="text-slate-600 mb-10">
          Check out our frequently asked questions or reach out to our team for personalized assistance.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20">
            View All FAQs
          </button>
          <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold border border-slate-200 hover:bg-slate-50 transition-all">
            Contact Support
          </button>
        </div>
      </section>
    </div>
  );
};
