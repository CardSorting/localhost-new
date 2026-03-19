import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';

export const ContactPage: React.FC = () => {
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
            Contact Us
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-tight mb-8">
            Let's Start Your <br />
            <span className="text-emerald-600">Growth Journey</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Ready to grow your local business? Reach out to our team of experts for a personalized strategy session and discover how we can help you achieve your goals.
          </p>
        </motion.div>
      </section>

      {/* Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-3xl font-black text-slate-900 leading-tight">
                Get in touch with <br />
                our expert team
              </h2>
              <p className="text-slate-600 leading-relaxed">
                We're here to answer any questions you have and provide you with a tailored roadmap for your local business success.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: 'Email Us', value: 'hello@localgrowth.com', icon: Mail, color: 'text-blue-500', bg: 'bg-blue-50' },
                { title: 'Call Us', value: '(555) 123-4567', icon: Phone, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                { title: 'Visit Us', value: '123 Growth St, Digital City', icon: MapPin, color: 'text-purple-500', bg: 'bg-purple-50' },
                { title: 'Live Chat', value: 'Available 24/7', icon: MessageCircle, color: 'text-amber-500', bg: 'bg-amber-50' },
              ].map((item, idx) => (
                <div key={idx} className="group">
                  <div className={`${item.bg} ${item.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <item.icon size={24} />
                  </div>
                  <h4 className="text-slate-900 font-bold mb-1">{item.title}</h4>
                  <p className="text-slate-500 text-sm font-medium">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors" />
              <Sparkles className="text-emerald-500 w-10 h-10 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Free Strategy Session</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Book a 30-minute consultation with one of our senior strategists to discuss your business goals and get a personalized growth plan.
              </p>
              <button className="flex items-center text-emerald-400 font-bold hover:text-emerald-300 transition-colors group/btn">
                Schedule Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-12 rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-slate-900 font-bold text-sm uppercase tracking-widest">First Name</label>
                  <input
                    type="text"
                    placeholder="John"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-slate-900 font-bold text-sm uppercase tracking-widest">Last Name</label>
                  <input
                    type="text"
                    placeholder="Doe"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-slate-900 font-bold text-sm uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-slate-900 font-bold text-sm uppercase tracking-widest">Subject</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-emerald-500 transition-colors appearance-none cursor-pointer">
                  <option>General Inquiry</option>
                  <option>Strategy Session</option>
                  <option>Partnership</option>
                  <option>Support</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-slate-900 font-bold text-sm uppercase tracking-widest">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your business goals..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-slate-900 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                />
              </div>

              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-5 rounded-2xl font-bold text-xl transition-all hover:scale-105 shadow-xl shadow-emerald-600/20 flex items-center justify-center group">
                Send Message
                <Send className="ml-2 w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Map Section Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="aspect-[21/9] rounded-[40px] overflow-hidden shadow-xl shadow-slate-200/50 relative border border-slate-100">
          <img 
            src="https://picsum.photos/seed/map/1600/600" 
            alt="Office Location" 
            className="w-full h-full object-cover grayscale opacity-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 flex items-center space-x-4">
              <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-slate-900 font-bold">Our Headquarters</h4>
                <p className="text-slate-500 text-sm">123 Growth St, Digital City</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
