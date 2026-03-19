import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, TrendingUp, Users, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LogoIcon } from '../components/LogoIcon';
import { Testimonials } from '../components/Testimonials';
import { CLIENT_LOGOS } from '../constants';

export const HomePage: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 bg-slate-900 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-emerald-600/20 rounded-full blur-[120px]"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              rotate: [0, -90, 0],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-emerald-400/10 rounded-full blur-[100px]"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold mb-8 uppercase tracking-widest"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Local Marketing Experts
              </motion.div>
              
              <h1 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-8">
                GROW YOUR <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">
                  LOCAL BUSINESS
                </span>
              </h1>
              
              <p className="text-xl text-slate-400 mb-10 max-w-lg leading-relaxed">
                We help local businesses dominate their market through data-driven digital strategies and creative excellence.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/contact"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-5 rounded-2xl font-bold text-lg transition-all hover:scale-105 shadow-xl shadow-emerald-600/20 flex items-center justify-center group"
                >
                  Start Growing Now
                  <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/portfolio"
                  className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-5 rounded-2xl font-bold text-lg transition-all border border-slate-700 flex items-center justify-center"
                >
                  View Our Work
                </Link>
              </div>

              <div className="mt-12 flex items-center space-x-8">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-slate-900 overflow-hidden bg-slate-800">
                      <img 
                        src={`https://picsum.photos/seed/user${i}/100/100`} 
                        alt="User" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-white font-bold text-lg">500+ Businesses</div>
                  <div className="text-slate-500 text-sm">Trusted our expertise</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10 bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-[40px] border border-slate-700 shadow-2xl">
                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: 'Growth', value: '+145%', icon: TrendingUp, color: 'text-emerald-500' },
                    { label: 'Leads', value: '12.5k', icon: Users, color: 'text-blue-500' },
                    { label: 'ROI', value: '4.2x', icon: Target, color: 'text-purple-500' },
                    { label: 'Speed', value: '24ms', icon: Zap, color: 'text-amber-500' },
                  ].map((stat, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -5 }}
                      className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800"
                    >
                      <stat.icon className={`${stat.color} w-8 h-8 mb-4`} />
                      <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                      <div className="text-slate-500 text-sm font-bold uppercase tracking-widest">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
              {/* Decorative rings */}
              <div className="absolute -top-10 -right-10 w-40 h-40 border-2 border-emerald-500/20 rounded-full animate-pulse" />
              <div className="absolute -bottom-20 -left-20 w-60 h-60 border-2 border-emerald-500/10 rounded-full animate-pulse delay-700" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Logo Carousel Section */}
      <section className="py-20 bg-white border-y border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-4">
              Trusted by local leaders
            </h2>
          </motion.div>
        </div>
        
        <div className="relative flex overflow-x-hidden">
          <div className="animate-marquee whitespace-nowrap flex items-center">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <div key={idx} className="mx-12 flex items-center space-x-3 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer group">
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                  <LogoIcon name={logo.icon} />
                </div>
                <span className="text-2xl font-black tracking-tighter text-slate-900">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 mb-4">Our Core Expertise</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We provide a full suite of digital marketing services tailored for local business success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Local SEO', desc: 'Dominate local search results and get found by customers in your area.', icon: Target },
              { title: 'Social Media', desc: 'Build a loyal community and engage with your local audience effectively.', icon: Users },
              { title: 'Paid Ads', desc: 'Targeted advertising campaigns that deliver immediate results and high ROI.', icon: TrendingUp },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100"
              >
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
                <Link to="/services" className="text-emerald-600 font-bold flex items-center hover:text-emerald-700">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link 
              to="/services"
              className="inline-flex items-center text-slate-900 font-bold hover:text-emerald-600 transition-colors"
            >
              View all services <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-24 bg-emerald-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 border-8 border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 border-8 border-white rounded-full translate-x-1/3 translate-y-1/3" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
            Ready to take your local business to the next level?
          </h2>
          <p className="text-emerald-50 text-xl mb-12 opacity-90">
            Join 500+ successful businesses who have grown their presence with us.
          </p>
          <Link 
            to="/contact"
            className="bg-white text-emerald-600 px-10 py-5 rounded-2xl font-bold text-xl transition-all hover:scale-105 shadow-2xl flex items-center justify-center mx-auto w-fit group"
          >
            Get Your Free Strategy Session
            <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};
