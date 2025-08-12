import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Leaderboards from './components/Leaderboards';
import AboutGame from './components/AboutGame';
import DevTeam from './components/DevTeam';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800">
      <Header />
      <Hero />
      <Leaderboards />
      <AboutGame />
      <DevTeam />
      <Footer />
    </div>
  );
}

export default App;