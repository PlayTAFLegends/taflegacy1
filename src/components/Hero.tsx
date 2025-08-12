import React from 'react';
import { Play, Trophy, Users, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{
          backgroundImage: 'url(/map.png)'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-gray-900/50 to-gray-800/50" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Track & Field
            <span className="gradient-text block">Legacy</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/80 mb-8 animate-slide-up">
            Experience the ultimate running competition in Roblox. 
            Master sprint and distance events, climb the leaderboards, and become a legend.
            <span className="block text-lg text-yellow-400 mt-2 font-semibold">Currently in Beta Development</span>
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-up">
            <a
              href="https://www.roblox.com/games/97138599649318/BETA-Track-Field-Legacy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center justify-center space-x-2"
            >
              <Play className="w-5 h-5" />
              <span>Play Beta on Roblox</span>
            </a>
            <button
              onClick={() => document.getElementById('leaderboards')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <Trophy className="w-5 h-5" />
              <span>View Leaderboards</span>
            </button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 text-center animate-fade-in border border-gray-700">
              <Trophy className="w-12 h-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">7 Running Events</h3>
              <p className="text-gray-300">Sprint and distance running events</p>
            </div>
            
            <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 text-center animate-fade-in border border-gray-700">
              <Users className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">1000+ Players</h3>
              <p className="text-gray-300">Active competitive community</p>
            </div>
            
            <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 text-center animate-fade-in border border-gray-700">
              <Zap className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Beta Access</h3>
              <p className="text-gray-300">Early access to new features</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;