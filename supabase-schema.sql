-- OmVani Database Schema for Supabase
-- Run this SQL in Supabase SQL Editor to set up all tables

-- =====================================================
-- 1. USERS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT,
  age INTEGER,
  subscription_tier TEXT NOT NULL DEFAULT 'trial' CHECK (subscription_tier IN ('trial', 'pro', 'premium', 'expired')),
  trial_start_date TIMESTAMPTZ,
  trial_end_date TIMESTAMPTZ,
  subscription_start_date TIMESTAMPTZ,
  subscription_end_date TIMESTAMPTZ,
  razorpay_customer_id TEXT,
  razorpay_subscription_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Users can only read/update their own data
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- =====================================================
-- 2. CHAT MESSAGES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  response TEXT NOT NULL,
  scripture_references JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_chat_user_id ON chat_messages(user_id);
CREATE INDEX idx_chat_created_at ON chat_messages(created_at DESC);

-- Enable Row Level Security
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;

-- Users can only access their own messages
CREATE POLICY "Users can view own messages" ON chat_messages
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own messages" ON chat_messages
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- =====================================================
-- 3. BHAJANS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS bhajans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  artist TEXT,
  deity TEXT NOT NULL,
  language TEXT NOT NULL CHECK (language IN ('hindi', 'sanskrit', 'english')),
  audio_url TEXT,
  lyrics TEXT NOT NULL,
  meaning TEXT,
  duration INTEGER, -- Duration in seconds
  thumbnail_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for searching
CREATE INDEX idx_bhajans_deity ON bhajans(deity);
CREATE INDEX idx_bhajans_language ON bhajans(language);

-- Enable Row Level Security (public read access)
ALTER TABLE bhajans ENABLE ROW LEVEL SECURITY;

-- All authenticated users can read bhajans
CREATE POLICY "Authenticated users can view bhajans" ON bhajans
  FOR SELECT USING (auth.role() = 'authenticated');

-- =====================================================
-- 4. TEMPLES TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS temples (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  deity TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  phone TEXT,
  website TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for geographic search
CREATE INDEX idx_temples_location ON temples(latitude, longitude);
CREATE INDEX idx_temples_city ON temples(city);
CREATE INDEX idx_temples_deity ON temples(deity);

-- Enable Row Level Security (public read access)
ALTER TABLE temples ENABLE ROW LEVEL SECURITY;

-- All authenticated users can view temples
CREATE POLICY "Authenticated users can view temples" ON temples
  FOR SELECT USING (auth.role() = 'authenticated');

-- =====================================================
-- 5. SUBSCRIPTION PLANS TABLE
-- =====================================================
CREATE TABLE IF NOT EXISTS subscription_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE CHECK (name IN ('pro', 'premium')),
  price_inr INTEGER NOT NULL,
  razorpay_plan_id TEXT NOT NULL,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (public read access)
ALTER TABLE subscription_plans ENABLE ROW LEVEL SECURITY;

-- All users can view plans
CREATE POLICY "Anyone can view subscription plans" ON subscription_plans
  FOR SELECT USING (true);

-- =====================================================
-- 6. SCRIPTURE EMBEDDINGS TABLE (for RAG)
-- =====================================================
-- This table stores vector embeddings of scriptures for semantic search
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS scripture_embeddings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  text TEXT NOT NULL, -- The Sanskrit shloka
  translation TEXT NOT NULL, -- English/Hindi translation
  source TEXT NOT NULL, -- e.g., "Bhagavad Gita 2.47"
  context TEXT, -- Additional context
  embedding vector(1536), -- OpenAI embedding dimension
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for vector similarity search
CREATE INDEX ON scripture_embeddings USING ivfflat (embedding vector_cosine_ops)
  WITH (lists = 100);

-- Enable Row Level Security
ALTER TABLE scripture_embeddings ENABLE ROW LEVEL SECURITY;

-- All authenticated users can read scriptures
CREATE POLICY "Authenticated users can view scriptures" ON scripture_embeddings
  FOR SELECT USING (auth.role() = 'authenticated');

-- =====================================================
-- 7. FUNCTIONS & TRIGGERS
-- =====================================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to auto-update updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to check and update trial status
CREATE OR REPLACE FUNCTION check_trial_expiration()
RETURNS VOID AS $$
BEGIN
  UPDATE users
  SET subscription_tier = 'expired'
  WHERE subscription_tier = 'trial'
    AND trial_end_date < NOW();
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 8. INSERT DEFAULT DATA
-- =====================================================

-- Insert subscription plans
INSERT INTO subscription_plans (name, price_inr, razorpay_plan_id, features) VALUES
  ('pro', 199, 'plan_pro_monthly', 
   '["Unlimited AI Guru conversations", "Full Bhajans & Mantras library", "AI Image Recognition", "Temple locator", "Voice chat (Hindi + English)", "Priority support"]'::jsonb),
  ('premium', 399, 'plan_premium_monthly',
   '["Everything in Pro", "Advanced scripture analysis", "Personalized spiritual path", "Daily meditation reminders", "Exclusive content library", "VIP support"]'::jsonb)
ON CONFLICT (name) DO NOTHING;

-- Insert sample bhajans (add more as needed)
INSERT INTO bhajans (title, artist, deity, language, lyrics, meaning) VALUES
  ('Om Jai Jagdish Hare', 'Traditional', 'Vishnu', 'hindi', 
   'ओम जय जगदीश हरे, स्वामी जय जगदीश हरे। भक्त जनों के संकट, दास जनों के संकट, क्षण में दूर करे।',
   'A universal aarti praising Lord Vishnu as the remover of devotees'' troubles'),
  ('Hanuman Chalisa', 'Tulsidas', 'Hanuman', 'hindi',
   'श्री गुरु चरन सरोज रज, निज मन मुकुरु सुधारि। बरनउँ रघुबर बिमल जसु, जो दायकु फल चारि।',
   'Forty verses in praise of Lord Hanuman, bestowing strength and courage')
ON CONFLICT DO NOTHING;

-- =====================================================
-- 9. STORAGE BUCKETS
-- =====================================================
-- Run these commands in Supabase Storage to create buckets:
-- 1. Create 'bhajans' bucket for audio files
-- 2. Create 'temple-photos' bucket for temple images
-- 3. Set appropriate policies for public read access

-- =====================================================
-- SETUP COMPLETE
-- =====================================================
-- Next steps:
-- 1. Enable Email Auth in Supabase Dashboard
-- 2. Configure email templates
-- 3. Set up Razorpay webhooks
-- 4. Populate scripture_embeddings with vector data
-- 5. Upload bhajan audio files to storage
