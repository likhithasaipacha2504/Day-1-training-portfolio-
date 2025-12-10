import React from 'react';
import { Briefcase, Users, Megaphone, Zap } from 'lucide-react';
import { TimelineItem } from '../types';

const experiences: TimelineItem[] = [
  {
    id: 1,
    role: "Wing Lead",
    organization: "Idea Forge Research Hub",
    period: "Present",
    description: "Leading the research wing to innovate and develop cutting-edge technical solutions.",
    icon: 'zap'
  },
  {
    id: 2,
    role: "PR Lead",
    organization: "MLSC (Machine Learning Student Community)",
    period: "Sep - Nov",
    description: "Managed public relations, enhancing the community's visibility and outreach strategies.",
    icon: 'briefcase'
  },
  {
    id: 3,
    role: "Community Engagement",
    organization: "MLSC",
    period: "Apr - Sep",
    description: "Fostered community growth through active engagement and event organization.",
    icon: 'users'
  }
];

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Leadership Journey</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            My path from community engagement to leading research initiatives.
          </p>
        </div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-800 md:left-1/2 md:-ml-px"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={exp.id} className={`relative flex items-center md:justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Icon Marker */}
                <div className="absolute left-8 -translate-x-1/2 md:left-1/2 w-16 h-16 flex items-center justify-center bg-slate-900 border-4 border-slate-800 rounded-full z-10">
                  {exp.icon === 'zap' && <Zap className="w-6 h-6 text-yellow-500" />}
                  {exp.icon === 'briefcase' && <Megaphone className="w-6 h-6 text-blue-500" />}
                  {exp.icon === 'users' && <Users className="w-6 h-6 text-green-500" />}
                </div>

                {/* Content */}
                <div className="ml-20 md:ml-0 md:w-[42%] p-6 bg-slate-950 border border-slate-800 rounded-xl hover:border-indigo-500/50 transition-colors group">
                  <span className="inline-block px-3 py-1 rounded-full bg-slate-900 text-xs font-semibold text-slate-400 mb-3 border border-slate-800">
                    {exp.period}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{exp.role}</h3>
                  <p className="text-indigo-400 text-sm font-medium mb-3">{exp.organization}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};