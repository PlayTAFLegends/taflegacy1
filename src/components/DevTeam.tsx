import React from 'react';
import { Gamepad2, Code } from 'lucide-react';

const DevTeam = () => {
  const teamMembers = [
    {
      name: "QuickProfits",
      role: "Lead Developer",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Lead developer and visionary behind Track & Field Legacy. Responsible for game architecture, core systems, and overall project direction. Passionate about creating competitive and engaging Roblox experiences.",
      icon: <Code className="w-6 h-6" />,
      robloxProfile: "https://www.roblox.com/users/8260270618/profile"
    },
    {
      name: "ExcalRBLX",
      role: "Scripter",
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Expert scripter specializing in game mechanics and player interactions. Develops the core gameplay systems, event mechanics, and performance optimization for Track & Field Legacy.",
      icon: <Code className="w-6 h-6" />,
      robloxProfile: "https://www.roblox.com/users/1746767945/profile"
    },
    {
      name: "Roblox Maichelo",
      role: "Scripter",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400",
      bio: "Talented scripter focused on user interface development and data management systems. Works on leaderboards, player statistics, and ensuring smooth gameplay experiences.",
      icon: <Code className="w-6 h-6" />,
      robloxProfile: "#"
    }
  ];

  return (
    <section id="team" className="py-20 bg-white/5 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Meet Our Team
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            The passionate developers and designers behind Track & Field Legacy, 
            dedicated to creating the ultimate athletic gaming experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:shadow-xl transition-all duration-300 h-full">
              <div className="flex flex-row items-start space-x-6">
                {/* Profile Section */}
                <div className="flex flex-col items-center flex-shrink-0 w-32">
                  <div className="relative mb-3">
                    <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center border-3 border-green-500">
                      <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center">
                        <Gamepad2 className="w-8 h-8 text-green-400" />
                      </div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-green-500 to-green-600 rounded-full p-1.5">
                      <Code className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white text-center mb-1 leading-tight">{member.name}</h3>
                  <p className="text-green-400 font-semibold text-sm mb-3 text-center">{member.role}</p>
                  <button
                    onClick={() => window.open(member.robloxProfile, '_blank')}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-2"
                  >
                    <Gamepad2 className="w-4 h-4" />
                    <span>View Profile</span>
                  </button>
                </div>
                
                {/* Description Section */}
                <div className="flex-1">
                  <p className="text-gray-300 leading-relaxed text-left">{member.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Company Mission */}
        <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-8 max-w-4xl mx-auto text-center border border-gray-700">
          <h3 className="text-2xl font-bold text-white mb-6">Our Mission</h3>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            At Track & Field Legacy, we believe in the power of sports to bring people together. 
            Our mission is to create authentic, competitive, and accessible athletic experiences 
            that inspire players to push their limits and achieve greatness.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-white mb-2">Innovation</h4>
              <p className="text-gray-300 text-sm">Pushing the boundaries of what's possible in Roblox gaming</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gamepad2 className="w-8 h-8 text-gray-400" />
              </div>
              <h4 className="font-semibold text-white mb-2">Community</h4>
              <p className="text-gray-300 text-sm">Building a global community of competitive athletes</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-white mb-2">Excellence</h4>
              <p className="text-gray-300 text-sm">Striving for perfection in every aspect of the game</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevTeam;