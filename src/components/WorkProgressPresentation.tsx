import React, { useState, useEffect } from "react";
import {
  FileText, Sparkles, Database, Shield, Truck, BarChart3,
  CheckCircle2, ArrowRight, ArrowLeft, ChevronRight, ChevronDown,
  Upload, Search, Building, Award, Eye, Download, Layers,
  AlertTriangle, BookOpen, Clock, Package, Globe, UserCheck,
  Check, RefreshCw, FileCheck, DollarSign, Filter, ShieldAlert,
  Sliders, Play, ExternalLink, Zap, HelpCircle
} from "lucide-react";

interface WorkProgressProps {
  nav?: (tab: string) => void;
  addToast?: (toast: any) => void;
}

export const WorkProgressPresentation: React.FC<WorkProgressProps> = ({ nav, addToast }) => {
  // Page / Slide State
  const [activePage, setActivePage] = useState<number>(1);
  const [viewMode, setViewMode] = useState<"slides" | "scroll">("slides");
  
  // Page 1 Interactive States
  const [kycDocs, setKycDocs] = useState({ gst: true, pan: true, iec: true, cert: false });
  const [isAdminVerified, setIsAdminVerified] = useState(false);
  const [aiTradeQuery, setAiTradeQuery] = useState("I want to export turmeric to Germany.");
  const [aiTradeResult, setAiTradeResult] = useState<boolean>(true);
  const [regProduct, setRegProduct] = useState("Turmeric");
  const [regCountry, setRegCountry] = useState("Germany");

  // Page 2 Interactive States
  const [selectedLogistics, setSelectedLogistics] = useState<"dhl" | "fedex" | "maersk">("dhl");
  const [selectedBuyer, setSelectedBuyer] = useState<number | null>(1);

  // Page 3 Interactive States
  const [trackingStep, setTrackingStep] = useState<number>(3); // 1..5

  // Page 4 Interactive States
  const [aiHoneyQuery, setAiHoneyQuery] = useState("Can I export honey to UAE");
  const [aiHoneyAns, setAiHoneyAns] = useState<boolean>(true);

  // Page 5 Interactive States
  const [fraudRisk, setFraudRisk] = useState<"low" | "high">("low");
  const [generatedDoc, setGeneratedDoc] = useState<"invoice" | "packing" | "coo" | null>(null);

  const totalPages = 5;

  const handleNextPage = () => {
    if (activePage < totalPages) setActivePage(prev => prev + 1);
  };

  const handlePrevPage = () => {
    if (activePage > 1) setActivePage(prev => prev - 1);
  };

  // Handle Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNextPage();
      if (e.key === "ArrowLeft") handlePrevPage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activePage]);

  // Page Titles Tracker
  const pdfPages = [
    {
      page: 1,
      title: "Page 1: Core Registration, AI Trade & Regulations",
      subhead: "User Registration & KYC • AI Trade Assistant • Regulation Engine",
      icon: UserCheck
    },
    {
      page: 2,
      title: "Page 2: Regulations, Buyer Matching & Logistics",
      subhead: "Certificates & FDA • Verified Buyer/Supplier Matching • Logistics Comparison",
      icon: Truck
    },
    {
      page: 3,
      title: "Page 3: Tracking, Learning Portal & Database Schema (Part 1)",
      subhead: "Order Tracking Workflow • Beginner Exporter Portal • Users, Products, Buyers Tables",
      icon: Database
    },
    {
      page: 4,
      title: "Page 4: Database Schema (Part 2) & AI Components (Part 1)",
      subhead: "Shipment, Regulations, Courses • AI Trade Assistant • Smart Partner Recommendation",
      icon: Sparkles
    },
    {
      page: 5,
      title: "Page 5: AI Components (Part 2), Fraud & Smart Docs",
      subhead: "Partner Recommendation • Fraud Detection • Smart Document Generator • Trade Risk",
      icon: ShieldAlert
    }
  ];

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "10px 0 60px" }}>
      
      {/* ─── HEADER / BANNER ─── */}
      <div style={{
        background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #2563EB 100%)",
        borderRadius: 24,
        padding: "32px 28px",
        color: "#FFFFFF",
        boxShadow: "0 20px 40px -15px rgba(37, 99, 235, 0.3)",
        position: "relative",
        overflow: "hidden",
        marginBottom: 24
      }}>
        <div style={{
          position: "absolute", top: -40, right: -40, width: 220, height: 220,
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.25) 0%, transparent 70%)",
          borderRadius: "50%"
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 20, position: "relative", zIndex: 2 }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 100, background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)", fontSize: 12, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", color: "#38BDF8", marginBottom: 12, border: "1px solid rgba(255,255,255,0.2)" }}>
              <FileText size={14} /> Interactive PDF Work Progress Specification
            </div>
            <h1 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 8px 0", letterSpacing: "-0.02em", color: "#FFFFFF" }}>
              Trade Navigator – Work Progress Report
            </h1>
            <p style={{ margin: 0, color: "#93C5FD", fontSize: 15, maxWidth: 780, lineHeight: 1.6 }}>
              Preserving 100% of PDF structure, page sequence, headings, bullet points, and workflow steps in a McKinsey/Apple-inspired light blue interactive presentation.
            </p>
          </div>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ background: "rgba(15, 23, 42, 0.6)", padding: "4px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.15)", display: "flex", gap: 4 }}>
              <button
                onClick={() => setViewMode("slides")}
                style={{
                  padding: "8px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 700, transition: "all 0.2s",
                  background: viewMode === "slides" ? "#2563EB" : "transparent",
                  color: "#FFFFFF"
                }}
              >
                🖥️ Slide View Mode
              </button>
              <button
                onClick={() => setViewMode("scroll")}
                style={{
                  padding: "8px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 700, transition: "all 0.2s",
                  background: viewMode === "scroll" ? "#2563EB" : "transparent",
                  color: "#FFFFFF"
                }}
              >
                📜 Full Page View
              </button>
            </div>

            <button
              onClick={() => {
                window.print();
                if (addToast) addToast({ id: Date.now(), type: "vault", title: "Print PDF", message: "Opening browser print dialogue...", severity: "info" });
              }}
              style={{
                padding: "10px 18px", borderRadius: 12, border: "1px solid #38BDF8", background: "rgba(56,189,248,0.15)", color: "#FFFFFF",
                fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, backdropFilter: "blur(4px)"
              }}
            >
              <Download size={15} /> Export PDF
            </button>
          </div>
        </div>

        {/* Work Progress Tracker Navigation Bar */}
        <div style={{ marginTop: 28, background: "rgba(15, 23, 42, 0.5)", borderRadius: 16, padding: "16px", border: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", color: "#93C5FD" }}>
              Work Progress Tracker ({activePage}/{totalPages} Pages Completed)
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#38BDF8" }}>
              {Math.round((activePage / totalPages) * 100)}% Preserved Sequence
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 8 }}>
            {pdfPages.map((p) => {
              const isActive = activePage === p.page;
              const isPast = activePage > p.page;
              const Icon = p.icon;
              return (
                <button
                  key={p.page}
                  onClick={() => {
                    setActivePage(p.page);
                    if (viewMode === "scroll") {
                      const el = document.getElementById(`pdf-page-${p.page}`);
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 10,
                    border: isActive ? "2px solid #38BDF8" : "1px solid rgba(255,255,255,0.12)",
                    background: isActive ? "rgba(37, 99, 235, 0.8)" : isPast ? "rgba(16, 185, 129, 0.2)" : "rgba(30, 41, 59, 0.6)",
                    color: "white",
                    cursor: "pointer",
                    textAlign: "left",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    transition: "all 0.2s"
                  }}
                >
                  <div style={{
                    width: 24, height: 24, borderRadius: "50%",
                    background: isPast ? "#10B981" : isActive ? "#38BDF8" : "#334155",
                    color: isPast || isActive ? "#0F172A" : "#94A3B8",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 11, fontWeight: 800, flexShrink: 0
                  }}>
                    {isPast ? "✓" : p.page}
                  </div>
                  <div style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>Page {p.page}</div>
                    <div style={{ fontSize: 10, color: "#93C5FD", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {p.subhead.split("•")[0]}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Slide Navigation Control Bar (Slide Mode) */}
      {viewMode === "slides" && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20, background: "#EFF6FF", padding: "12px 20px", borderRadius: 16, border: "1px solid #BFDBFE" }}>
          <button
            onClick={handlePrevPage}
            disabled={activePage === 1}
            style={{
              padding: "10px 18px", borderRadius: 10, border: "1px solid #93C5FD",
              background: activePage === 1 ? "#E2E8F0" : "#FFFFFF",
              color: activePage === 1 ? "#94A3B8" : "#1E40AF",
              fontWeight: 700, fontSize: 13, cursor: activePage === 1 ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", gap: 6
            }}
          >
            <ArrowLeft size={16} /> Previous Section (Page {activePage > 1 ? activePage - 1 : 1})
          </button>

          <div style={{ textAlign: "center" }}>
            <span style={{ fontSize: 14, fontWeight: 800, color: "#1E3A8A" }}>
              PDF Section {activePage} of {totalPages}
            </span>
            <div style={{ fontSize: 11, color: "#3B82F6", marginTop: 2 }}>
              {pdfPages[activePage - 1].title}
            </div>
          </div>

          <button
            onClick={handleNextPage}
            disabled={activePage === totalPages}
            style={{
              padding: "10px 18px", borderRadius: 10, border: "none",
              background: activePage === totalPages ? "#CBD5E1" : "linear-gradient(135deg, #2563EB, #1D4ED8)",
              color: "#FFFFFF", fontWeight: 700, fontSize: 13,
              cursor: activePage === totalPages ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", gap: 6, boxShadow: activePage === totalPages ? "none" : "0 4px 12px rgba(37, 99, 235, 0.3)"
            }}
          >
            Next Section (Page {activePage < totalPages ? activePage + 1 : totalPages}) <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────── */}
      {/* PAGE 1 CONTENT */}
      {/* ─────────────────────────────────────────────────────────── */}
      {(viewMode === "scroll" || activePage === 1) && (
        <div id="pdf-page-1" style={{
          background: "#FFFFFF", borderRadius: 20, border: "1px solid #BFDBFE",
          padding: "32px", marginBottom: 32, boxShadow: "0 10px 30px -10px rgba(37, 99, 235, 0.08)"
        }}>
          {/* Section Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, borderBottom: "2px solid #E0F2FE", paddingBottom: 16 }}>
            <div style={{ background: "#DBEAFE", color: "#1D4ED8", width: 42, height: 42, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18 }}>
              P1
            </div>
            <div>
              <span style={{ background: "#EFF6FF", color: "#2563EB", padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>
                PDF Page 1 • Core Platform Setup
              </span>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", margin: "4px 0 0 0" }}>
                Trade Navigator – Modules
              </h2>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            
            {/* Module 1 – User Registration & KYC */}
            <div style={{ background: "linear-gradient(180deg, #F0F9FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BAE6FD", padding: "24px", position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ background: "#0284C7", color: "white", width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <UserCheck size={18} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0369A1", margin: 0 }}>
                  Module 1 – User Registration & KYC
                </h3>
              </div>

              <p style={{ fontSize: 14, color: "#334155", fontWeight: 600, margin: "0 0 14px 0" }}>
                Every business creates an account.
              </p>

              <div style={{ background: "#FFFFFF", borderRadius: 12, border: "1px solid #E0F2FE", padding: "16px", marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#0284C7", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
                  <Upload size={14} /> Upload Required Documents
                </div>
                <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, fontSize: 13, color: "#1E293B" }}>
                  <li style={{ fontWeight: 600 }}>GST</li>
                  <li style={{ fontWeight: 600 }}>PAN</li>
                  <li style={{ fontWeight: 600 }}>IEC (Import Export Code)</li>
                  <li style={{ fontWeight: 600 }}>Business Certificate</li>
                </ul>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 8, borderTop: "1px dashed #BAE6FD" }}>
                <div style={{ fontSize: 13, color: "#0369A1", fontWeight: 700, display: "flex", alignItems: "center", gap: 8 }}>
                  <Shield size={16} color="#0284C7" /> Admin verifies.
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyBetween: "space-between", background: isAdminVerified ? "#ECFDF5" : "#EFF6FF", padding: "10px 14px", borderRadius: 10, border: isAdminVerified ? "1px solid #6EE7B7" : "1px solid #BFDBFE" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, color: isAdminVerified ? "#065F46" : "#1E40AF", fontSize: 13, fontWeight: 800 }}>
                    <CheckCircle2 size={18} color={isAdminVerified ? "#059669" : "#2563EB"} />
                    {isAdminVerified ? "Verified Badge Active ✓" : "Verified badge is shown."}
                  </div>
                  <button
                    onClick={() => {
                      setIsAdminVerified(!isAdminVerified);
                      if (addToast) addToast({ id: Date.now(), type: "vault", title: "KYC Verification", message: isAdminVerified ? "Verification reset." : "Admin verified successfully!", severity: "success" });
                    }}
                    style={{
                      marginLeft: "auto", padding: "4px 10px", borderRadius: 6, border: "none",
                      background: isAdminVerified ? "#059669" : "#2563EB", color: "white", fontSize: 11, fontWeight: 700, cursor: "pointer"
                    }}
                  >
                    {isAdminVerified ? "Verified" : "Verify Admin"}
                  </button>
                </div>
              </div>
            </div>

            {/* Module 2 – AI Trade */}
            <div style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BFDBFE", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ background: "#2563EB", color: "white", width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Sparkles size={18} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: "#1E40AF", margin: 0 }}>
                  Module 2 – AI Trade
                </h3>
              </div>

              {/* User Prompt */}
              <div style={{ background: "#DBEAFE", borderRadius: 12, padding: "14px", marginBottom: 16, borderLeft: "4px solid #2563EB" }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: "#1D4ED8", textTransform: "uppercase", marginBottom: 4 }}>
                  User asks
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", fontStyle: "italic" }}>
                  "{aiTradeQuery}"
                </div>
              </div>

              {/* AI Reply Card */}
              <div style={{ background: "#FFFFFF", borderRadius: 12, border: "1px solid #93C5FD", padding: "16px", boxShadow: "0 4px 12px rgba(37,99,235,0.06)" }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
                  <Zap size={14} /> AI replies
                </div>
                <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, fontSize: 13, color: "#1E293B" }}>
                  <li style={{ fontWeight: 600 }}>Required documents</li>
                  <li style={{ fontWeight: 600 }}>Duty</li>
                  <li style={{ fontWeight: 600 }}>GST</li>
                  <li style={{ fontWeight: 600 }}>Certifications</li>
                  <li style={{ fontWeight: 600 }}>Packaging requirements</li>
                  <li style={{ fontWeight: 600 }}>Shipping suggestions</li>
                </ul>
              </div>
            </div>

            {/* Module 3 – Regulation Engine (Part 1) */}
            <div style={{ background: "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #CBD5E1", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ background: "#475569", color: "white", width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BookOpen size={18} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: "#1E293B", margin: 0 }}>
                  Module 3 – Regulation Engine
                </h3>
              </div>

              <p style={{ fontSize: 13, color: "#475569", fontWeight: 600, margin: "0 0 14px 0", background: "#F1F5F9", padding: "8px 12px", borderRadius: 8 }}>
                Instead of searching government websites
              </p>

              <div style={{ background: "#FFFFFF", borderRadius: 12, border: "1px solid #E2E8F0", padding: "14px", marginBottom: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#475569", textTransform: "uppercase", marginBottom: 8 }}>
                  user enters
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, color: "#0F172A" }}>
                    <span style={{ color: "#3B82F6" }}>•</span> Product: <span style={{ background: "#EFF6FF", padding: "2px 8px", borderRadius: 6, color: "#1D4ED8" }}>{regProduct}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, color: "#0F172A" }}>
                    <span style={{ color: "#3B82F6" }}>•</span> Destination Country: <span style={{ background: "#EFF6FF", padding: "2px 8px", borderRadius: 6, color: "#1D4ED8" }}>{regCountry}</span>
                  </div>
                </div>
              </div>

              <div style={{ background: "#ECFDF5", borderRadius: 12, border: "1px solid #A7F3D0", padding: "14px" }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#047857", textTransform: "uppercase", marginBottom: 6 }}>
                  System shows
                </div>
                <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, fontWeight: 700, color: "#065F46" }}>
                  <li>Export duty</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────── */}
      {/* PAGE 2 CONTENT */}
      {/* ─────────────────────────────────────────────────────────── */}
      {(viewMode === "scroll" || activePage === 2) && (
        <div id="pdf-page-2" style={{
          background: "#FFFFFF", borderRadius: 20, border: "1px solid #BFDBFE",
          padding: "32px", marginBottom: 32, boxShadow: "0 10px 30px -10px rgba(37, 99, 235, 0.08)"
        }}>
          {/* Section Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, borderBottom: "2px solid #E0F2FE", paddingBottom: 16 }}>
            <div style={{ background: "#DBEAFE", color: "#1D4ED8", width: 42, height: 42, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18 }}>
              P2
            </div>
            <div>
              <span style={{ background: "#EFF6FF", color: "#2563EB", padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>
                PDF Page 2 • Compliance & Freight Execution
              </span>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", margin: "4px 0 0 0" }}>
                Trade Navigator – Modules (Continued)
              </h2>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            
            {/* Module 3 Continued – Required Certificates */}
            <div style={{ background: "linear-gradient(180deg, #F0F9FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BAE6FD", padding: "24px" }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#0369A1", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 12 }}>
                Module 3 (Continued) – Compliance Output
              </div>
              <div style={{ background: "#FFFFFF", borderRadius: 12, border: "1px solid #BAE6FD", padding: "18px" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0284C7", marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
                  <FileCheck size={16} /> Required certificates
                </div>
                <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 10, fontSize: 13, color: "#0F172A" }}>
                  <li style={{ fontWeight: 700 }}>FDA approval</li>
                  <li style={{ fontWeight: 700 }}>Documents</li>
                  <li style={{ fontWeight: 700 }}>Customs rules</li>
                </ul>
              </div>
            </div>

            {/* Module 4 – Buyer & Supplier Matching */}
            <div style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BFDBFE", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ background: "#2563EB", color: "white", width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Building size={18} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: "#1E40AF", margin: 0 }}>
                  Module 4 – Buyer & Supplier Matching
                </h3>
              </div>

              <div style={{ background: "#3B82F6", color: "white", padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 700, marginBottom: 14, display: "inline-block" }}>
                Exporter - Needs Buyer
              </div>

              <div style={{ background: "#FFFFFF", borderRadius: 12, border: "1px solid #93C5FD", padding: "16px" }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#1D4ED8", marginBottom: 6 }}>
                  System recommends Verified buyers based on:
                </div>
                <ul style={{ margin: "10px 0 0 0", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, fontSize: 13, color: "#1E293B" }}>
                  <li style={{ fontWeight: 600 }}>Product</li>
                  <li style={{ fontWeight: 600 }}>Country</li>
                  <li style={{ fontWeight: 600 }}>Ratings</li>
                  <li style={{ fontWeight: 600 }}>Trade history</li>
                  <li style={{ fontWeight: 600 }}>Success rate</li>
                </ul>
              </div>
            </div>

            {/* Module 5 – Logistics */}
            <div style={{ background: "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #CBD5E1", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ background: "#0F172A", color: "white", width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Truck size={18} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", margin: 0 }}>
                  Module 5 – Logistics
                </h3>
              </div>

              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#475569", textTransform: "uppercase", marginBottom: 8 }}>
                  User selects
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {(["DHL", "FedEx", "Maersk"] as const).map((carrier) => (
                    <button
                      key={carrier}
                      onClick={() => setSelectedLogistics(carrier.toLowerCase() as any)}
                      style={{
                        flex: 1, padding: "8px 10px", borderRadius: 8,
                        border: selectedLogistics === carrier.toLowerCase() ? "2px solid #2563EB" : "1px solid #CBD5E1",
                        background: selectedLogistics === carrier.toLowerCase() ? "#EFF6FF" : "#FFFFFF",
                        color: selectedLogistics === carrier.toLowerCase() ? "#1D4ED8" : "#475569",
                        fontWeight: 800, fontSize: 12, cursor: "pointer"
                      }}
                    >
                      {carrier}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ background: "#FFFFFF", borderRadius: 12, border: "1px solid #E2E8F0", padding: "16px", marginBottom: 14 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#2563EB", textTransform: "uppercase", marginBottom: 8 }}>
                  System compares
                </div>
                <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, fontSize: 13, color: "#0F172A" }}>
                  <li style={{ fontWeight: 700 }}>Cost</li>
                  <li style={{ fontWeight: 700 }}>Delivery Time</li>
                  <li style={{ fontWeight: 700 }}>Rating</li>
                </ul>
              </div>

              <div style={{ background: "#ECFDF5", padding: "12px 16px", borderRadius: 10, border: "1px solid #6EE7B7", color: "#065F46", fontSize: 13, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span>Then books shipment.</span>
                <span style={{ fontSize: 11, background: "#059669", color: "white", padding: "2px 8px", borderRadius: 4 }}>Active Booking</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────── */}
      {/* PAGE 3 CONTENT */}
      {/* ─────────────────────────────────────────────────────────── */}
      {(viewMode === "scroll" || activePage === 3) && (
        <div id="pdf-page-3" style={{
          background: "#FFFFFF", borderRadius: 20, border: "1px solid #BFDBFE",
          padding: "32px", marginBottom: 32, boxShadow: "0 10px 30px -10px rgba(37, 99, 235, 0.08)"
        }}>
          {/* Section Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, borderBottom: "2px solid #E0F2FE", paddingBottom: 16 }}>
            <div style={{ background: "#DBEAFE", color: "#1D4ED8", width: 42, height: 42, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18 }}>
              P3
            </div>
            <div>
              <span style={{ background: "#EFF6FF", color: "#2563EB", padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>
                PDF Page 3 • Tracking, Learning & Data Architecture
              </span>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", margin: "4px 0 0 0" }}>
                Trade Navigator – Modules & Database Design
              </h2>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24, marginBottom: 32 }}>
            
            {/* Module 6 – Shipment Tracking */}
            <div style={{ background: "linear-gradient(180deg, #F0F9FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BAE6FD", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ background: "#0284C7", color: "white", width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Package size={18} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: "#0369A1", margin: 0 }}>
                  Module 6 – Shipment Tracking
                </h3>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { step: 1, label: "Order Confirmed" },
                  { step: 2, label: "Picked" },
                  { step: 3, label: "Customs" },
                  { step: 4, label: "In Transit" },
                  { step: 5, label: "Delivered" }
                ].map((s) => (
                  <div
                    key={s.step}
                    onClick={() => setTrackingStep(s.step)}
                    style={{
                      display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", borderRadius: 10, cursor: "pointer",
                      background: trackingStep >= s.step ? "#EFF6FF" : "#F8FAFC",
                      border: trackingStep >= s.step ? "1px solid #93C5FD" : "1px solid #E2E8F0",
                      transition: "all 0.2s"
                    }}
                  >
                    <div style={{
                      width: 24, height: 24, borderRadius: "50%",
                      background: trackingStep >= s.step ? "#2563EB" : "#94A3B8", color: "white",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800
                    }}>
                      {trackingStep > s.step ? "✓" : s.step}
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: trackingStep >= s.step ? "#1D4ED8" : "#475569" }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Module 7 – Learning Portal */}
            <div style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BFDBFE", padding: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ background: "#2563EB", color: "white", width: 32, height: 32, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BookOpen size={18} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 800, color: "#1E40AF", margin: 0 }}>
                  Module 7 – Learning Portal
                </h3>
              </div>

              <div style={{ background: "#DBEAFE", padding: "10px 14px", borderRadius: 10, fontSize: 14, fontWeight: 800, color: "#1D4ED8", marginBottom: 14 }}>
                Beginner exporter?
              </div>

              <div style={{ fontSize: 13, fontWeight: 800, color: "#2563EB", textTransform: "uppercase", marginBottom: 8 }}>
                Watch
              </div>

              <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8, fontSize: 14, color: "#0F172A" }}>
                <li style={{ fontWeight: 700 }}>Export videos</li>
                <li style={{ fontWeight: 700 }}>Courses</li>
                <li style={{ fontWeight: 700 }}>Documentation</li>
                <li style={{ fontWeight: 700 }}>Internship opportunities</li>
              </ul>
            </div>

          </div>

          {/* Database Design Header */}
          <div style={{ background: "#F1F5F9", borderRadius: 16, padding: "20px 24px", border: "1px solid #CBD5E1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Database size={20} color="#0F172A" />
              <h3 style={{ fontSize: 20, fontWeight: 800, color: "#0F172A", margin: 0 }}>
                Database Design
              </h3>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
              
              {/* Users Table */}
              <div style={{ background: "#FFFFFF", padding: "16px", borderRadius: 12, border: "1px solid #93C5FD" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#2563EB", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                  ➤ Users
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#1E293B", display: "flex", flexDirection: "column", gap: 4 }}>
                  <li style={{ fontWeight: 600 }}>UserID</li>
                  <li style={{ fontWeight: 600 }}>Company Name</li>
                  <li style={{ fontWeight: 600 }}>IEC</li>
                  <li style={{ fontWeight: 600 }}>GST</li>
                  <li style={{ fontWeight: 600 }}>Country</li>
                </ul>
              </div>

              {/* Products Table */}
              <div style={{ background: "#FFFFFF", padding: "16px", borderRadius: 12, border: "1px solid #93C5FD" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#2563EB", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                  ➤ Products
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#1E293B", display: "flex", flexDirection: "column", gap: 4 }}>
                  <li style={{ fontWeight: 600 }}>Product ID</li>
                  <li style={{ fontWeight: 600 }}>HS Code</li>
                  <li style={{ fontWeight: 600 }}>Category</li>
                </ul>
              </div>

              {/* Buyers Table */}
              <div style={{ background: "#FFFFFF", padding: "16px", borderRadius: 12, border: "1px solid #93C5FD" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#2563EB", marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                  ➤ Buyers
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#1E293B", display: "flex", flexDirection: "column", gap: 4 }}>
                  <li style={{ fontWeight: 600 }}>Company</li>
                  <li style={{ fontWeight: 600 }}>Country</li>
                  <li style={{ fontWeight: 600 }}>Rating</li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────── */}
      {/* PAGE 4 CONTENT */}
      {/* ─────────────────────────────────────────────────────────── */}
      {(viewMode === "scroll" || activePage === 4) && (
        <div id="pdf-page-4" style={{
          background: "#FFFFFF", borderRadius: 20, border: "1px solid #BFDBFE",
          padding: "32px", marginBottom: 32, boxShadow: "0 10px 30px -10px rgba(37, 99, 235, 0.08)"
        }}>
          {/* Section Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, borderBottom: "2px solid #E0F2FE", paddingBottom: 16 }}>
            <div style={{ background: "#DBEAFE", color: "#1D4ED8", width: 42, height: 42, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18 }}>
              P4
            </div>
            <div>
              <span style={{ background: "#EFF6FF", color: "#2563EB", padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>
                PDF Page 4 • Database Entities & AI Systems
              </span>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", margin: "4px 0 0 0" }}>
                Database Design (Cont.) & AI Components
              </h2>
            </div>
          </div>

          {/* Database Design Continued */}
          <div style={{ background: "#F8FAFC", borderRadius: 16, padding: "20px 24px", border: "1px solid #E2E8F0", marginBottom: 28 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: "#475569", textTransform: "uppercase", marginBottom: 14 }}>
              Database Design (Continued)
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
              
              {/* Shipment Table */}
              <div style={{ background: "#FFFFFF", padding: "16px", borderRadius: 12, border: "1px solid #CBD5E1" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A", marginBottom: 8 }}>
                  ➤ Shipment
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#334155", display: "flex", flexDirection: "column", gap: 4 }}>
                  <li style={{ fontWeight: 600 }}>Shipment ID</li>
                  <li style={{ fontWeight: 600 }}>Logistics</li>
                  <li style={{ fontWeight: 600 }}>Tracking Number</li>
                </ul>
              </div>

              {/* Regulations Table */}
              <div style={{ background: "#FFFFFF", padding: "16px", borderRadius: 12, border: "1px solid #CBD5E1" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A", marginBottom: 8 }}>
                  ➤ Regulations
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#334155", display: "flex", flexDirection: "column", gap: 4 }}>
                  <li style={{ fontWeight: 600 }}>Country</li>
                  <li style={{ fontWeight: 600 }}>Product</li>
                  <li style={{ fontWeight: 600 }}>Duty</li>
                  <li style={{ fontWeight: 600 }}>Documents</li>
                </ul>
              </div>

              {/* Courses Table */}
              <div style={{ background: "#FFFFFF", padding: "16px", borderRadius: 12, border: "1px solid #CBD5E1" }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: "#0F172A", marginBottom: 8 }}>
                  ➤ Courses
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#334155", display: "flex", flexDirection: "column", gap: 4 }}>
                  <li style={{ fontWeight: 600 }}>Title</li>
                  <li style={{ fontWeight: 600 }}>Video</li>
                  <li style={{ fontWeight: 600 }}>Duration</li>
                </ul>
              </div>

            </div>
          </div>

          {/* AI Components Section Header */}
          <div style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)", borderRadius: 16, padding: "20px 24px", color: "white", marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Sparkles size={22} color="#38BDF8" />
              <h3 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: "white" }}>
                AI Components
              </h3>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            
            {/* AI Trade Assistant */}
            <div style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BFDBFE", padding: "24px" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#1E40AF", marginBottom: 14 }}>
                ➤ AI Trade Assistant
              </div>

              <div style={{ background: "#DBEAFE", padding: "12px 16px", borderRadius: 10, marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 800, color: "#1D4ED8", textTransform: "uppercase" }}>User asks</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", fontStyle: "italic", marginTop: 4 }}>
                  "Can I export honey to UAE"
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8, background: "#FFFFFF", padding: "14px", borderRadius: 12, border: "1px solid #93C5FD" }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#2563EB", display: "flex", alignItems: "center", gap: 6 }}>
                  <Search size={14} /> AI searches regulations
                </div>
                <div style={{ fontSize: 13, fontWeight: 800, color: "#059669", display: "flex", alignItems: "center", gap: 6, paddingTop: 6, borderTop: "1px dashed #BFDBFE" }}>
                  <CheckCircle2 size={14} /> Returns answer
                </div>
              </div>
            </div>

            {/* Smart Partner Recommendation */}
            <div style={{ background: "linear-gradient(180deg, #F0F9FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BAE6FD", padding: "24px" }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: "#0369A1", marginBottom: 14 }}>
                ➤ Smart Partner Recommendation
              </div>

              <div style={{ background: "#FFFFFF", padding: "16px", borderRadius: 12, border: "1px solid #BAE6FD" }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "#0284C7", textTransform: "uppercase", marginBottom: 8 }}>
                  AI compares
                </div>
                <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6, fontSize: 13, color: "#0F172A" }}>
                  <li style={{ fontWeight: 700 }}>Product category</li>
                  <li style={{ fontWeight: 700 }}>Country</li>
                  <li style={{ fontWeight: 700 }}>Previous trades</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────── */}
      {/* PAGE 5 CONTENT */}
      {/* ─────────────────────────────────────────────────────────── */}
      {(viewMode === "scroll" || activePage === 5) && (
        <div id="pdf-page-5" style={{
          background: "#FFFFFF", borderRadius: 20, border: "1px solid #BFDBFE",
          padding: "32px", marginBottom: 32, boxShadow: "0 10px 30px -10px rgba(37, 99, 235, 0.08)"
        }}>
          {/* Section Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24, borderBottom: "2px solid #E0F2FE", paddingBottom: 16 }}>
            <div style={{ background: "#DBEAFE", color: "#1D4ED8", width: 42, height: 42, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18 }}>
              P5
            </div>
            <div>
              <span style={{ background: "#EFF6FF", color: "#2563EB", padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 700, textTransform: "uppercase" }}>
                PDF Page 5 • Advanced AI, Fraud & Smart Generation
              </span>
              <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", margin: "4px 0 0 0" }}>
                AI Components (Cont.) & Risk Engine
              </h2>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, marginBottom: 24 }}>
            
            {/* Smart Partner Recommendation (Part 2) */}
            <div style={{ background: "linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BFDBFE", padding: "20px" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#1E40AF", marginBottom: 10 }}>
                ➤ Smart Partner Recommendation (Cont.)
              </div>
              <ul style={{ margin: "0 0 12px 0", paddingLeft: 20, fontSize: 13, color: "#1E293B", display: "flex", flexDirection: "column", gap: 4 }}>
                <li style={{ fontWeight: 600 }}>Ratings</li>
                <li style={{ fontWeight: 600 }}>Volume</li>
              </ul>
              <div style={{ background: "#DBEAFE", padding: "10px 14px", borderRadius: 10, fontSize: 13, fontWeight: 800, color: "#1D4ED8" }}>
                Then recommends <br /><span style={{ fontSize: 15, color: "#0F172A" }}>Best buyers.</span>
              </div>
            </div>

            {/* Fraud Detection */}
            <div style={{ background: "linear-gradient(180deg, #FEF2F2 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #FECACA", padding: "20px" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#991B1B", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
                <ShieldAlert size={18} /> ➤ Fraud Detection
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#B91C1C", textTransform: "uppercase", marginBottom: 6 }}>
                System checks
              </div>
              <ul style={{ margin: "0 0 12px 0", paddingLeft: 20, fontSize: 13, color: "#0F172A", display: "flex", flexDirection: "column", gap: 4 }}>
                <li style={{ fontWeight: 600 }}>Fake companies</li>
                <li style={{ fontWeight: 600 }}>Suspicious ratings</li>
                <li style={{ fontWeight: 600 }}>Duplicate businesses</li>
                <li style={{ fontWeight: 600 }}>Blacklisted traders</li>
              </ul>
              <div style={{ background: "#FEE2E2", padding: "8px 12px", borderRadius: 8, fontSize: 12, fontWeight: 800, color: "#7F1D1D" }}>
                If risk is high, show warning.
              </div>
            </div>

            {/* Smart Document Generator */}
            <div style={{ background: "linear-gradient(180deg, #ECFDF5 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #A7F3D0", padding: "20px" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#065F46", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}>
                <FileCheck size={18} /> ➤ Smart Document Generator
              </div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#047857", fontStyle: "italic", marginBottom: 10, background: "#D1FAE5", padding: "6px 10px", borderRadius: 6 }}>
                This is a feature I strongly recommend adding.
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#065F46", textTransform: "uppercase", marginBottom: 4 }}>
                Instead of manually creating
              </div>
              <ul style={{ margin: "0 0 10px 0", paddingLeft: 20, fontSize: 13, color: "#0F172A", display: "flex", flexDirection: "column", gap: 4 }}>
                <li style={{ fontWeight: 600 }}>Invoice</li>
                <li style={{ fontWeight: 600 }}>Packing List</li>
                <li style={{ fontWeight: 600 }}>Certificate of Origin</li>
              </ul>
              <div style={{ background: "#059669", color: "white", padding: "8px 12px", borderRadius: 8, fontSize: 12, fontWeight: 800, textAlign: "center" }}>
                AI generates templates automatically
              </div>
            </div>

          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            
            {/* Product Recommendation */}
            <div style={{ background: "linear-gradient(180deg, #F0F9FF 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #BAE6FD", padding: "20px" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#0369A1", marginBottom: 10 }}>
                ➤ Product Recommendation
              </div>
              <div style={{ fontSize: 12, fontWeight: 800, color: "#0284C7", textTransform: "uppercase", marginBottom: 6 }}>
                AI suggests
              </div>
              <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, color: "#0F172A" }}>
                <li style={{ fontWeight: 700 }}>Countries where demand is increasing</li>
              </ul>
            </div>

            {/* Trade Risk Score */}
            <div style={{ background: "linear-gradient(180deg, #FFFBEB 0%, #FFFFFF 100%)", borderRadius: 16, border: "1px solid #FDE68A", padding: "20px" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: "#92400E", marginBottom: 10 }}>
                ➤ Trade Risk Score
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: "#78350F", marginBottom: 6 }}>
                UKK
              </div>
              <div style={{ background: "#FEF3C7", padding: "10px 14px", borderRadius: 10, fontSize: 13, fontWeight: 800, color: "#92400E", border: "1px solid #FCD34D" }}>
                Risk Low or hihj (High)
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Slide Navigation Footer Bar */}
      {viewMode === "slides" && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, background: "#EFF6FF", padding: "16px 24px", borderRadius: 16, border: "1px solid #BFDBFE" }}>
          <button
            onClick={handlePrevPage}
            disabled={activePage === 1}
            style={{
              padding: "12px 22px", borderRadius: 12, border: "1px solid #93C5FD",
              background: activePage === 1 ? "#E2E8F0" : "#FFFFFF",
              color: activePage === 1 ? "#94A3B8" : "#1E40AF",
              fontWeight: 800, fontSize: 14, cursor: activePage === 1 ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", gap: 8
            }}
          >
            <ArrowLeft size={18} /> Previous Page
          </button>

          <div style={{ fontSize: 14, fontWeight: 800, color: "#1E3A8A" }}>
            PDF Section {activePage} / {totalPages}
          </div>

          <button
            onClick={handleNextPage}
            disabled={activePage === totalPages}
            style={{
              padding: "12px 22px", borderRadius: 12, border: "none",
              background: activePage === totalPages ? "#CBD5E1" : "linear-gradient(135deg, #2563EB, #1D4ED8)",
              color: "#FFFFFF", fontWeight: 800, fontSize: 14,
              cursor: activePage === totalPages ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", gap: 8, boxShadow: activePage === totalPages ? "none" : "0 4px 14px rgba(37, 99, 235, 0.35)"
            }}
          >
            Next Page <ArrowRight size={18} />
          </button>
        </div>
      )}

    </div>
  );
};
