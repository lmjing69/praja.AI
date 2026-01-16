import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/supabase';

// Get env variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.warn('⚠️ Supabase credentials missing! App running in offline/demo mode.');
}

// Create a single supabase client for interacting with your database
export const supabase = createClient<Database>(
    supabaseUrl || '',
    supabaseAnonKey || ''
);
