import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Zap, Target, TrendingUp, Users } from 'lucide-react';
import { CASE_STUDIES } from '../constants';
import { CaseStudyImage } from '../components/CaseStudyImage';
import { CaseStudyModal } from '../components/CaseStudyModal';

export const CaseStudiesPage: React.FC = () => {
  const [selectedStudy, setSelectedStudy] = useState<any>(null);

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
            Deep Dives
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-8">
            Our Impact <br />
            <span className="text-emerald-600">In Detail</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We believe in transparency and measurable results. Explore our in-depth case studies to see how we tackle challenges and deliver exceptional outcomes.
          </p>
        </motion.div>
      </section>

      {/* Case Studies Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="space-y-32">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${idx % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              <div className="w-full lg:w-1/2 aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl relative group">
                <CaseStudyImage 
                  src={study.image} 
                  alt={study.title} 
                  onClick={() => setSelectedStudy(study)} 
                />
              </div>

              <div className="w-full lg:w-1/2 space-y-8">
                <div className="space-y-4">
                  <span className="text-emerald-600 font-black uppercase tracking-[0.3em] text-sm block">
                    {study.category}
                  </span>
                  <h2 className="text-4xl font-black text-slate-900 leading-tight">
                    {study.title}
                  </h2>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {study.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  {study.results.map((result, rIdx) => (
                    <div key={rIdx} className="bg-white p-6 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 group hover:border-emerald-500/50 transition-all">
                      <div className="text-3xl font-black text-emerald-600 mb-1 group-hover:scale-110 transition-transform origin-left">
                        {result.value}
                      </div>
                      <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">
                        {result.label}
                      </div>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => setSelectedStudy(study)}
                  className="bg-slate-900 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold transition-all flex items-center group"
                >
                  View Full Case Study
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Results Section */}
      <section className="bg-slate-900 py-24 mb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Our Track Record</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We consistently deliver high-performance results for our clients across various industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { label: 'Total Growth', value: '250%', icon: TrendingUp, color: 'text-emerald-500' },
              { label: 'Client Retention', value: '98%', icon: Users, color: 'text-blue-500' },
              { label: 'Avg. ROI', value: '5.4x', icon: Target, color: 'text-purple-500' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-800/50 p-12 rounded-[40px] border border-slate-700 text-center group hover:border-emerald-500/50 transition-all"
              >
                <div className={`${stat.color} w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-8 mx-auto group-hover:scale-110 transition-transform`}>
                  <stat.icon size={32} />
                </div>
                <div className="text-5xl font-black text-white mb-2">{stat.value}</div>
                <div className="text-slate-500 font-bold uppercase tracking-widest text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <CaseStudyModal 
        study={selectedStudy} 
        isOpen={!!selectedStudy} 
        onClose={() => setSelectedStudy(null)} 
      />
    </div>
  );
};
