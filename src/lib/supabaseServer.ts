import { createClient, SupabaseClient } from '@supabase/supabase-js';

// In-memory fallback database when Supabase credentials are not configured yet
let inMemoryProfiles: Record<string, any>[] = [
  {
    id: "usr_default_1",
    user_id: "usr_101",
    email: "rajesh.kumar@spiceworld.in",
    name: "Rajesh Kumar",
    role: "Spice Exporter",
    company: "Spice World Exports Pvt Ltd",
    country: "India",
    flag: "🇮🇳",
    verification_status: "VERIFIED",
    created_at: new Date().toISOString()
  }
];

let inMemoryVaultDocuments: Record<string, any>[] = [
  {
    id: "doc_101",
    doc_id: "DOC-2026-BL882",
    file_name: "Bill_of_Lading_Pepper_4402.pdf",
    file_type: "Bill of Lading",
    file_size: 2450000,
    risk_level: "LOW",
    compliance_score: 98,
    uploaded_at: new Date().toISOString()
  }
];

let inMemoryDisputes: Record<string, any>[] = [];

let inMemoryAuditLogs: Record<string, any>[] = [
  {
    id: "log_001",
    log_id: "AUDIT-99201",
    user_id: "usr_101",
    user_email: "rajesh.kumar@spiceworld.in",
    action_type: "DOCUMENT_UPLOAD",
    entity_type: "Vault Document",
    entity_id: "DOC-2026-BL882",
    details: "Uploaded Bill_of_Lading_Pepper_4402.pdf to vault-documents storage bucket with compliance score 98%",
    ip_address: "152.57.12.88",
    user_agent: "Mozilla/5.0 (TradeNavigator App)",
    severity: "INFO",
    created_at: new Date(Date.now() - 3600000 * 2).toISOString()
  },
  {
    id: "log_002",
    log_id: "AUDIT-99202",
    user_id: "usr_101",
    user_email: "rajesh.kumar@spiceworld.in",
    action_type: "PROFILE_UPDATE",
    entity_type: "UserProfile",
    entity_id: "usr_101",
    details: "Updated business profile metadata & verified APEDA trade accreditation.",
    ip_address: "152.57.12.88",
    user_agent: "Mozilla/5.0 (TradeNavigator App)",
    severity: "INFO",
    created_at: new Date(Date.now() - 3600000 * 5).toISOString()
  },
  {
    id: "log_003",
    log_id: "AUDIT-99203",
    user_id: "usr_101",
    user_email: "rajesh.kumar@spiceworld.in",
    action_type: "SHIPMENT_CREATED",
    entity_type: "Shipment",
    entity_id: "SHP-88902",
    details: "Registered container MSCU-9928120 for vessel MSC Oscar (JNPT to Hamburg).",
    ip_address: "152.57.12.88",
    user_agent: "Mozilla/5.0 (TradeNavigator App)",
    severity: "SUCCESS",
    created_at: new Date(Date.now() - 3600000 * 12).toISOString()
  }
];

let inMemoryShipments: Record<string, any>[] = [
  {
    id: "shp_001",
    user_id: "usr_101",
    tracking_number: "TN-SHP-88901",
    vessel_name: "MSC Oscar (V.242A)",
    origin: "Jawaharlal Nehru Port (JNPT), India",
    destination: "Port of Hamburg, Germany",
    status: "IN_TRANSIT",
    eta: new Date(Date.now() + 86400000 * 6).toISOString(),
    temperature_c: 4.2,
    humidity_pct: 62.0,
    container_id: "MSCU-889210",
    lat: 12.8797,
    lng: 45.1230,
    created_at: new Date().toISOString()
  },
  {
    id: "shp_002",
    user_id: "usr_101",
    tracking_number: "TN-SHP-88902",
    vessel_name: "Maersk Mc-Kinney (V.109)",
    origin: "Port of Singapore",
    destination: "Rotterdam, Netherlands",
    status: "CUSTOMS_CLEARANCE",
    eta: new Date(Date.now() + 86400000 * 2).toISOString(),
    temperature_c: 5.0,
    humidity_pct: 58.5,
    container_id: "MAEU-440192",
    lat: 51.9244,
    lng: 4.4777,
    created_at: new Date().toISOString()
  }
];

let inMemoryUserFeedback: Record<string, any>[] = [
  {
    id: "fb_001",
    feedback_type: "Feature Suggestion",
    subject: "Automated Certificate of Origin auto-population",
    details: "It would be great if the AI document analyzer could automatically fill in the COO form fields directly from uploaded commercial invoices.",
    rating: 5,
    user_email: "rajesh.kumar@spiceworld.in",
    user_name: "Rajesh Kumar",
    page_url: "/vault",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  }
];

let inMemoryAppLogs: Record<string, any>[] = [
  {
    id: "log_app_001",
    log_level: "ERROR",
    message: "Failed to initialize WebSocket audio stream: Browser permission denied",
    stack_trace: "Error: NotAllowedError: Permission denied at VoiceLiveAssistantModal.tsx:142",
    component_name: "VoiceLiveAssistantModal",
    url: "/home",
    user_agent: "Mozilla/5.0 (TradeNavigator Web Client)",
    created_at: new Date(Date.now() - 3600000 * 3).toISOString()
  }
];

let supabaseInstance: SupabaseClient | null = null;

export function getSupabaseServerClient(): SupabaseClient | null {
  if (supabaseInstance) return supabaseInstance;

  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY;

  if (url && key && !url.includes("your-project.supabase.co")) {
    try {
      supabaseInstance = createClient(url, key, {
        auth: { persistSession: false }
      });
      console.log("🟢 Connected to Supabase Cloud Client successfully.");
      return supabaseInstance;
    } catch (e) {
      console.error("🔴 Failed to initialize Supabase client:", e);
    }
  }
  return null;
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseServerClient() !== null;
}

// ─── SUPABASE DATABASE HELPER METHODS ───

// 1. User Profiles
export async function dbGetUserProfile(userIdOrEmail: string) {
  const client = getSupabaseServerClient();
  if (client) {
    const { data, error } = await client
      .from('profiles')
      .select('*')
      .or(`user_id.eq.${userIdOrEmail},email.eq.${userIdOrEmail}`)
      .single();

    if (!error && data) return data;
  }

  // Fallback to in-memory store
  return inMemoryProfiles.find(p => p.user_id === userIdOrEmail || p.email === userIdOrEmail) || inMemoryProfiles[0];
}

export async function dbUpsertUserProfile(profileData: Record<string, any>) {
  const client = getSupabaseServerClient();
  if (client) {
    const { data, error } = await client
      .from('profiles')
      .upsert(profileData, { onConflict: 'email' })
      .select()
      .single();

    if (!error && data) return data;
  }

  // Fallback to in-memory store
  const existingIndex = inMemoryProfiles.findIndex(p => p.email === profileData.email || p.user_id === profileData.user_id);
  const updated = { ...profileData, updated_at: new Date().toISOString() };
  if (existingIndex >= 0) {
    inMemoryProfiles[existingIndex] = { ...inMemoryProfiles[existingIndex], ...updated };
  } else {
    inMemoryProfiles.push(updated);
  }
  return updated;
}

// 2. Vault Documents (Metadata & Storage Upload)
export async function dbGetVaultDocuments(userId?: string) {
  const client = getSupabaseServerClient();
  if (client) {
    let query = client.from('vault_documents').select('*').order('uploaded_at', { ascending: false });
    if (userId) query = query.eq('user_id', userId);
    const { data, error } = await query;
    if (!error && data) return data;
  }

  return inMemoryVaultDocuments;
}

export async function dbSaveVaultDocument(docData: Record<string, any>) {
  const client = getSupabaseServerClient();
  if (client) {
    const { data, error } = await client
      .from('vault_documents')
      .insert(docData)
      .select()
      .single();

    if (!error && data) return data;
  }

  inMemoryVaultDocuments.unshift(docData);
  return docData;
}

// 3. Storage File Upload to Supabase Storage Bucket
export async function storageUploadDocument(fileBuffer: Buffer, fileName: string, mimeType: string, bucket = 'vault-documents') {
  const client = getSupabaseServerClient();
  if (client) {
    const filePath = `uploads/${Date.now()}_${fileName.replace(/[^a-zA-Z0-9_.-]/g, '_')}`;
    const { data, error } = await client.storage
      .from(bucket)
      .upload(filePath, fileBuffer, {
        contentType: mimeType,
        upsert: true
      });

    if (!error && data) {
      const { data: publicUrlData } = client.storage.from(bucket).getPublicUrl(filePath);
      return {
        path: data.path,
        publicUrl: publicUrlData.publicUrl
      };
    } else {
      console.error("Supabase Storage upload error:", error);
    }
  }

  return {
    path: `local_simulated/${fileName}`,
    publicUrl: `https://storage.tradenavigator.local/simulated/${fileName}`
  };
}

// 4. Disputes
export async function dbGetDisputes() {
  const client = getSupabaseServerClient();
  if (client) {
    const { data, error } = await client.from('disputes').select('*').order('created_at', { ascending: false });
    if (!error && data) return data;
  }
  return inMemoryDisputes;
}

export async function dbSaveDispute(disputeData: Record<string, any>) {
  const client = getSupabaseServerClient();
  if (client) {
    const { data, error } = await client.from('disputes').insert(disputeData).select().single();
    if (!error && data) return data;
  }
  inMemoryDisputes.unshift(disputeData);
  return disputeData;
}

// 5. Audit Logs (Security Monitoring & Activity Trail)
export async function dbGetAuditLogs() {
  const client = getSupabaseServerClient();
  if (client) {
    const { data, error } = await client.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(100);
    if (!error && data) return data;
  }
  return inMemoryAuditLogs;
}

export async function dbSaveAuditLog(logData: Record<string, any>) {
  const client = getSupabaseServerClient();
  const newLog = {
    ...logData,
    log_id: logData.log_id || `AUDIT-${Date.now().toString().slice(-6)}`,
    created_at: new Date().toISOString()
  };

  if (client) {
    const { data, error } = await client.from('audit_logs').insert(newLog).select().single();
    if (!error && data) return data;
  }

  inMemoryAuditLogs.unshift(newLog);
  return newLog;
}

// 6. Shipments (Real-Time Container Tracking)
export async function dbGetShipments() {
  const client = getSupabaseServerClient();
  if (client) {
    const { data, error } = await client.from('shipments').select('*').order('created_at', { ascending: false });
    if (!error && data) return data;
  }
  return inMemoryShipments;
}

export async function dbSaveShipment(shipmentData: Record<string, any>) {
  const client = getSupabaseServerClient();
  const newShipment = {
    ...shipmentData,
    tracking_number: shipmentData.tracking_number || `TN-SHP-${Date.now().toString().slice(-5)}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  if (client) {
    const { data, error } = await client.from('shipments').insert(newShipment).select().single();
    if (!error && data) return data;
  }

  inMemoryShipments.unshift(newShipment);
  return newShipment;
}

export async function dbUpdateShipmentStatus(trackingNumber: string, status: string, notes?: string) {
  const client = getSupabaseServerClient();
  const updatedAt = new Date().toISOString();

  if (client) {
    const { data, error } = await client
      .from('shipments')
      .update({ status, updated_at: updatedAt })
      .eq('tracking_number', trackingNumber)
      .select()
      .single();

    if (!error && data) return data;
  }

  const found = inMemoryShipments.find(s => s.tracking_number === trackingNumber);
  if (found) {
    found.status = status;
    found.updated_at = updatedAt;
    return found;
  }
  return null;
}

// 7. User Feedback Submission (Bug Reports & Feature Suggestions)
export async function dbGetFeedback() {
  const client = getSupabaseServerClient();
  if (client) {
    const { data, error } = await client.from('user_feedback').select('*').order('created_at', { ascending: false });
    if (!error && data) return data;
  }
  return inMemoryUserFeedback;
}

export async function dbSaveFeedback(feedbackData: Record<string, any>) {
  const client = getSupabaseServerClient();
  const newFeedback = {
    ...feedbackData,
    id: feedbackData.id || `FB-${Date.now().toString().slice(-6)}`,
    created_at: new Date().toISOString()
  };

  if (client) {
    const { data, error } = await client.from('user_feedback').insert(newFeedback).select().single();
    if (!error && data) return data;
  }

  inMemoryUserFeedback.unshift(newFeedback);
  return newFeedback;
}

// 8. Application Error & Runtime Logs (Centralized Error Tracking)
export async function dbGetAppLogs() {
  const client = getSupabaseServerClient();
  if (client) {
    const { data, error } = await client.from('app_logs').select('*').order('created_at', { ascending: false }).limit(150);
    if (!error && data) return data;
  }
  return inMemoryAppLogs;
}

export async function dbSaveAppLog(logData: Record<string, any>) {
  const client = getSupabaseServerClient();
  const newLog = {
    ...logData,
    id: logData.id || `LOG-${Date.now().toString().slice(-6)}`,
    created_at: new Date().toISOString()
  };

  if (client) {
    const { data, error } = await client.from('app_logs').insert(newLog).select().single();
    if (!error && data) return data;
  }

  inMemoryAppLogs.unshift(newLog);
  return newLog;
}

