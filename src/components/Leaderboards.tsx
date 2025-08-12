import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Award, Clock, Ruler } from 'lucide-react';
import { getLeaderboards } from '../lib/supabase';
import { LeaderboardEntry } from '../types/database';

const events = [
  { name: '100m Sprint', type: 'time', icon: '🏃‍♂️' },
  { name: '200m Sprint', type: 'time', icon: '🏃‍♀️' },
  { name: '400m Sprint', type: 'time', icon: '🏃' },
  { name: '800m Run', type: 'time', icon: '🏃‍♂️' },
  { name: '1500m Run', type: 'time', icon: '🏃‍♀️' },
  { name: '3000m Run', type: 'time', icon: '🏃' },
  { name: '5000m Run', type: 'time', icon: '🏃‍♂️' },
];

// Sample data for demonstration
const sampleData: LeaderboardEntry[] = [
  { id: '1', player_name: 'SpeedDemon99', event_name: '100m Sprint', time_score: 9.58, created_at: '2024-01-15T10:30:00Z' },
  { id: '2', player_name: 'TrackStar2024', event_name: '100m Sprint', time_score: 9.72, created_at: '2024-01-14T15:20:00Z' },
  { id: '3', player_name: 'Lightning_Bolt', event_name: '100m Sprint', time_score: 9.85, created_at: '2024-01-13T09:45:00Z' },
  { id: '4', player_name: 'RunnerPro', event_name: '100m Sprint', time_score: 9.91, created_at: '2024-01-12T14:10:00Z' },
  { id: '5', player_name: 'FastFeet123', event_name: '100m Sprint', time_score: 10.02, created_at: '2024-01-11T11:30:00Z' },
  { id: '6', player_name: 'JumpMaster', event_name: 'Long Jump', time_score: 0, distance_score: 8.95, created_at: '2024-01-15T16:20:00Z' },
  { id: '7', player_name: 'LeapFrog99', event_name: 'Long Jump', time_score: 0, distance_score: 8.72, created_at: '2024-01-14T12:15:00Z' },
  { id: '8', player_name: 'HighFlyer', event_name: 'High Jump', time_score: 0, distance_score: 2.45, created_at: '2024-01-15T13:45:00Z' },
];

const Leaderboards = () => {
  const [selectedEvent, setSelectedEvent] = useState('100m Sprint');
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLeaderboards = async () => {
      setLoading(true);
      try {
        const data = await getLeaderboards(selectedEvent);
        // If no data from Supabase, use sample data
        if (data.length === 0) {
          const filteredSampleData = sampleData.filter(entry => entry.event_name === selectedEvent);
          setLeaderboardData(filteredSampleData);
        } else {
          setLeaderboardData(data);
        }
      } catch (error) {
        console.error('Error fetching leaderboards:', error);
        // Fallback to sample data
        const filteredSampleData = sampleData.filter(entry => entry.event_name === selectedEvent);
        setLeaderboardData(filteredSampleData);
      }
      setLoading(false);
    };

    fetchLeaderboards();
  }, [selectedEvent]);

  const formatScore = (entry: LeaderboardEntry, eventType: string) => {
    if (eventType === 'time') {
      return `${entry.time_score}s`;
    } else {
      return `${entry.distance_score}m`;
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="w-6 h-6 flex items-center justify-center text-gray-600 font-bold">{rank}</span>;
    }
  };

  const selectedEventData = events.find(event => event.name === selectedEvent);

  return (
    <section id="leaderboards" className="py-20 bg-white/5 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Global Leaderboards
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            See how you stack up against the world's best track and field athletes
          </p>
        </div>

        {/* Event Selector */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {events.map((event) => (
              <button
                key={event.name}
                onClick={() => setSelectedEvent(event.name)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedEvent === event.name
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                <span className="mr-2">{event.icon}</span>
                {event.name}
              </button>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white flex items-center">
                <span className="mr-3 text-2xl">{selectedEventData?.icon}</span>
                {selectedEvent} Leaderboard
              </h3>
              <div className="flex items-center text-gray-300">
                {selectedEventData?.type === 'time' ? (
                  <Clock className="w-5 h-5 mr-2" />
                ) : (
                  <Ruler className="w-5 h-5 mr-2" />
                )}
                <span className="text-sm">
                  {selectedEventData?.type === 'time' ? 'Best Time' : 'Best Distance'}
                </span>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
                <p className="text-gray-300 mt-4">Loading leaderboard...</p>
              </div>
            ) : (
              <div className="space-y-3">
                {leaderboardData.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">
                    <Trophy className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No records yet for this event. Be the first to set a record!</p>
                  </div>
                ) : (
                  leaderboardData.map((entry, index) => (
                    <div
                      key={entry.id}
                      className={`flex items-center justify-between p-4 rounded-lg transition-all duration-200 hover:shadow-md ${
                        index === 0
                          ? 'bg-gradient-to-r from-green-900/50 to-green-800/50 border-2 border-green-500'
                          : index === 1
                          ? 'bg-gradient-to-r from-gray-700/50 to-gray-600/50 border-2 border-gray-400'
                          : index === 2
                          ? 'bg-gradient-to-r from-amber-900/50 to-amber-800/50 border-2 border-amber-500'
                          : 'bg-gray-700/50 border border-gray-600'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        {getRankIcon(index + 1)}
                        <div>
                          <h4 className="font-semibold text-white">{entry.player_name}</h4>
                          <p className="text-sm text-gray-300">
                            {new Date(entry.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-white">
                          {formatScore(entry, selectedEventData?.type || 'time')}
                        </p>
                        {index < 3 && (
                          <p className="text-sm text-gray-300">
                            {index === 0 ? 'World Record' : index === 1 ? '2nd Place' : '3rd Place'}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leaderboards;