export interface LeaderboardEntry {
  id: string;
  player_name: string;
  event_name: string;
  time_score: number;
  distance_score?: number;
  created_at: string;
  roblox_user_id?: string;
}

export interface Database {
  public: {
    Tables: {
      test_leaderboard: {
        Row: LeaderboardEntry;
        Insert: Omit<LeaderboardEntry, 'id' | 'created_at'>;
        Update: Partial<Omit<LeaderboardEntry, 'id' | 'created_at'>>;
      };
    };
  };
}