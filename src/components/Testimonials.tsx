import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 500 : -500,
      opacity: 0,
      scale: 0.9
    })
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prevIndex) => (prevIndex + newDirection + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black text-slate-900 mb-4">What Our Clients Say</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Don't just take our word for it. Here's how we've helped local businesses achieve their growth goals.
            </p>
          </motion.div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="relative h-[450px] md:h-[350px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.4 }
                }}
                className="absolute w-full"
              >
                <div className="bg-slate-50 p-8 md:p-12 rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 relative">
                  <Quote className="absolute top-8 left-8 text-emerald-200 w-16 h-16 -z-0" />
                  
                  <div className="relative z-10">
                    <div className="flex mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={20} className="text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                    
                    <p className="text-xl md:text-2xl text-slate-700 font-medium italic leading-relaxed mb-8">
                      "{TESTIMONIALS[currentIndex].content}"
                    </p>
                    
                    <div className="flex items-center">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden mr-4 border-4 border-white shadow-lg">
                        <img 
                          src={TESTIMONIALS[currentIndex].image} 
                          alt={TESTIMONIALS[currentIndex].name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <div className="text-lg font-bold text-slate-900">{TESTIMONIALS[currentIndex].name}</div>
                        <div className="text-emerald-600 font-bold uppercase tracking-widest text-xs">
                          {TESTIMONIALS[currentIndex].role}, {TESTIMONIALS[currentIndex].company}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            <button
              onClick={() => paginate(-1)}
              className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all shadow-lg group"
            >
              <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => paginate(1)}
              className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all shadow-lg group"
            >
              <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
