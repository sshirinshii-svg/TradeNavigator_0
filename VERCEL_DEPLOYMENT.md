# TradeNavigator Vercel Deployment & Stack Configuration Guide

This document provides complete, step-by-step instructions to deploy **TradeNavigator** (Frontend, Express Backend, Supabase Database, and Gemini AI) onto **Vercel**.

---

## 🏗️ Architecture Overview

| Component | Technology | Vercel Deployment Strategy |
| :--- | :--- | :--- |
| **Frontend** | React 19 + Vite + Tailwind CSS + Lucide Icons | Compiled static SPA assets served from `dist/` |
| **Backend API** | Node.js Express Server | Deployed as a Vercel Serverless Function via `api/index.ts` |
| **Database & Auth** | Supabase PostgreSQL + Auth RLS + Storage | Cloud-hosted database managed via Supabase Console |
| **AI Engine** | Google Gemini 2.5 Flash / 1.5 Pro (`@google/genai`) | Server-side API proxy routes (`/api/ai/*`) |
| **Error Tracking & Feedback** | Centralized Logger & Floating Widget | Supabase tables: `app_logs` and `user_feedback` |

---

## 🗄️ Database Setup (Supabase SQL Schema)

Before deploying to Vercel, run the following SQL queries in your **Supabase SQL Editor** to create the tables required for full persistent functionality:

```sql
-- 1. User Feedback Table (Bug Reports & Feature Suggestions)
CREATE TABLE IF NOT EXISTS public.user_feedback (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    feedback_type TEXT NOT NULL,
    subject TEXT NOT NULL,
    details TEXT NOT NULL,
    rating INTEGER DEFAULT 5,
    user_email TEXT,
    user_name TEXT,
    page_url TEXT
);

-- Enable RLS for User Feedback
ALTER TABLE public.user_feedback ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read feedback" ON public.user_feedback FOR SELECT USING (true);
CREATE POLICY "Allow public insert feedback" ON public.user_feedback FOR INSERT WITH CHECK (true);

-- 2. Application Error Logs Table (Centralized Error Tracking)
CREATE TABLE IF NOT EXISTS public.app_logs (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    log_level TEXT DEFAULT 'ERROR',
    message TEXT NOT NULL,
    stack_trace TEXT,
    component_name TEXT,
    url TEXT,
    user_id TEXT,
    user_agent TEXT
);

-- Enable RLS for Application Logs
ALTER TABLE public.app_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read logs" ON public.app_logs FOR SELECT USING (true);
CREATE POLICY "Allow public insert logs" ON public.app_logs FOR INSERT WITH CHECK (true);

-- 3. Trade Audit Logs Table
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    user_id TEXT,
    user_email TEXT,
    action_type TEXT NOT NULL,
    entity_type TEXT,
    entity_id TEXT,
    details TEXT,
    severity TEXT DEFAULT 'INFO'
);

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read audit_logs" ON public.audit_logs FOR SELECT USING (true);
CREATE POLICY "Allow public insert audit_logs" ON public.audit_logs FOR INSERT WITH CHECK (true);

-- 4. User Profiles Table
CREATE TABLE IF NOT EXISTS public.user_profiles (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    user_id TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    company_name TEXT,
    trade_role TEXT DEFAULT 'Exporter',
    country TEXT DEFAULT 'India',
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read user_profiles" ON public.user_profiles FOR SELECT USING (true);
CREATE POLICY "Allow public insert user_profiles" ON public.user_profiles FOR INSERT WITH CHECK (true);

-- 5. Shipments Table
CREATE TABLE IF NOT EXISTS public.shipments (
    id TEXT PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    tracking_number TEXT UNIQUE NOT NULL,
    vessel_name TEXT,
    origin TEXT,
    destination TEXT,
    container_id TEXT,
    status TEXT DEFAULT 'IN_TRANSIT',
    eta TIMESTAMPTZ,
    temperature_c NUMERIC,
    humidity_pct NUMERIC,
    user_id TEXT,
    lat NUMERIC,
    lng NUMERIC,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read shipments" ON public.shipments FOR SELECT USING (true);
CREATE POLICY "Allow public insert/update shipments" ON public.shipments FOR ALL USING (true);
```

---

## 🚀 Deploying to Vercel

### Step 1: Push Code to GitHub / Git Repository
Ensure your project repository contains `vercel.json` and `api/index.ts`.

### Step 2: Import Project in Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard) and click **"Add New..." -> "Project"**.
2. Select your repository.
3. Framework Preset: **Vite**.
4. Root Directory: `./`.

### Step 3: Configure Environment Variables in Vercel
In the Vercel **Environment Variables** panel, add the following variables:

| Variable Name | Description | Example Value |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Google Gemini API key for AI Assistant & Document OCR | `AIzaSy...` |
| `SUPABASE_URL` | Your Supabase Project URL | `https://xyz.supabase.co` |
| `SUPABASE_ANON_KEY` | Your Supabase Client Anon Key | `eyJhbGci...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Your Supabase Service Role Key | `eyJhbGci...` |
| `JWT_SECRET` | Secret key for custom JWT auth token verification | `super_secret_jwt_key_2026` |

### Step 4: Click Deploy!
Vercel will compile the Vite frontend SPA into `dist/` and wrap `server.ts` into a serverless function endpoint under `/api/*`.

---

## 🧪 Verification & Testing
1. **Frontend SPA Verification**: Visit `https://your-app.vercel.app/` - verify dashboard, live market ticker, and map renders seamlessly.
2. **Backend Health Check**: Visit `https://your-app.vercel.app/api/health` -> should return `{"status":"ok"}`.
3. **Feedback Button Test**: Click the **"Feedback & Bugs"** floating button at the bottom left -> submit a feature suggestion or bug report -> check Supabase `user_feedback` table.
4. **Error Tracking Test**: Open Browser DevTools Console -> test runtime errors -> check Supabase `app_logs` table.
5. **AI Assistant**: Test asking a trade question in the AI Chat tab -> verifies server-side Gemini 2.5 Flash execution.
