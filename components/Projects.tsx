import React from 'react';
import { Github, ExternalLink, Brain, Bot, Code2, Palette, MapPin } from 'lucide-react';

const projects = [
  {
    title: "GeoSick",
    description: "AI-powered geospatial health tracking system that predicts and monitors disease outbreaks in real-time using location data.",
    tags: ["Python", "GIS", "Machine Learning", "React Native"],
    icon: MapPin
  },
  {
    title: "KalaaBazar",
    description: "A dedicated marketplace for traditional arts and crafts, featuring an AI recommendation engine to connect artisans with the right buyers.",
    tags: ["React", "Node.js", "Recommendation System", "MongoDB"],
    icon: Palette
  },
  {
    title: "NeuroGen AI",
    description: "An advanced generative AI model for synthesizing realistic medical imaging data to aid in rare disease diagnosis.",
    tags: ["Python", "PyTorch", "GANs", "React"],
    icon: Brain
  },
  {
    title: "CodeForge Assistant",
    description: "Intelligent code completion tool built for Idea Forge Research Hub, helping students prototype faster.",
    tags: ["Transformer", "NLP", "TypeScript", "Node.js"],
    icon: Code2
  },
  {
    title: "EcoSense IoT",
    description: "Hackathon winning solution using ML on edge devices to monitor and predict environmental hazards in real-time.",
    tags: ["IoT", "TensorFlow Lite", "MQTT", "Python"],
    icon: Bot
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-950 border-t border-slate-900 scroll-mt-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A showcase of my technical innovations and hackathon winning solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-all group">
              <div className="p-6">
                <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <project.icon className="w-6 h-6 text-indigo-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 text-xs font-medium text-indigo-300 bg-indigo-500/10 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 pt-4 border-t border-slate-800">
                  <a href="#" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <Github className="w-4 h-4" /> Code
                  </a>
                  <a href="#" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                    <ExternalLink className="w-4 h-4" /> Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};