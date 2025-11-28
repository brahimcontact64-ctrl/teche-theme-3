import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Category {
  id: string;
  slug: string;
  name_fr: string;
  name_ar: string;
  icon: string;
  display_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  slug: string;
  name_fr: string;
  name_ar: string;
  description_fr: string;
  description_ar: string;
  price_dzd: number;
  original_price_dzd?: number;
  image_url: string;
  images: string[];
  specs: Record<string, string>;
  is_featured: boolean;
  in_stock: boolean;
  created_at: string;
}
