
import React from 'react';
import { motion } from 'framer-motion';
import { FaPlayCircle } from 'react-icons/fa';

const experienceData = [
  {
    title: 'AI Developer Intern',
    company: 'Ilumina Health',
    period: 'May 2025 – August 2025',
    tech: [
    ],
    techIcons: ['Python', 'Node.js', 'Prompt Engineering', 'Linux'],
  },
  {
    title: 'Academic Tutor',
    company: 'Arizona State University',
    period: 'Jan 2025 – Present',
    tech: [
    ],
    techIcons: ['Mathematics', 'Data Structures', 'Debugging', 'Mentorship'],
  },
  {
    title: 'Software Development Intern',
    company: 'Reliance Energy / BSES',
    period: 'May 2024 – August 2024',
    tech: [
    ],
    techIcons: ['Python', 'React.js', 'WebSockets'],
  },
  {
    title: 'Project Lead',
    company: 'Arizona State University',
    period: 'Feb 2025 – May 2025',
    tech: [
    ],
    techIcons: ['Technical Project Leadership', 'Team Collaboration', 'Software Development', 'Problem-Solving & Delivery'],
  },
  {
    title: 'Volunteer Tutor',
    company: 'Sehr Foundation',
    period: 'May 2022 – August 2022',
    tech: [
    ],
    techIcons: ['Mathematics', 'Lesson Planning', 'Collaboration'],
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Experience() {
  return (
  <section id="experience" className="w-full mt-12">
      <motion.div
  className="rounded-3xl bg-neutral-900/90 backdrop-blur-lg shadow-2xl p-0 flex flex-col border-2 border-[#FC3C44] max-w-3xl mx-auto overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        {/* Playlist header */}
  <div className="flex items-center gap-4 px-8 py-6 bg-neutral-900/80 border-b border-[#FC3C44]/40">
          <FaPlayCircle className="text-[#FC3C44] text-4xl drop-shadow" />
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-1">Professional Experience</h2>
            <span className="text-neutral-400 text-sm">Internships & Roles</span>
          </div>
        </div>
        {/* Playlist list with scroll: show only 3 at a time, dark scrollbar */}
        <div
          className="flex flex-col divide-y divide-neutral-800 overflow-y-auto custom-scrollbar"
          style={{ maxHeight: '25.5rem', minHeight: '25.5rem' }}
        >


          {experienceData.map((exp, idx) => (
            <div
              key={exp.company}
              className="flex flex-row items-start gap-6 px-8 py-6 bg-neutral-900/60 hover:bg-neutral-800/80 transition-colors duration-200 min-h-[8.5rem]"
            >
              <div className="flex flex-col items-center pt-2">
                <span className="text-[#FC3C44] font-bold text-lg">{idx + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-white font-semibold text-lg">{exp.title}</span>
                  <span className="text-green-600 text-xs font-semibold bg-green-900/40 rounded px-2 py-0.5">{exp.company}</span>
                </div>
                <span className="text-neutral-400 text-xs mb-2 block">{exp.period}</span>
                <ul className="list-disc ml-5 text-neutral-200 text-sm mb-2">
                  {exp.tech.map((tech, i) => (
                    <li key={i}>{tech}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-2">
                  {exp.techIcons.map((icon, i) => (
                    <span key={i} className="bg-[#FC3C44]/20 text-[#FC3C44] rounded-full px-3 py-1 text-xs font-semibold">
                      {icon}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
