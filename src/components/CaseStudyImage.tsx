import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface CaseStudyImageProps {
  src: string;
  alt: string;
  onClick: () => void;
}

export const CaseStudyImage: React.FC<CaseStudyImageProps> = ({ src, alt, onClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div 
      ref={containerRef}
      className="relative h-64 md:h-full overflow-hidden cursor-pointer group"
      onClick={onClick}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="absolute inset-0 w-full h-[120%] object-cover transition-transform duration-500 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
        <span className="bg-white text-black px-6 py-2 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          View Case Study
        </span>
      </div>
    </div>
  );
};
