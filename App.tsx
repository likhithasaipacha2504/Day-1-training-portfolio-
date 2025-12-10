import React from 'react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { AIChat } from './components/AIChat';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Navbar: React.FC = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
    <div className="container mx-auto px-6 h-16 flex items-center justify-between">
      <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
        Pacha.Dev
      </span>
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
        <a href="#" className="hover:text-white transition-colors">Home</a>
        <a href="#projects" className="hover:text-white transition-colors">Projects</a>
        <a href="#skills" className="hover:text-white transition-colors">Skills</a>
        <a href="#experience" className="hover:text-white transition-colors">Journey</a>
        <a href="#achievements" className="hover:text-white transition-colors">Achievements</a>
        <a href="#contact" className="px-4 py-2 bg-slate-100 text-slate-900 rounded-full hover:bg-white transition-colors">
          Contact
        </a>
      </div>
    </div>
  </nav>
);

const Footer: React.FC = () => (
  <footer id="contact" className="bg-slate-950 py-12 border-t border-slate-900">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-2xl font-bold text-white mb-8">Let's Connect</h2>
      <div className="flex justify-center gap-6 mb-8">
        <a href="#" className="p-3 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
          <Github className="w-6 h-6" />
        </a>
        <a href="#" className="p-3 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
          <Linkedin className="w-6 h-6" />
        </a>
        <a href="#" className="p-3 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
          <Twitter className="w-6 h-6" />
        </a>
        <a href="mailto:pacha@example.com" className="p-3 bg-slate-900 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-all">
          <Mail className="w-6 h-6" />
        </a>
      </div>
      <p className="text-slate-600 text-sm">
        © {new Date().getFullYear()} Pacha Likhithasai. Built with React & Tailwind.
      </p>
    </div>
  </footer>
);

function App() {
  return (
    <div className="bg-slate-950 min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Achievements />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}

export default App;