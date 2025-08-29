import React from 'react';
import { 
  SiJavascript, 
  SiTypescript, 
  SiPython, 
  SiJava, 
  SiHtml5, 
  SiCss3, 
  SiReact, 
  SiNodedotjs, 
  SiMongodb, 
  SiMysql, 
  SiGit, 
  SiTailwindcss 
} from 'react-icons/si';

const languages = [
  { name: 'JavaScript', icon: <SiJavascript className="text-yellow-400" /> },
  { name: 'TypeScript', icon: <SiTypescript className="text-blue-400" /> },
  { name: 'Python', icon: <SiPython className="text-blue-300" /> },
  { name: 'Java', icon: <SiJava className="text-red-400" /> },
  // C++ icon removed due to issues in some react-icons versions
  { name: 'HTML5', icon: <SiHtml5 className="text-orange-400" /> },
  { name: 'CSS3', icon: <SiCss3 className="text-blue-400" /> },
  { name: 'React', icon: <SiReact className="text-cyan-400" /> },
  { name: 'Node.js', icon: <SiNodedotjs className="text-green-400" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-green-500" /> },
  { name: 'MySQL', icon: <SiMysql className="text-blue-300" /> },
  { name: 'Git', icon: <SiGit className="text-orange-500" /> },
  { name: 'TailwindCSS', icon: <SiTailwindcss className="text-cyan-300" /> },
];

export default function ProgrammingLanguages() {
  return (
    <section className="rounded-3xl bg-neutral-900/80 backdrop-blur-lg shadow-2xl p-8 border border-pink-500/40 flex flex-col items-center">
      <h2 className="text-xl font-bold text-white mb-4 tracking-tight">Programming Languages & Tools</h2>
      <div className="grid grid-cols-4 gap-6">
        {languages.map(lang => (
          <div key={lang.name} className="flex flex-col items-center gap-2">
            <span className="text-3xl">{lang.icon}</span>
            <span className="text-xs text-neutral-200">{lang.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
