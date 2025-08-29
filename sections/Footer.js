import React from 'react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Footer() {
  return (
  <footer className="w-full py-8 backdrop-blur-lg bg-black/70 shadow-lg transition-colors duration-500 mt-12 rounded-t-2xl">
      <motion.div
        className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <div className="flex flex-col md:flex-row items-center gap-2">
          <span className="text-gray-700 dark:text-gray-300 text-sm">&copy; {new Date().getFullYear()} Amitabh. All rights reserved.</span>
        </div>
        <div className="flex gap-4 mt-2 md:mt-0">
          <a href="mailto:asing484@asu.edu" className="text-[#FC3C44] hover:underline text-sm transition-colors">Mail</a>
          <a href="https://github.com/amitabhsinghh" target="_blank" rel="noopener noreferrer" className="text-[#FC3C44] hover:underline text-sm transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/amitabhsinghh" target="_blank" rel="noopener noreferrer" className="text-[#FC3C44] hover:underline text-sm transition-colors">LinkedIn</a>
        </div>
      </motion.div>
    </footer>
  );
}
