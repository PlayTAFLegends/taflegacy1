import React from 'react';
import { Gamepad2, Target, Users, Zap, Trophy, Star } from 'lucide-react';

const AboutGame = () => {
  const features = [
    {
      icon: <Target className="w-8 h-8 text-green-500" />,
      title: "10+ Track Events",
      description: "Sprint races, distance runs, jumps, and throws - master them all!"
    },
    {
      icon: <Users className="w-8 h-8 text-green-500" />,
      title: "Multiplayer Competition",
      description: "Compete against players from around the world in real-time"
    },
    {
      icon: <Trophy className="w-8 h-8 text-yellow-500" />,
      title: "Global Leaderboards",
      description: "Climb the ranks and see your name at the top of the world"
    },
    {
      icon: <Zap className="w-8 h-8 text-green-600" />,
      title: "Realistic Physics",
      description: "Experience authentic track and field mechanics and timing"
    },
    {
      icon: <Star className="w-8 h-8 text-green-400" />,
      title: "Achievements System",
      description: "Unlock badges and rewards as you improve your performance"
    },
    {
      icon: <Gamepad2 className="w-8 h-8 text-green-500" />,
      title: "Easy Controls",
      description: "Simple yet precise controls that anyone can master"
    }
  ];

  const events = [
    { 
      name: "100m Sprint", 
      description: "Pure speed over the shortest distance",
      icon: "🏃‍♂️",
      category: "Sprint"
    },
    { 
      name: "200m Sprint", 
      description: "Speed and endurance around the curve",
      icon: "🏃‍♀️",
      category: "Sprint"
    },
    { 
      name: "400m Sprint", 
      description: "One lap of tactical racing",
      icon: "🏃",
      category: "Sprint"
    },
    { 
      name: "800m Run", 
      description: "Middle distance strategy and speed",
      icon: "🏃‍♂️",
      category: "Middle Distance"
    },
    { 
      name: "1500m Run", 
      description: "The metric mile challenge",
      icon: "🏃‍♀️",
      category: "Distance"
    },
    { 
      name: "3000m Run", 
      description: "Endurance and pacing mastery",
      icon: "🏃",
      category: "Distance"
    },
    { 
      name: "5000m Run", 
      description: "The ultimate test of endurance",
      icon: "🏃‍♂️",
      category: "Long Distance"
    }
  ];

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Track & Field Legacy
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Experience the thrill of Olympic-level competition in the most comprehensive 
            track and field game on Roblox. Train, compete, and become a legend in the 
            world of athletics.
          </p>
        </div>

        {/* Beta Notice */}
        {/* Beta Development, Discord, and Play Beta - Horizontal Layout */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Beta Development */}
            <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 backdrop-blur-sm rounded-xl p-6 border border-yellow-500/30">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mr-3">
                  <Zap className="w-6 h-6 text-yellow-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Beta Development</h3>
              </div>
              <p className="text-gray-200 text-center leading-relaxed text-sm">
                Track & Field Legacy is currently in active development. New events, features, and improvements 
                are being added regularly.
              </p>
            </div>

            {/* Discord Server */}
            <a
              href="https://discord.gg/FZMKaqvx"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-indigo-600/90 backdrop-blur-sm rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 border border-indigo-500 hover:bg-indigo-600 group"
            >
              <div className="w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Discord Server</h4>
              <p className="text-indigo-200 text-sm">Join our community and connect with other athletes</p>
            </a>
            
            {/* Play Beta */}
            <a
              href="https://www.roblox.com/games/97138599649318/BETA-Track-Field-Legacy"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600/90 backdrop-blur-sm rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 border border-green-500 hover:bg-green-600 group"
            >
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-white mb-2">Play Beta</h4>
              <p className="text-green-200 text-sm">Experience the game in development and help us improve</p>
            </a>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-8 max-w-2xl mx-auto border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Run?</h3>
            <p className="text-gray-300 mb-6">
              Join the beta and help us create the ultimate track and field experience. 
              Your feedback shapes the future of competitive running in Roblox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.roblox.com/games/97138599649318/BETA-Track-Field-Legacy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center justify-center space-x-2"
              >
                <Gamepad2 className="w-5 h-5" />
                <span>Play Beta Now</span>
              </a>
              <a
                href="https://discord.gg/FZMKaqvx"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center space-x-2"
              >
                <Users className="w-5 h-5" />
                <span>Join Discord</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutGame;