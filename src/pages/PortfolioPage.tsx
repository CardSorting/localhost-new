import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink, Search, Filter } from 'lucide-react';
import { PROJECTS } from '../constants';

export const PortfolioPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web Design', 'SEO', 'Social Media', 'Branding', 'PPC'];

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(project => project.category === filter);

  return (
    <div className="pt-32 pb-24 bg-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-emerald-600 font-black uppercase tracking-[0.3em] text-sm mb-6 block">
            Our Portfolio
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-8">
            Success Stories <br />
            <span className="text-emerald-600">Visualized</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Explore our diverse portfolio of successful campaigns and digital transformations for local businesses across various industries.
          </p>
        </motion.div>
      </section>

      {/* Filter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center text-slate-400 mr-4">
            <Filter size={20} className="mr-2" />
            <span className="text-sm font-bold uppercase tracking-widest">Filter By:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                filter === cat 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative bg-white rounded-[40px] overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <button className="w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors">
                        <Search size={20} />
                      </button>
                      <button className="w-12 h-12 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-colors">
                        <ExternalLink size={20} />
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs px-3 py-1 bg-emerald-50 rounded-full">
                      {project.category}
                    </span>
                    <div className="flex items-center text-emerald-500 font-black text-sm">
                      {project.stats}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <button className="flex items-center text-slate-900 font-bold hover:text-emerald-600 transition-colors group/btn">
                    View Project Details
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent" />
          </div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Ready to be our next <br />
              <span className="text-emerald-500">Success Story?</span>
            </h2>
            <p className="text-slate-400 text-xl mb-12 opacity-90 max-w-2xl mx-auto">
              Let's discuss how we can help your business achieve similar or even better results.
            </p>
            <button className="bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all hover:scale-105 shadow-2xl flex items-center justify-center mx-auto group">
              Start Your Project
              <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
