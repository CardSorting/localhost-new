import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Zap, Heart, CheckCircle2, ArrowRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../constants';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-emerald-600 font-black uppercase tracking-[0.3em] text-sm mb-6 block">
              Our Story
            </span>
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight mb-8">
              Empowering Local <br />
              <span className="text-emerald-600">Communities</span> Through <br />
              Digital Excellence
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-10">
              Founded in 2015, LocalGrowth was born from a simple mission: to bridge the digital divide for local businesses. We believe that every local shop, restaurant, and service provider deserves the same digital firepower as global corporations.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-black text-slate-900 mb-2">10+</div>
                <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-black text-slate-900 mb-2">500+</div>
                <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Clients Served</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://picsum.photos/seed/team-collab/800/800" 
                alt="Our Team" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-100 rounded-full -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-slate-100 rounded-full -z-10 animate-pulse delay-700" />
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-slate-900 py-24 mb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Our Core Values</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              These principles guide every decision we make and every strategy we implement for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Community First', desc: 'We prioritize the growth and well-being of the local communities we serve.', icon: Heart },
              { title: 'Data-Driven', desc: 'Every strategy is backed by solid data and performance metrics.', icon: Target },
              { title: 'Radical Transparency', desc: 'We believe in clear communication and honest reporting at every step.', icon: Zap },
              { title: 'Continuous Innovation', desc: 'We stay ahead of digital trends to keep our clients at the forefront.', icon: Users },
            ].map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 hover:border-emerald-500/50 transition-all group"
              >
                <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-slate-400 leading-relaxed text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-slate-900 mb-4">Meet the Experts</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our diverse team of digital strategists, creatives, and analysts are dedicated to your success.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden mb-6 shadow-xl shadow-slate-200/50">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <p className="text-sm font-medium opacity-90">{member.bio}</p>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
              <p className="text-emerald-600 font-bold uppercase tracking-widest text-xs">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-600 rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-64 h-64 border-8 border-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          </div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Want to join our mission?
            </h2>
            <p className="text-emerald-50 text-xl mb-12 opacity-90 max-w-2xl mx-auto">
              We're always looking for talented individuals who are passionate about local business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-emerald-600 px-10 py-5 rounded-2xl font-bold text-xl transition-all hover:scale-105 shadow-2xl flex items-center justify-center group">
                View Open Positions
                <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-emerald-700/30 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all border border-white/20 hover:bg-emerald-700/50">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
