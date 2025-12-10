import React from 'react';
import { ArrowRight, Terminal } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-950 pt-16">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
          <Terminal className="w-4 h-4" />
          <span>AI & ML Engineer</span>
        </div>
        
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-white mb-6">
          Hello, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Pacha Likhithasai</span>
        </h1>
        
        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          B.Tech 3rd Year Student specializing in Artificial Intelligence & Machine Learning. 
          Crafting intelligent solutions, leading research initiatives, and winning hackathons.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#projects" 
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all hover:shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2"
          >
            View Projects <ArrowRight className="w-4 h-4" />
          </a>
          <a 
            href="#contact" 
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-300 font-semibold transition-all flex items-center justify-center"
          >
            Contact Me
          </a>
        </div>

        {/* Stats Strip */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-800 pt-8 max-w-4xl mx-auto">
          <div>
            <div className="text-3xl font-bold text-white mb-1">4+</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Hackathons Won</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">3rd</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Year B.Tech</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">Wing</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Lead Role</div>
          </div>
           <div>
            <div className="text-3xl font-bold text-white mb-1">AI</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Specialist</div>
          </div>
        </div>
      </div>
    </section>
  );
};