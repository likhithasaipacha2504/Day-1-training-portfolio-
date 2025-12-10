import React from 'react';
import { Trophy, Code, Star, Target } from 'lucide-react';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Achievements</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Milestones that define my technical journey and competitive spirit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Main Card */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Trophy className="w-48 h-48 text-white" />
            </div>
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center mb-6">
                  <Trophy className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-2">4+ Hackathon Wins</h3>
                <p className="text-indigo-100 max-w-md">
                  Consistently delivering innovative AI solutions under pressure. Proven track record of rapid prototyping and technical excellence.
                </p>
              </div>
              <div className="mt-8 flex gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-white/50" />
                ))}
              </div>
            </div>
          </div>

          {/* Small Card 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:bg-slate-800/50 transition-colors">
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6">
              <Code className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Idea Forge Wing Lead</h3>
            <p className="text-slate-400 text-sm">
              Spearheading research initiatives and guiding technical teams.
            </p>
          </div>

          {/* Small Card 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:bg-slate-800/50 transition-colors">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Community Leader</h3>
            <p className="text-slate-400 text-sm">
              Impacted students through MLSC as PR Lead and Community Engagement.
            </p>
          </div>

           {/* Small Card 3 */}
           <div className="md:col-span-2 lg:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:bg-slate-800/50 transition-colors">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-6">
              <Star className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Academic Excellence</h3>
            <p className="text-slate-400 text-sm">
              Pursuing 3rd Year B.Tech in AI & ML with a strong focus on core concepts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};