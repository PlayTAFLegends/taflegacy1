import React, { useState } from 'react';
import { Trophy, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-green-500/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Trophy className="w-8 h-8 text-green-400" />
            <h1 className="text-2xl font-bold text-white">Track & Field Legacy</h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-white/80 hover:text-white transition-colors duration-200"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('leaderboards')}
              className="text-white/80 hover:text-white transition-colors duration-200"
            >
              Leaderboards
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-white/80 hover:text-white transition-colors duration-200"
            >
              About Game
            </button>
            <button
              onClick={() => scrollToSection('team')}
              className="text-white/80 hover:text-white transition-colors duration-200"
            >
              Dev Team
            </button>
            <a
              href="https://www.roblox.com/games/97138599649318/BETA-Track-Field-Legacy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Play Beta
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <div className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('home')}
                className="text-white/80 hover:text-white transition-colors duration-200 text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('leaderboards')}
                className="text-white/80 hover:text-white transition-colors duration-200 text-left"
              >
                Leaderboards
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-white/80 hover:text-white transition-colors duration-200 text-left"
              >
                About Game
              </button>
              <button
                onClick={() => scrollToSection('team')}
                className="text-white/80 hover:text-white transition-colors duration-200 text-left"
              >
                Dev Team
              </button>
              <button
                onClick={() => scrollToSection('creators')}
                className="text-white/80 hover:text-white transition-colors duration-200 text-left"
              >
                Creators
              </button>
              <button
                onClick={() => scrollToSection('creators')}
                className="text-white/80 hover:text-white transition-colors duration-200"
              >
                Creators
              </button>
              <a
                href="https://www.roblox.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-block text-center"
              >
                Play Now
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;