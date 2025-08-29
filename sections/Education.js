
import React from 'react';
import { motion } from 'framer-motion';

const educationData = {
  university: 'Arizona State University',
  degree: 'Bachelors in Computer Science',
  location: 'Tempe, AZ',
  period: 'Aug 2022 – May 2026 (Expected)',
  gpa: '4.0',
  honors: [
    'Dean’s List 6x',
    'Sun Award',
    'New American University Scholarship',
  ],
  coursework: [
    'Data Structures & Algorithms',
    'Operating Systems',
    'Design & Analysis of Algorithms',
    'Machine Learning',
    'Applied Linear Algebra',
    'Probability & Statistics for Engineering',
  ],
};

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Education() {
  return (
    <section id="education" className="w-full">
      <motion.div
        className="rounded-3xl bg-neutral-900/80 backdrop-blur-lg shadow-2xl p-10 flex flex-col gap-8 border border-neutral-800 max-w-3xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <h2 className="text-3xl md:text-4xl font-extrabold mb-2 text-white tracking-tight">Education</h2>
        <div className="rounded-2xl bg-neutral-800/80 shadow-lg p-6 flex flex-col gap-4 border border-neutral-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
            <span className="text-2xl font-semibold" style={{ color: '#FC3C44' }}>{educationData.university}</span>
            <span className="text-neutral-400 text-sm">{educationData.location}</span>
          </div>
          <span className="text-lg font-medium text-white">{educationData.degree}</span>
          <span className="text-lg font-medium text-white block">Minor in Business</span>
          <span className="text-neutral-300">{educationData.period}</span>
          <span className="text-neutral-300">GPA: <span className="font-semibold" style={{ color: '#FC3C44' }}>{educationData.gpa}</span></span>
          <div className="mt-4">
            <span className="font-semibold block mb-2" style={{ color: '#FC3C44' }}>Awards & Scholarships:</span>
            <div className="flex flex-wrap gap-2">
              {educationData.honors.map((honor) => (
                <span key={honor} className="rounded-full px-4 py-1 text-sm font-bold" style={{ background: '#FC3C44', color: '#f1f2f4ff', opacity: 1 }}>
                  {honor}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <span className="font-semibold" style={{ color: '#FC3C44' }}>Relevant Coursework:</span>
            <ul className="flex flex-wrap gap-3 mt-2">
              {educationData.coursework.map((course) => (
                <li key={course} className="bg-neutral-900/80 rounded-xl px-3 py-1 shadow-sm text-white text-sm border border-neutral-700">
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
