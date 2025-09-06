import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';

const supabaseUrl = `https://${projectId}.supabase.co`;
const supabaseAnonKey = publicAnonKey;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database schema types
export interface PaintingRequest {
  id: string;
  user_id: string;
  description: string;
  reference_image?: string;
  work_type: string;
  price: number;
  status: 'pending' | 'accepted' | 'rejected' | 'in-progress' | 'completed';
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
}

export interface Admin {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
}