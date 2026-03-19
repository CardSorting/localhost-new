import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User, Clock, Search, Filter } from 'lucide-react';
import { BLOG_POSTS } from '../constants';

export const BlogPage: React.FC = () => {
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
            Our Blog
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-8">
            Insights For <br />
            <span className="text-emerald-600">Local Growth</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Stay ahead of the curve with our latest articles, tips, and strategies for local business success in the digital age.
          </p>
        </motion.div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white rounded-[40px] overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-emerald-500/50 transition-all"
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-emerald-600 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                    {post.category}
                  </span>
                </div>
              </div>
              
              <div className="p-10">
                <div className="flex items-center space-x-6 text-slate-400 text-xs font-bold uppercase tracking-widest mb-6">
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-2 text-emerald-500" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <Clock size={14} className="mr-2 text-emerald-500" />
                    {post.readTime}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-emerald-600 transition-colors leading-tight">
                  {post.title}
                </h3>
                
                <p className="text-slate-500 mb-8 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full overflow-hidden mr-3 border-2 border-slate-100">
                      <img 
                        src={`https://picsum.photos/seed/author${idx}/100/100`} 
                        alt={post.author} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="text-slate-900 font-bold text-sm">{post.author}</span>
                  </div>
                  <button className="text-emerald-600 font-bold flex items-center hover:text-emerald-700 group/btn">
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-500/20 via-transparent to-transparent" />
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Get the latest <br />
              <span className="text-emerald-500">Growth Insights</span>
            </h2>
            <p className="text-slate-400 text-xl mb-12 opacity-90">
              Join 5,000+ local business owners who receive our weekly marketing tips and strategies.
            </p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <button className="bg-emerald-600 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all hover:scale-105 shadow-2xl flex items-center justify-center group">
                Subscribe Now
                <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
            <p className="mt-6 text-slate-500 text-sm">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
