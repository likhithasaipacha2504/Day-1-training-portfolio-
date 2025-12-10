import React from 'react';
import { Cpu, Globe, Database, Terminal } from 'lucide-react';

const skillCategories = [
  {
    title: "AI & Machine Learning",
    icon: Cpu,
    skills: ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "NLP", "Generative AI"]
  },
  {
    title: "Programming",
    icon: Terminal,
    skills: ["Python", "C++", "Java", "JavaScript", "TypeScript", "SQL"]
  },
  {
    title: "Tools & Frameworks",
    icon: Globe,
    skills: ["Git", "Docker", "AWS", "React", "Node.js", "FastAPI"]
  },
  {
    title: "Data Science",
    icon: Database,
    skills: ["Pandas", "NumPy", "Matplotlib", "Data Visualization", "Statistical Analysis"]
  }
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-900 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Technical Skills</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            My technical toolkit for building intelligent systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-slate-950 border border-slate-800 rounded-xl p-6 hover:bg-slate-800/50 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-500/10 rounded-lg">
                  <category.icon className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="font-semibold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 text-xs text-slate-300 bg-slate-900 border border-slate-700 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};