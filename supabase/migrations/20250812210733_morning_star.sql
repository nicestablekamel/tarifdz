/*
  # Initial Schema for tarifdz.ia ERP System

  1. New Tables
    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text, unique)
      - `full_name` (text)
      - `company_name` (text, optional)
      - `role` (text, default 'client')
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `pricing_plans`
      - `id` (uuid, primary key)
      - `name` (text)
      - `price` (text)
      - `features` (jsonb array)
      - `popular` (boolean, default false)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `sh_classifications`
      - `id` (uuid, primary key)
      - `code` (text, unique)
      - `description` (text)
      - `category` (text)
      - `duty_rate` (decimal)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `tariff_data`
      - `id` (uuid, primary key)
      - `product_name` (text)
      - `sh_code` (text)
      - `duty_rate` (decimal)
      - `tax_rate` (decimal)
      - `additional_fees` (jsonb)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `regulations`
      - `id` (uuid, primary key)
      - `title` (text)
      - `content` (text)
      - `category` (text)
      - `effective_date` (date)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `news_articles`
      - `id` (uuid, primary key)
      - `title` (text)
      - `excerpt` (text)
      - `content` (text)
      - `image_url` (text)
      - `published` (boolean, default false)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `user_simulations`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `simulation_type` (text)
      - `input_data` (jsonb)
      - `result_data` (jsonb)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for role-based access control
    - Profiles can read their own data
    - Admins can manage all data
    - Clients can read public data and their own simulations
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  full_name text NOT NULL,
  company_name text,
  role text DEFAULT 'client' CHECK (role IN ('client', 'admin')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create pricing_plans table
CREATE TABLE IF NOT EXISTS pricing_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  price text NOT NULL,
  features jsonb NOT NULL DEFAULT '[]',
  popular boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create sh_classifications table
CREATE TABLE IF NOT EXISTS sh_classifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  duty_rate decimal(5,2) DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create tariff_data table
CREATE TABLE IF NOT EXISTS tariff_data (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_name text NOT NULL,
  sh_code text NOT NULL,
  duty_rate decimal(5,2) DEFAULT 0,
  tax_rate decimal(5,2) DEFAULT 0,
  additional_fees jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create regulations table
CREATE TABLE IF NOT EXISTS regulations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text NOT NULL,
  category text NOT NULL,
  effective_date date DEFAULT CURRENT_DATE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create news_articles table
CREATE TABLE IF NOT EXISTS news_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  image_url text,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create user_simulations table
CREATE TABLE IF NOT EXISTS user_simulations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  simulation_type text NOT NULL,
  input_data jsonb NOT NULL DEFAULT '{}',
  result_data jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE sh_classifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE tariff_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE regulations ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_simulations ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can read own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Admins can read all profiles"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update all profiles"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can delete profiles"
  ON profiles
  FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Pricing plans policies
CREATE POLICY "Everyone can read pricing plans"
  ON pricing_plans
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Admins can manage pricing plans"
  ON pricing_plans
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- SH Classifications policies
CREATE POLICY "Everyone can read SH classifications"
  ON sh_classifications
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Admins can manage SH classifications"
  ON sh_classifications
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Tariff data policies
CREATE POLICY "Everyone can read tariff data"
  ON tariff_data
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Admins can manage tariff data"
  ON tariff_data
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Regulations policies
CREATE POLICY "Everyone can read regulations"
  ON regulations
  FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Admins can manage regulations"
  ON regulations
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- News articles policies
CREATE POLICY "Everyone can read published news"
  ON news_articles
  FOR SELECT
  TO authenticated, anon
  USING (published = true);

CREATE POLICY "Admins can read all news"
  ON news_articles
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can manage news articles"
  ON news_articles
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- User simulations policies
CREATE POLICY "Users can read own simulations"
  ON user_simulations
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Users can create own simulations"
  ON user_simulations
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can read all simulations"
  ON user_simulations
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Function to handle user creation
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, COALESCE(NEW.raw_user_meta_data->>'full_name', ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Insert default pricing plans
INSERT INTO pricing_plans (name, price, features, popular) VALUES
('Basic', 'Gratuit', '["Classification SH basique", "Recherche tarif limitée", "Support email"]', false),
('Pro', '2,500 DZD/mois', '["Classification SH avancée", "Calcul droits complet", "Recherche illimitée", "Support prioritaire", "Historique des opérations"]', true),
('Enterprise', 'Sur devis', '["Toutes les fonctionnalités Pro", "API personnalisée", "Formation équipe", "Support dédié 24/7", "Intégration ERP"]', false);

-- Insert sample news articles
INSERT INTO news_articles (title, excerpt, content, image_url, published) VALUES
('Nouvelle réglementation douanière 2025', 'Découvrez les changements importants dans la réglementation douanière pour cette année.', 'Les nouvelles réglementations douanières entrent en vigueur ce mois-ci avec des changements significatifs pour les importateurs et exportateurs...', 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=300', true),
('Mise à jour des codes SH', 'Les nouveaux codes du système harmonisé sont maintenant disponibles.', 'Le système harmonisé a été mis à jour avec de nouveaux codes pour mieux classifier les marchandises modernes...', 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=300', true),
('Optimisation des procédures douanières', 'Comment réduire les délais de dédouanement avec les nouvelles procédures.', 'Les nouvelles procédures permettent de réduire significativement les délais de traitement...', 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=300', true);

-- Insert sample SH classifications
INSERT INTO sh_classifications (code, description, category, duty_rate) VALUES
('0101.21.00', 'Chevaux reproducteurs de race pure', 'Animaux vivants', 0.00),
('0201.10.00', 'Carcasses et demi-carcasses de bovins, fraîches ou réfrigérées', 'Viandes', 30.00),
('0301.11.00', 'Poissons ornementaux d''eau douce, vivants', 'Poissons', 15.00),
('0401.10.10', 'Lait et crème de lait, non concentrés, d''une teneur en poids de matières grasses n''excédant pas 1%', 'Produits laitiers', 25.00),
('0501.00.00', 'Cheveux bruts, même lavés ou dégraissés; déchets de cheveux', 'Autres produits d''origine animale', 5.00);

-- Insert sample tariff data
INSERT INTO tariff_data (product_name, sh_code, duty_rate, tax_rate, additional_fees) VALUES
('Ordinateurs portables', '8471.30.00', 15.00, 19.00, '{"inspection": 500, "handling": 200}'),
('Téléphones mobiles', '8517.12.00', 30.00, 19.00, '{"inspection": 300, "handling": 150}'),
('Véhicules de tourisme', '8703.23.10', 60.00, 19.00, '{"inspection": 2000, "handling": 1000}'),
('Textiles en coton', '5208.11.00', 25.00, 19.00, '{"inspection": 100, "handling": 50}'),
('Produits pharmaceutiques', '3004.90.00', 5.00, 9.00, '{"inspection": 800, "handling": 400}');

-- Insert sample regulations
INSERT INTO regulations (title, content, category, effective_date) VALUES
('Procédure d''importation des véhicules', 'Les véhicules importés doivent respecter les normes de sécurité et environnementales en vigueur...', 'Importation', '2025-01-01'),
('Réglementation des produits alimentaires', 'Tous les produits alimentaires importés doivent être accompagnés d''un certificat sanitaire...', 'Sécurité alimentaire', '2025-01-15'),
('Contrôle des changes', 'Les opérations d''importation sont soumises au contrôle des changes selon les dispositions...', 'Finance', '2025-02-01'),
('Certification des produits électroniques', 'Les équipements électroniques doivent être certifiés conformes aux normes techniques...', 'Électronique', '2025-01-10'),
('Procédures de dédouanement express', 'Les marchandises éligibles peuvent bénéficier de procédures accélérées...', 'Procédures', '2025-01-20');