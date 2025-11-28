/*
  # Hizou ElectroPlus DZ - Electronics Store Schema

  ## Overview
  This migration creates the database structure for a premium electronics store
  with multilingual support (French/Arabic) for the Algerian market.

  ## New Tables
  
  ### categories
  - `id` (uuid, primary key) - Unique category identifier
  - `slug` (text, unique) - URL-friendly category identifier
  - `name_fr` (text) - French category name
  - `name_ar` (text) - Arabic category name
  - `icon` (text) - Lucide icon name
  - `display_order` (integer) - Sort order for display
  - `created_at` (timestamptz) - Record creation timestamp

  ### products
  - `id` (uuid, primary key) - Unique product identifier
  - `category_id` (uuid, foreign key) - Links to categories table
  - `slug` (text, unique) - URL-friendly product identifier
  - `name_fr` (text) - French product name
  - `name_ar` (text) - Arabic product name
  - `description_fr` (text) - French product description
  - `description_ar` (text) - Arabic product description
  - `price_dzd` (integer) - Price in Algerian Dinars
  - `original_price_dzd` (integer, nullable) - Original price for showing discounts
  - `image_url` (text) - Primary product image URL
  - `images` (jsonb) - Array of additional product images
  - `specs` (jsonb) - Product specifications as key-value pairs
  - `is_featured` (boolean) - Whether product appears in premium highlights
  - `in_stock` (boolean) - Availability status
  - `created_at` (timestamptz) - Record creation timestamp

  ## Security
  - Enable RLS on all tables
  - Add public read access policies (authenticated users can read all products)
  - Products are read-only for public users (admin updates would require separate policies)

  ## Notes
  - All prices stored in Algerian Dinars (DZD)
  - JSONB used for flexible specs and image arrays
  - Multilingual content stored in separate columns for performance
  - Categories use display_order for custom sorting
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name_fr text NOT NULL,
  name_ar text NOT NULL,
  icon text NOT NULL DEFAULT 'Package',
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES categories(id) ON DELETE CASCADE,
  slug text UNIQUE NOT NULL,
  name_fr text NOT NULL,
  name_ar text NOT NULL,
  description_fr text NOT NULL DEFAULT '',
  description_ar text NOT NULL DEFAULT '',
  price_dzd integer NOT NULL,
  original_price_dzd integer,
  image_url text NOT NULL,
  images jsonb DEFAULT '[]'::jsonb,
  specs jsonb DEFAULT '{}'::jsonb,
  is_featured boolean DEFAULT false,
  in_stock boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Public read access for categories
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  USING (true);

-- Public read access for products
CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  USING (true);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category_id ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_is_featured ON products(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);

-- Insert initial categories
INSERT INTO categories (slug, name_fr, name_ar, icon, display_order) VALUES
  ('smartphones', 'Smartphones', 'الهواتف الذكية', 'Smartphone', 1),
  ('laptops', 'Ordinateurs Portables', 'أجهزة الكمبيوتر المحمولة', 'Laptop', 2),
  ('tablets', 'Tablettes', 'الأجهزة اللوحية', 'Tablet', 3),
  ('smartwatches', 'Montres Connectées', 'الساعات الذكية', 'Watch', 4),
  ('audio', 'Audio', 'الصوتيات', 'Headphones', 5)
ON CONFLICT (slug) DO NOTHING;