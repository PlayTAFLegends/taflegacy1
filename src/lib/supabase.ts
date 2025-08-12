import { createClient } from '@supabase/supabase-js';
import { Database } from '../types/database';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);

export const getLeaderboards = async (eventName?: string) => {
  let query = supabase
    .from('test_leaderboard')
    .select('*')
    .order('time_score', { ascending: true });

  if (eventName) {
    query = query.eq('event_name', eventName);
  }

  const { data, error } = await query.limit(10);
  
  if (error) {
    console.error('Error fetching leaderboards:', error);
    return [];
  }
  
  return data || [];
};