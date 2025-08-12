import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface Profile {
  id: string;
  email: string;
  full_name: string;
  company_name?: string;
  role: 'client' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  features: string[];
  popular: boolean;
  created_at: string;
  updated_at: string;
}

export interface SHClassification {
  id: string;
  code: string;
  description: string;
  category: string;
  duty_rate: number;
  created_at: string;
  updated_at: string;
}

export interface TariffData {
  id: string;
  product_name: string;
  sh_code: string;
  duty_rate: number;
  tax_rate: number;
  additional_fees: Record<string, number>;
  created_at: string;
  updated_at: string;
}

export interface Regulation {
  id: string;
  title: string;
  content: string;
  category: string;
  effective_date: string;
  created_at: string;
  updated_at: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image_url?: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserSimulation {
  id: string;
  user_id: string;
  simulation_type: string;
  input_data: Record<string, any>;
  result_data: Record<string, any>;
  created_at: string;
}