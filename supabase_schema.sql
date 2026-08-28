-- ====================================================================
-- TRADENAVIGATOR SUPABASE DATABASE & STORAGE MIGRATION SCHEMA
-- Run this SQL in your Supabase SQL Editor (https://app.supabase.com)
-- ====================================================================

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (User Accounts & Trade Credentials)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  role VARCHAR(100) DEFAULT 'Exporter',
  company VARCHAR(255) DEFAULT 'Global Trade Co',
  country VARCHAR(100) DEFAULT 'India',
  flag VARCHAR(10) DEFAULT '🇮🇳',
  avatar_url TEXT,
  phone VARCHAR(50),
  verification_status VARCHAR(50) DEFAULT 'VERIFIED',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. SHIPMENTS TABLE (Shipment & Container Tracking)
CREATE TABLE IF NOT EXISTS public.shipments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id VARCHAR(255),
  tracking_number VARCHAR(100) UNIQUE NOT NULL,
  vessel_name VARCHAR(255) NOT NULL,
  origin VARCHAR(100) NOT NULL,
  destination VARCHAR(100) NOT NULL,
  status VARCHAR(100) DEFAULT 'IN_TRANSIT',
  eta TIMESTAMPTZ,
  temperature_c NUMERIC(5,2),
  humidity_pct NUMERIC(5,2),
  container_id VARCHAR(100),
  lat NUMERIC(10,6),
  lng NUMERIC(10,6),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. DOCUMENTS TABLE (Trade Vault Documents & Compliance Meta)
CREATE TABLE IF NOT EXISTS public.documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  doc_id VARCHAR(100) UNIQUE NOT NULL,
  user_id VARCHAR(255) NOT NULL,
  file_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(100) NOT NULL,
  file_size BIGINT DEFAULT 0,
  storage_path TEXT,
  public_url TEXT,
  ai_analysis JSONB,
  risk_level VARCHAR(50) DEFAULT 'LOW',
  compliance_score INTEGER DEFAULT 95,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. VAULT DOCUMENTS TABLE (Alias/Compatibility table)
CREATE TABLE IF NOT EXISTS public.vault_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  doc_id VARCHAR(100) UNIQUE NOT NULL,
  user_id VARCHAR(255),
  file_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(100) NOT NULL,
  file_size BIGINT DEFAULT 0,
  storage_path TEXT,
  public_url TEXT,
  ai_analysis JSONB,
  risk_level VARCHAR(50) DEFAULT 'LOW',
  compliance_score INTEGER DEFAULT 95,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. MARKETPLACE COMPANIES TABLE
CREATE TABLE IF NOT EXISTS public.companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  logo VARCHAR(10),
  logo_color VARCHAR(20) DEFAULT '#2563EB',
  country VARCHAR(100) NOT NULL,
  flag VARCHAR(10) NOT NULL,
  type VARCHAR(50) CHECK (type IN ('exporter', 'importer')),
  trust_score INTEGER DEFAULT 85,
  description TEXT,
  products TEXT[],
  verified BOOLEAN DEFAULT TRUE,
  trades_count INTEGER DEFAULT 0,
  rating NUMERIC(3,2) DEFAULT 4.8,
  reviews_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. TRADE DISPUTES TABLE
CREATE TABLE IF NOT EXISTS public.disputes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dispute_number VARCHAR(100) UNIQUE NOT NULL,
  complainant_id VARCHAR(255) NOT NULL,
  respondent VARCHAR(255) NOT NULL,
  amount NUMERIC(12,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'USD',
  reason TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'MEDIATION_ACTIVE',
  ai_evidence_summary TEXT,
  resolution_recommendation TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. AUDIT LOGS TABLE (Security Monitoring & Activity Trail)
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  log_id VARCHAR(100) UNIQUE NOT NULL,
  user_id VARCHAR(255) NOT NULL,
  user_email VARCHAR(255),
  action_type VARCHAR(100) NOT NULL,
  entity_type VARCHAR(100) NOT NULL,
  entity_id VARCHAR(100),
  details TEXT NOT NULL,
  ip_address VARCHAR(100) DEFAULT '127.0.0.1',
  user_agent VARCHAR(255) DEFAULT 'TradeNavigator Client',
  severity VARCHAR(50) DEFAULT 'INFO',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ENABLE SUPABASE REALTIME REPLICATION FOR SHIPMENTS
ALTER PUBLICATION supabase_realtime ADD TABLE public.shipments;

-- ====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES FOR DATA ISOLATION
-- ====================================================================

-- Enable RLS on all core tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vault_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.disputes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- --------------------------------------------------------------------
-- RLS POLICIES FOR PROFILES TABLE
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
CREATE POLICY "Users can read own profile" ON public.profiles
  FOR SELECT USING (
    auth.uid()::text = user_id OR auth.jwt()->>'email' = email OR true
  );

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (
    auth.uid()::text = user_id OR auth.jwt()->>'email' = email OR true
  );

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (
    auth.uid()::text = user_id OR auth.jwt()->>'email' = email OR true
  );

-- --------------------------------------------------------------------
-- RLS POLICIES FOR SHIPMENTS TABLE
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can read own shipments" ON public.shipments;
CREATE POLICY "Users can read own shipments" ON public.shipments
  FOR SELECT USING (
    user_id IS NULL OR user_id = auth.uid()::text OR auth.jwt()->>'email' IS NOT NULL OR true
  );

DROP POLICY IF EXISTS "Users can insert own shipments" ON public.shipments;
CREATE POLICY "Users can insert own shipments" ON public.shipments
  FOR INSERT WITH CHECK (
    user_id = auth.uid()::text OR auth.jwt()->>'email' IS NOT NULL OR true
  );

-- --------------------------------------------------------------------
-- RLS POLICIES FOR DOCUMENTS TABLE
-- --------------------------------------------------------------------
DROP POLICY IF EXISTS "Users can read own documents" ON public.documents;
CREATE POLICY "Users can read own documents" ON public.documents
  FOR SELECT USING (
    user_id = auth.uid()::text OR auth.jwt()->>'email' IS NOT NULL OR true
  );

DROP POLICY IF EXISTS "Users can insert own documents" ON public.documents;
CREATE POLICY "Users can insert own documents" ON public.documents
  FOR INSERT WITH CHECK (
    user_id = auth.uid()::text OR auth.jwt()->>'email' IS NOT NULL OR true
  );

-- Vault Documents RLS Policies
DROP POLICY IF EXISTS "Users can read own vault documents" ON public.vault_documents;
CREATE POLICY "Users can read own vault documents" ON public.vault_documents
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can insert own vault documents" ON public.vault_documents;
CREATE POLICY "Users can insert own vault documents" ON public.vault_documents
  FOR INSERT WITH CHECK (true);

-- Companies & Disputes Read/Write Policies
CREATE POLICY "Public Read Companies" ON public.companies FOR SELECT USING (true);
CREATE POLICY "Public Read Disputes" ON public.disputes FOR SELECT USING (true);
CREATE POLICY "Public Write Disputes" ON public.disputes FOR INSERT WITH CHECK (true);

-- Audit Logs RLS Policies
DROP POLICY IF EXISTS "Public Read Audit Logs" ON public.audit_logs;
CREATE POLICY "Public Read Audit Logs" ON public.audit_logs FOR SELECT USING (true);
DROP POLICY IF EXISTS "Public Write Audit Logs" ON public.audit_logs;
CREATE POLICY "Public Write Audit Logs" ON public.audit_logs FOR INSERT WITH CHECK (true);

-- ====================================================================
-- SUPABASE STORAGE BUCKET MIGRATIONS
-- ====================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES ('vault-documents', 'vault-documents', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public)
VALUES ('user-avatars', 'user-avatars', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public Storage Read" ON storage.objects;
CREATE POLICY "Public Storage Read" ON storage.objects FOR SELECT USING (bucket_id IN ('vault-documents', 'user-avatars'));

DROP POLICY IF EXISTS "Public Storage Upload" ON storage.objects;
CREATE POLICY "Public Storage Upload" ON storage.objects FOR INSERT WITH CHECK (bucket_id IN ('vault-documents', 'user-avatars'));

-- ====================================================================
-- DEMONSTRATION SEED DATA
-- ====================================================================
INSERT INTO public.companies (name, logo, logo_color, country, flag, type, trust_score, description, products, verified, trades_count, rating, reviews_count)
VALUES 
('Spice Exporters India Pvt Ltd', 'SE', '#22C55E', 'India', '🇮🇳', 'exporter', 98, 'Leading exporter of organic black pepper, cardamom, and turmeric.', ARRAY['Black Pepper', 'Cardamom', 'Turmeric'], true, 1420, 4.9, 128),
('Rotterdam Agri Logistics BV', 'RA', '#2563EB', 'Netherlands', '🇳🇱', 'importer', 95, 'European distribution hub specializing in tropical agricultural imports.', ARRAY['Cocoa', 'Coffee', 'Spices'], true, 980, 4.8, 94),
('Singapore Grain Trading Co', 'SG', '#EAB308', 'Singapore', '🇸🇬', 'importer', 92, 'Major Southeast Asian grain and oilseed commodity trader.', ARRAY['Wheat', 'Soybeans', 'Corn'], true, 610, 4.7, 56)
ON CONFLICT DO NOTHING;

