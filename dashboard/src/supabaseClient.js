import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://zfqetgqwpyrfexsqdajg.supabase.co";
const supabaseAnonKey = "sb_publishable_indjeGmD4UBCy0w6hpBihQ_i0dOi6ip";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);