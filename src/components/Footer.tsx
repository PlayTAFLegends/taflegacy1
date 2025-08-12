import React from 'react';
import { Trophy, Github, Twitter, Mail, ExternalLink, Users, Gamepad2 } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black/80 backdrop-blur-sm border-t border-green-500/20 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Trophy className="w-8 h-8 text-green-400" />
              <h3 className="text-2xl font-bold text-white">Track & Field Legacy</h3>
            </div>
            <p className="text-white/70 mb-4 max-w-md">
              The ultimate running experience on Roblox. Master sprint and distance events, 
              climb the leaderboards, and become a legend. Currently in beta development.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://discord.gg/FZMKaqvx"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors duration-200"
              >
                <Users className="w-6 h-6" />
              </a>
              <a
                href="https://www.roblox.com/games/97138599649318/BETA-Track-Field-Legacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors duration-200"
              >
                <Gamepad2 className="w-6 h-6" />
              </a>
              <a
                href="mailto:contact@trackfieldlegacy.com"
                className="text-white/60 hover:text-white transition-colors duration-200"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/70 hover:text-white transition-colors duration-200"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('leaderboards')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/70 hover:text-white transition-colors duration-200"
                >
                  Leaderboards
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/70 hover:text-white transition-colors duration-200"
                >
                  About Game
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('team')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/70 hover:text-white transition-colors duration-200"
                >
                  Dev Team
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('creators')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/70 hover:text-white transition-colors duration-200"
                >
                  Creators
                </button>
              </li>
            </ul>
          </div>

          {/* Game Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Play Now</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.roblox.com/games/97138599649318/BETA-Track-Field-Legacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors duration-200 flex items-center space-x-2"
                >
                  <span>Beta Game</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </li>
              <li>
                <a
                  href="https://discord.gg/FZMKaqvx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors duration-200 flex items-center space-x-2"
                >
                  <span>Discord Server</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.roblox.com/games/97138599649318/BETA-Track-Field-Legacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors duration-200 flex items-center space-x-2"
                >
                  <span>Game Page</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-500/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-white/60 text-sm mb-4 md:mb-0">
            © {currentYear} Track & Field Legacy. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
              Privacy Policy
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
              Terms of Service
            </a>
            <a href="#" className="text-white/60 hover:text-white transition-colors duration-200">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;