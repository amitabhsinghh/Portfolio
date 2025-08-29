
import { motion } from 'framer-motion';
// import Image from 'next/image';

export default function Hero() {
  return (
  <section id="hero" className="flex flex-col items-center justify-center text-center px-6 pt-[88px] pb-10 w-full">

      {/* Main header */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold mb-2 text-white transition-colors duration-300 hover:text-[#FC3C44] cursor-pointer"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
      >
        Hi, I'm Amitabh Singh
      </motion.h1>
      {/* Elevator pitch above tagline */}
      <motion.p
        className="mt-6 text-base md:text-lg font-bold max-w-xl mx-auto mb-2 tracking-wide text-white opacity-70 leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: -5 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        A senior studying Computer Science at ASU with a passion for solving complex problems through code. From AI-powered apps to distributed systems, I enjoy turning ideas into impactful software.When I’m not coding, you’ll find me at the gym, playing soccer, or unwinding with FIFA.
      </motion.p>
      {/* Tagline - subtle Apple Music style */}
      <motion.p
        className="mt-2 text-base md:text-lg font-light max-w-2xl tracking-wide opacity-50"
        style={{ color: '#c2cad7' }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: -7 }}
        transition={{ duration: 0.7, delay: 0.45 }}
      >
        Software Engineer · AI/ML Developer · Full-Stack Builder · Product Innovator
      </motion.p>
      {/* Buttons */}
      <motion.div
        className="flex flex-row gap-6 justify-center w-full mt-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
      >
        <a
          href="https://www.linkedin.com/in/amitabhsinghh"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 border-2 border-[#FC3C44] text-[#FC3C44] rounded-full font-semibold text-lg shadow hover:bg-[#FC3C44] hover:text-white transition focus:outline-none focus:ring-2 focus:ring-[#FC3C44]"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/amitabhsinghh"
          target="_blank"
          rel="noopener noreferrer"
          className="px-8 py-3 border-2 border-[#FC3C44] text-[#FC3C44] rounded-full font-semibold text-lg shadow hover:bg-[#FC3C44] hover:text-white transition focus:outline-none focus:ring-2 focus:ring-[#FC3C44]"
        >
          GitHub
        </a>
      </motion.div>
    </section>
  );
}