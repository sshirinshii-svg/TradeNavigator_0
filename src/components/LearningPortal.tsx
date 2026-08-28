import React, { useState } from 'react';
import {
  BookOpen,
  Award,
  Globe,
  Search,
  CheckCircle2,
  AlertCircle,
  FileText,
  Shield,
  HelpCircle,
  Sparkles,
  Play,
  ArrowRight,
  TrendingUp,
  DollarSign,
  Package,
  Layers,
  Video,
  FileCheck,
  Building,
  UserCheck,
  Scale,
  RefreshCw,
  ExternalLink,
  ChevronRight,
  Zap,
  BarChart2,
  Check,
  Star,
  Download,
  Send,
  Bot
} from 'lucide-react';

interface LearningPortalProps {
  nav?: (tabId: string) => void;
  addToast?: (toast: any) => void;
}

export const LearningPortal: React.FC<LearningPortalProps> = ({ nav, addToast }) => {
  const [activeTab, setActiveTab] = useState<
    | 'dashboard'
    | 'courses'
    | 'country_rules'
    | 'hs_catalog'
    | 'documents'
    | 'agreements'
    | 'demand'
    | 'insurance'
    | 'procedures'
    | 'logistics_checklist'
    | 'video_tutorials'
    | 'fundamentals'
    | 'ai_mentor'
    | 'certification'
  >('dashboard');

  // User Learning State
  const [userRole, setUserRole] = useState<'Beginner' | 'MSME' | 'Startup' | 'Exporter' | 'Importer' | 'Student'>('MSME');
  const [progress, setProgress] = useState(68);
  const [streakDays, setStreakDays] = useState(5);
  const [xpPoints, setXpPoints] = useState(1250);
  const [selectedCountryRule, setSelectedCountryRule] = useState<string>('USA');
  const [hsSearchTerm, setHsSearchTerm] = useState('');
  const [selectedHsProduct, setSelectedHsProduct] = useState<any>(null);
  const [selectedDoc, setSelectedDoc] = useState<any>(null);
  const [selectedFta, setSelectedFta] = useState<any>(null);
  const [incotermSelected, setIncotermSelected] = useState<string>('FOB');
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: string }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [certGenerated, setCertGenerated] = useState(false);
  const [mentorInput, setMentorInput] = useState('');
  const [mentorChat, setMentorChat] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Hello! I am your Trade Education AI Mentor. Ask me anything about HS Codes, Incoterms 2020, Letter of Credit rules (UCP 600), Customs documentation, or export/import procedures!'
    }
  ]);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Country Rules Data
  const countryRulesData = [
    {
      code: 'USA',
      country: 'United States',
      flag: '🇺🇸',
      importRegistration: 'Employer Identification Number (EIN) & FDA Facility Registration for Food/Agri',
      exportRegistration: 'Automated Export System (AES) ITN filing for shipments over $2,500',
      prohibitedItems: 'Unapproved pharmaceuticals, endangered species products, counterfeit goods',
      tariffs: 'MFN Avg: 3.4%. Section 301 tariffs apply to select origin commodities.',
      agreements: 'USMCA (USA-Canada-Mexico), US-Jordan FTA, US-Israel FTA',
      compliance: 'FDA Prior Notice for food/spices, C-TPAT supply chain security, ISF (10+2) Filing',
      guidelines: 'Importers must file Importer Security Filing (ISF) at least 24 hours prior to loading at foreign port.'
    },
    {
      code: 'EU',
      country: 'European Union (27 Nations)',
      flag: '🇪🇺',
      importRegistration: 'Economic Operators Registration and Identification (EORI) Number',
      exportRegistration: 'EORI Number required for all EU-based exporters',
      prohibitedItems: 'Non-CE compliant electronics, hazardous chemicals without REACH approval',
      tariffs: 'TARIC database governs duties. Preferential rates under GSP / CEPAs.',
      agreements: 'EU-Vietnam FTA, EU-Japan EPA, EU-Canada CETA, EU-India CEPA (Under Negotiation)',
      compliance: 'REACH chemical compliance, CE Marking, EU Deforestation Regulation (EUDR), CBAM Carbon Tax',
      guidelines: 'All agricultural & spice imports require Phytosanitary Certificate & EU MRL pesticide testing.'
    },
    {
      code: 'UAE',
      country: 'United Arab Emirates',
      flag: '🇦🇪',
      importRegistration: 'Dubai Customs Code / UAE Federal Customs Authority Registration',
      exportRegistration: 'Ministry of Economy Exporter License & Certificate of Origin',
      prohibitedItems: 'Pork products without specialized permit, narcotics, e-cigarettes without ESMA approval',
      tariffs: 'Standard GCC Unified Tariff: 5%. Zero duty under India-UAE CEPA on 90%+ lines.',
      agreements: 'India-UAE CEPA, GCC Free Trade Area, UAE-Israel CEPA',
      compliance: 'Halal Certification for meat & processed foods, ESMA conformity certificate',
      guidelines: 'CEPA Certificate of Origin generated on DGFT portal unlocks 0% duty entry in Dubai/Abu Dhabi.'
    },
    {
      code: 'IND',
      country: 'India',
      flag: '🇮🇳',
      importRegistration: 'Import Export Code (IEC) from DGFT & GSTIN',
      exportRegistration: 'IEC, RCMC from EPCs (APEDA, Spices Board, FIEO)',
      prohibitedItems: 'Wild animal hides, ivory, certain hazardous chemicals',
      tariffs: 'Basic Customs Duty (BCD) + Social Welfare Surcharge (SWS) + IGST',
      agreements: 'India-UAE CEPA, India-Australia ECTA, ASEAN-India FTA, SAFTA',
      compliance: 'FSSAI License for food items, BIS Quality Control Orders for electronics & steel',
      guidelines: 'Exporters receive RODTEP (Remission of Duties) and Duty Drawback incentives upon e-BRC generation.'
    },
    {
      code: 'CHN',
      country: 'China',
      flag: '🇨🇳',
      importRegistration: 'GACC (General Administration of Customs China) Single Window & Registration Code',
      exportRegistration: 'Customs Declaration Registration Number (CR Code)',
      prohibitedItems: 'Certain toxic substances, unauthorized publication materials',
      tariffs: 'MFN tariff applies. Preferential rates under RCEP & APTA.',
      agreements: 'RCEP, China-ASEAN FTA, China-Australia FTA, China-New Zealand FTA',
      compliance: 'GACC Decree 248/249 for foreign food facility registration, CCC Mark for industrial goods',
      guidelines: 'Food exporters must be registered in the GACC CIFER system before shipping.'
    }
  ];

  // Product Rules & HS Codes Data
  const hsProductsData = [
    {
      hsCode: '0910.30',
      productName: 'Turmeric (Curcuma) - Fresh or Dried, Ground/Whole',
      category: 'Spices & Agricultural Commodities',
      exportRules: 'APEDA RCMC registration required. Moisture content must be <10%. Aflatoxin testing mandatory for EU/US.',
      importRules: 'FDA Prior Notice (USA), EU MRL pesticide clearance (DE/NL), Halal cert (UAE).',
      mfnDuty: '0% (USA), 0% (EU CEPA), 0% (UAE CEPA), 15% (China)',
      incentives: 'RODTEP Incentive: 1.4% FOB Value',
      documentsReq: ['Commercial Invoice', 'Packing List', 'Phytosanitary Cert', 'APEDA Test Report', 'Certificate of Origin'],
      guideline: 'Ensure Salem or Erode turmeric grade specification is explicitly mentioned in invoice and B/L.'
    },
    {
      hsCode: '0901.11',
      productName: 'Coffee Beans - Not Roasted, Not Decaffeinated',
      category: 'Agri-Commodities & Beverages',
      exportRules: 'Coffee Board of India Export Permit required. ICO Certificate of Origin.',
      importRules: 'EUDR Deforestation Due Diligence Certificate mandatory for EU imports.',
      mfnDuty: '0% (EU), 0% (USA), 5% (GCC)',
      incentives: 'RODTEP Incentive: 1.0% FOB Value',
      documentsReq: ['Coffee Board Permit', 'ICO CoO', 'Phytosanitary Cert', 'Bill of Lading', 'Commercial Invoice'],
      guideline: 'Must comply with EUDR geolocation mapping for coffee plantation coordinates starting 2025.'
    },
    {
      hsCode: '6205.20',
      productName: 'Men’s or Boys’ Shirts of Cotton (Woven)',
      category: 'Textiles & Garments',
      exportRules: 'Apparel Export Promotion Council (AEPC) RCMC registration.',
      importRules: 'US Consumer Product Safety Improvement Act (CPSIA) flammability testing.',
      mfnDuty: '19.7% (USA), 12% (EU MFN / 0% under UK FTA negotiation)',
      incentives: 'ROSCTL Scheme: up to 6.05% Rebate on State & Central Taxes',
      documentsReq: ['Garment Packing List', 'Fabric Composition Test Cert', 'GSP / Preference CoO', 'Invoice'],
      guideline: 'Include fiber breakdown (e.g., 100% Combed Cotton) and care instruction labels in English and destination language.'
    },
    {
      hsCode: '8517.13',
      productName: 'Smartphones for Cellular Networks',
      category: 'Electronics & High-Tech Machinery',
      exportRules: 'Telecom Equipment Export Promotion Council (TEPC) verification. IMEI database registry.',
      importRules: 'FCC ID approval (USA), CE RED Directive (EU), BIS Registration (India).',
      mfnDuty: '0% under Information Technology Agreement (ITA-1) globally',
      incentives: 'Production Linked Incentive (PLI) Scheme benefits',
      documentsReq: ['Commercial Invoice', 'IMEI Serial Manifest', 'CE / FCC Certificate', 'Packing List'],
      guideline: 'Batteries must comply with IATA UN38.3 Lithium Battery Safety Transport Regulations.'
    },
    {
      hsCode: '3004.90',
      productName: 'Medicaments for Therapeutic or Prophylactic Uses (Formulations)',
      category: 'Pharmaceuticals & Healthcare',
      exportRules: 'Pharmexcil RCMC + Drug Controller General of India (DCGI) NOC.',
      importRules: 'US FDA ANDA/NDA approval, EMA GMP certification for Europe.',
      mfnDuty: '0% to 5% depending on country classification',
      incentives: 'RODTEP Incentive: 1.5% FOB Value',
      documentsReq: ['Certificate of Pharmaceutical Product (COPP)', 'GMP Cert', 'Certificate of Analysis (CoA)', 'Invoice'],
      guideline: 'Temperature-controlled reefer container with GDP data logger validation mandatory for transit.'
    }
  ];

  // Document Library & Guidelines
  const documentsData = [
    {
      id: 'inv',
      name: 'Commercial Invoice',
      category: 'Financial & Customs',
      desc: 'The fundamental accounting bill of sale issued by exporter to importer detailing goods, prices, Incoterms, payment terms, and bank details.',
      keyFields: ['Exporter & Importer IEC/Tax IDs', 'HS Codes', 'Incoterm (e.g. CIF Hamburg)', 'Currency (USD/EUR)', 'Payment Terms (e.g. LC 90 Days)'],
      guidelines: 'Must match letter-for-letter with the Letter of Credit. Any discrepancy in item description can cause bank rejections.',
      templateUrl: '#'
    },
    {
      id: 'bol',
      name: 'Bill of Lading (B/L)',
      category: 'Transport & Title Document',
      desc: 'Document of title issued by the ocean carrier acknowledging receipt of cargo for shipment. Can be Negotiable (To Order) or Non-Negotiable (Straight).',
      keyFields: ['Vessel & Voyage No', 'Port of Loading & Discharge', 'Container & Seal Numbers', 'Gross Weight & Measurement (CBM)', 'Freight Prepaid/Collect'],
      guidelines: 'Clean On-Board notation with carrier signature is required for LC negotiation. Switch B/L can be used for agency middleman protection.',
      templateUrl: '#'
    },
    {
      id: 'coo',
      name: 'Certificate of Origin (e-CoO)',
      category: 'Customs & Preferential Tariffs',
      desc: 'Official certification proving the manufacturing country of origin to qualify for Free Trade Agreement (FTA) zero-duty preferential tariffs.',
      keyFields: ['Exporter & Consignee Name', 'Origin Criterion (Wholly Obtained / CTH / QVC %)', 'FTA Agreement Name', 'DGFT QR Code verification'],
      guidelines: 'Issued via official Chamber of Commerce or Government portal (e.g., ecoo.dgft.gov.in). Must be presented at import customs.',
      templateUrl: '#'
    },
    {
      id: 'loc',
      name: 'Letter of Credit (LC - Irrevocable)',
      category: 'Payment & Financial Guarantee',
      desc: 'Financial guarantee issued by the buyer’s bank promising payment to exporter upon presentation of strictly compliant documents under UCP 600 rules.',
      keyFields: ['LC Number & Expiry Date', 'Issuing Bank & Advising Bank', 'Latest Shipment Date', 'Required Documents List', 'Incoterm & Tolerance %'],
      guidelines: 'Review LC terms immediately upon receipt. Request LC amendment if shipment deadline or document requirements are impossible to meet.',
      templateUrl: '#'
    },
    {
      id: 'phy',
      name: 'Phytosanitary Certificate',
      category: 'Health & Agriculture',
      desc: 'Official plant health certificate issued by Plant Quarantine department certifying agricultural cargo is free from harmful pests and diseases.',
      keyFields: ['Botanical Name', 'Fumigation Treatment Details (Methyl Bromide / ALP)', 'Disinfestation Date', 'Inspection Authority Stamp'],
      guidelines: 'Fumigation must be carried out by an accredited agency within 14 days of shipment departure.',
      templateUrl: '#'
    },
    {
      id: 'ins',
      name: 'Marine Cargo Insurance Policy',
      category: 'Risk Protection',
      desc: 'Insurance policy covering loss or damage to cargo during transit across ocean, air, or land. Institute Cargo Clauses (ICC A) provides all-risk cover.',
      keyFields: ['Insured Value (usually CIF + 10%)', 'Transit Route & Vessel Name', 'Coverage Clause (ICC A / B / C)', 'Claim Settling Agent in Destination Country'],
      guidelines: 'Must be dated on or before the date of Bill of Lading to be valid under Letter of Credit rules.',
      templateUrl: '#'
    }
  ];

  // FTAs Data
  const ftaAgreements = [
    {
      id: 'cepa_uae',
      name: 'India - UAE Comprehensive Economic Partnership Agreement (CEPA)',
      partners: 'India 🇮🇳 ➔ United Arab Emirates 🇦🇪',
      signed: '2022',
      dutyBenefit: 'Zero (0%) Customs Duty on over 90% of export product lines including Spices, Gems, Textiles, Engineering.',
      originRules: 'Wholly Obtained or minimum 40% Regional Value Content (RVC) + Change in Tariff Sub-Heading (CTSH).',
      docRequired: 'Preferential Certificate of Origin issued on DGFT portal with CEPA Seal.',
      dutySavingsExample: 'Saves 5% standard GCC tariff ($5,000 savings on a $100,000 shipment).'
    },
    {
      id: 'ecta_aus',
      name: 'India - Australia Economic Cooperation & Trade Agreement (ECTA)',
      partners: 'India 🇮🇳 ➔ Australia 🇦🇺',
      signed: '2022',
      dutyBenefit: 'Zero duty access for 100% of Indian tariff lines in Australia (Textiles, Agri, Leather, Pharma).',
      originRules: 'Qualifying Value Content (QVC) >= 35% with CTSH rule.',
      docRequired: 'ECTA Certificate of Origin issued by authorized agencies (FIEO, EIA, APEDA).',
      dutySavingsExample: 'Eliminates 5% Australian import duty on garments and leather goods.'
    },
    {
      id: 'usmca',
      name: 'United States - Mexico - Canada Agreement (USMCA)',
      partners: 'USA 🇺🇸 ➔ Canada 🇨🇦 ➔ Mexico 🇲🇽',
      signed: '2020',
      dutyBenefit: 'Duty-free trade across North America for qualifying regional goods.',
      originRules: '75% Regional Value Content for automotive, strict yarn-forward rules for textiles.',
      docRequired: 'USMCA Certificate of Origin (Self-Certification format accepted).',
      dutySavingsExample: 'Avoids 2.5% to 25% MFN tariffs between North American supply chain nodes.'
    },
    {
      id: 'evfta',
      name: 'EU - Vietnam Free Trade Agreement (EVFTA)',
      partners: 'European Union 🇪🇺 ➔ Vietnam 🇻🇳',
      signed: '2020',
      dutyBenefit: 'Eliminates 99% of tariffs on goods traded between EU and Vietnam over 7-10 year schedule.',
      originRules: 'EUR.1 Movement Certificate or self-declaration for registered exporters (REX system).',
      docRequired: 'EUR.1 Origin Certificate or REX Statement on Invoice.',
      dutySavingsExample: 'Reduces footwear & seafood tariffs from 12% down to 0% in EU markets.'
    }
  ];

  // Incoterms 2020 Chart Data
  const incoterms2020 = [
    { code: 'EXW', name: 'Ex Works', sellerRisk: 'At Exporter Warehouse', buyerRisk: 'Pickup, Customs, Freight, Destination Duty', bestFor: 'Experienced Importers with local freight forwarders' },
    { code: 'FOB', name: 'Free On Board', sellerRisk: 'Loaded onto Vessel at Port of Origin + Export Customs', buyerRisk: 'Ocean Freight, Marine Insurance, Import Customs & Duty', bestFor: 'Standard Container Shipping (Most Popular)' },
    { code: 'CIF', name: 'Cost, Insurance & Freight', sellerRisk: 'Ocean Freight + Marine Insurance (ICC C) to Destination Port', buyerRisk: 'Unloading at Dest Port, Import Customs & Inland Delivery', bestFor: 'Exporters selling under Letter of Credit' },
    { code: 'DDP', name: 'Delivered Duty Paid', sellerRisk: 'Door-to-Door Freight, Insurance, Export & Import Customs, Local Duty/VAT', buyerRisk: 'Unloading at destination warehouse only', bestFor: 'E-commerce & High-value B2B hassle-free delivery' },
    { code: 'CIP', name: 'Carriage & Insurance Paid To', sellerRisk: 'Multimodal Freight + Comprehensive Insurance (ICC A) to Destination', buyerRisk: 'Import Clearance & Customs Duties', bestFor: 'Air freight & Containerized intermodal shipments' }
  ];

  // Video Tutorials
  const videoTutorials = [
    { id: 'v1', title: 'Export-Import Business Fundamentals 2026', channel: 'TradeNavigator Academy', duration: '18 min', views: '142K', topic: 'Basics', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 'v2', title: 'How to Find & Verify 6-Digit HS Codes', channel: 'Customs & Tariff Guide', duration: '12 min', views: '98K', topic: 'HS Code', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 'v3', title: 'Letter of Credit (LC) Step-by-Step Negotiation', channel: 'Trade Finance Masterclass', duration: '24 min', views: '210K', topic: 'Finance', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 'v4', title: 'Incoterms 2020 Explained: FOB vs CIF vs DDP', channel: 'Logistics World', duration: '15 min', views: '320K', topic: 'Logistics', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 'v5', title: 'Export Customs Clearance & Shipping Bill Filing', channel: 'Customs Broker Insights', duration: '20 min', views: '115K', topic: 'Customs', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' }
  ];

  // Quiz Questions for Certification
  const quizQuestions = [
    {
      id: 'q1',
      question: 'Which Incoterm 2020 requires the exporter to cover ocean freight AND marine cargo insurance up to destination port?',
      options: ['FOB (Free On Board)', 'EXW (Ex Works)', 'CIF (Cost, Insurance & Freight)', 'FCA (Free Carrier)'],
      correct: 'CIF (Cost, Insurance & Freight)'
    },
    {
      id: 'q2',
      question: 'What is the standard regulatory document required in India from DGFT to initiate cross-border export/import?',
      options: ['GST Certificate only', 'Import Export Code (IEC)', 'FSSAI License', 'Commercial Invoice'],
      correct: 'Import Export Code (IEC)'
    },
    {
      id: 'q3',
      question: 'Which international financial agreement provides middleman protection for commission trade agents?',
      options: ['UCP 600', 'NCNDA / IMFPA (Non-Circumvention & Fee Protection)', 'Incoterms 2020', 'GATT Treaty'],
      correct: 'NCNDA / IMFPA (Non-Circumvention & Fee Protection)'
    },
    {
      id: 'q4',
      question: 'Under Letter of Credit (UCP 600) rules, what is the maximum time a bank has to examine documents and accept or reject?',
      options: ['2 banking days', '5 banking days', '14 calendar days', '30 days'],
      correct: '5 banking days'
    }
  ];

  const handleMentorSend = () => {
    if (!mentorInput.trim() || isAiThinking) return;
    const userText = mentorInput;
    setMentorChat((prev) => [...prev, { sender: 'user', text: userText }]);
    setMentorInput('');
    setIsAiThinking(true);

    setTimeout(() => {
      let reply = 'Regarding your query on trade regulations: ';
      const lower = userText.toLowerCase();
      if (lower.includes('hs code') || lower.includes('tariff')) {
        reply = 'HS Codes (Harmonized System) are 6-digit international numbers managed by the WCO. The first 2 digits represent Chapter, next 2 Heading, and last 2 Subheading. You can search products in our HS Catalog tab above!';
      } else if (lower.includes('lc') || lower.includes('letter of credit')) {
        reply = 'Letters of Credit operate under ICC UCP 600 rules. Ensure your Commercial Invoice description matches the LC word-for-word, and the Bill of Lading shows "Clean On-Board" with no notation of damaged cargo.';
      } else if (lower.includes('incoterm') || lower.includes('fob') || lower.includes('cif')) {
        reply = 'Incoterms 2020 define risk & cost responsibility. Under FOB, risk transfers when goods are loaded on board the vessel at origin. Under CIF, seller pays freight and insurance to destination port.';
      } else if (lower.includes('insurance') || lower.includes('ecgc')) {
        reply = 'Marine Cargo Insurance covers physical cargo damage during transit (ICC A all-risk recommended). ECGC Credit Risk Insurance protects exporters against buyer payment default or political instability.';
      } else {
        reply = `To succeed in cross-border trade for "${userText}", follow our 5-step checklist: 1. Verify IEC & HS Code 2. Audit buyer credentials 3. Choose FOB/CIF Incoterm 4. Secure LC or Escrow 5. Obtain Certificate of Origin!`;
      }

      setMentorChat((prev) => [...prev, { sender: 'ai', text: reply }]);
      setIsAiThinking(false);
    }, 800);
  };

  const filteredHsProducts = hsSearchTerm
    ? hsProductsData.filter(
        (p) =>
          (p.hsCode || '').includes(hsSearchTerm) ||
          (p.productName || '').toLowerCase().includes((hsSearchTerm || '').toLowerCase()) ||
          (p.category || '').toLowerCase().includes((hsSearchTerm || '').toLowerCase())
      )
    : hsProductsData;

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    let correctCount = 0;
    quizQuestions.forEach((q) => {
      if (quizAnswers[q.id] === q.correct) correctCount++;
    });
    if (correctCount === quizQuestions.length) {
      setCertGenerated(true);
      setXpPoints((prev) => prev + 500);
      if (addToast) {
        addToast({
          id: Date.now(),
          type: 'vault',
          title: '🎓 Certification Earned!',
          message: 'Passed 100% on Global Trade Specialist Exam! Digital Certificate Unlocked.',
          severity: 'success'
        });
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, color: '#0F172A' }}>
      {/* Top Banner Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #1D4ED8 100%)',
          borderRadius: 24,
          padding: '32px 28px',
          color: 'white',
          boxShadow: '0 12px 30px rgba(15,23,42,0.2)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 12px', borderRadius: 20, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', color: '#22C55E', fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
              <Sparkles size={14} /> AI-Powered Export & Import Readiness Education
            </div>
            <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }}>Trade Navigator Learning Portal</h1>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 6, maxWidth: 720 }}>
              Master international trade, country-specific regulations, HS coding, customs documentation, FTAs, Incoterms 2020, and trade finance through interactive tools and AI guidance.
            </p>
          </div>

          {/* User Learner Progress Pill */}
          <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 16, padding: '14px 20px', minWidth: 260 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
              <span>Level: {userRole} Exporter</span>
              <span style={{ color: '#22C55E' }}>⚡ {xpPoints} XP</span>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 100, height: 8, overflow: 'hidden', marginBottom: 8 }}>
              <div style={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(90deg, #22C55E, #38BDF8)', borderRadius: 100 }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>
              <span>Course Completion: {progress}%</span>
              <span>🔥 {streakDays} Day Streak</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginTop: 24, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.15)' }}>
          {[
            { id: 'dashboard', label: 'Learning Dashboard', icon: LayoutGridIcon },
            { id: 'country_rules', label: 'Country Rules', icon: Globe },
            { id: 'hs_catalog', label: 'Product & HS Codes', icon: Package },
            { id: 'documents', label: 'Required Documents', icon: FileText },
            { id: 'agreements', label: 'Trade Agreements (FTAs)', icon: Scale },
            { id: 'demand', label: 'Product Demand', icon: TrendingUp },
            { id: 'insurance', label: 'Insurance Guidance', icon: Shield },
            { id: 'procedures', label: 'Export/Import Rules', icon: Layers },
            { id: 'logistics_checklist', label: 'Logistics Checklist', icon: FileCheck },
            { id: 'video_tutorials', label: 'Video Lessons', icon: Video },
            { id: 'fundamentals', label: 'Trade Fundamentals', icon: BookOpen },
            { id: 'ai_mentor', label: 'AI Trade Mentor', icon: Bot },
            { id: 'certification', label: 'Certifications Exam', icon: Award }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 14px',
                  borderRadius: 10,
                  border: 'none',
                  background: isActive ? '#22C55E' : 'rgba(255,255,255,0.1)',
                  color: isActive ? '#0F172A' : 'white',
                  fontWeight: isActive ? 800 : 600,
                  fontSize: 12,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s'
                }}
              >
                <IconComponent size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB CONTENT AREA */}

      {/* 1. LEARNING DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Persona Selector & Path Recommendation */}
          <div style={{ background: 'white', borderRadius: 16, padding: 20, border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <UserCheck size={18} color="#2563EB" /> Select Your Learner Profile Persona:
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {(['Beginner', 'MSME', 'Startup', 'Exporter', 'Importer', 'Student'] as const).map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    setUserRole(role);
                    if (addToast) {
                      addToast({ id: Date.now(), title: `Learner Profile Updated: ${role}`, message: `Learning recommendations tailored for ${role} profile!`, severity: 'info' });
                    }
                  }}
                  style={{
                    padding: '8px 16px',
                    borderRadius: 100,
                    border: `1.5px solid ${userRole === role ? '#2563EB' : '#CBD5E1'}`,
                    background: userRole === role ? '#DBEAFE' : '#F8FAFC',
                    color: userRole === role ? '#1E40AF' : '#475569',
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {userRole === role && '✓ '} {role}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Action Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            <div onClick={() => setActiveTab('country_rules')} style={{ background: '#F8FAFC', borderRadius: 16, padding: 20, border: '1px solid #E2E8F0', cursor: 'pointer', transition: 'all 0.15s' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: '#DBEAFE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Globe size={20} color="#2563EB" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 100, background: '#DCFCE7', color: '#16A34A' }}>Essential</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Country-Based Rules</div>
              <div style={{ fontSize: 12, color: '#64748B', lineHeight: '1.5' }}>Specific export/import regulations, prohibited items, tariffs, and registrations for USA, EU, UAE, India, and China.</div>
            </div>

            <div onClick={() => setActiveTab('hs_catalog')} style={{ background: '#F8FAFC', borderRadius: 16, padding: 20, border: '1px solid #E2E8F0', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Package size={20} color="#7C3AED" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 100, background: '#F3E8FF', color: '#7C3AED' }}>Searchable</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Product Rules & HS Codes</div>
              <div style={{ fontSize: 12, color: '#64748B', lineHeight: '1.5' }}>Lookup 6-digit Harmonized System codes, product compliance tests, duties, and export RODTEP incentives.</div>
            </div>

            <div onClick={() => setActiveTab('documents')} style={{ background: '#F8FAFC', borderRadius: 16, padding: 20, border: '1px solid #E2E8F0', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: '#DCFCE7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={20} color="#16A34A" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 100, background: '#DCFCE7', color: '#16A34A' }}>6 Core Docs</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Import & Export Documents</div>
              <div style={{ fontSize: 12, color: '#64748B', lineHeight: '1.5' }}>Commercial Invoice, Bill of Lading, e-CoO, Letter of Credit, Phytosanitary, and Insurance guidelines.</div>
            </div>

            <div onClick={() => setActiveTab('agreements')} style={{ background: '#F8FAFC', borderRadius: 16, padding: 20, border: '1px solid #E2E8F0', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Scale size={20} color="#D97706" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 100, background: '#FEF3C7', color: '#D97706' }}>Duty Savings</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Trade Agreements (FTAs)</div>
              <div style={{ fontSize: 12, color: '#64748B', lineHeight: '1.5' }}>Explore India-UAE CEPA, India-Australia ECTA, USMCA, EVFTA for zero-duty tariff preferences.</div>
            </div>

            <div onClick={() => setActiveTab('insurance')} style={{ background: '#F8FAFC', borderRadius: 16, padding: 20, border: '1px solid #E2E8F0', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: '#FEE2E2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Shield size={20} color="#DC2626" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 100, background: '#FEE2E2', color: '#DC2626' }}>Risk Control</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Insurance Guidance</div>
              <div style={{ fontSize: 12, color: '#64748B', lineHeight: '1.5' }}>Marine Cargo Insurance (ICC A clauses) & ECGC Credit Insurance protection against buyer default.</div>
            </div>

            <div onClick={() => setActiveTab('certification')} style={{ background: '#F8FAFC', borderRadius: 16, padding: 20, border: '1px solid #E2E8F0', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: '#DBEAFE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Award size={20} color="#2563EB" />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 100, background: '#DBEAFE', color: '#1E40AF' }}>Certificate</span>
              </div>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>Export Readiness Exam</div>
              <div style={{ fontSize: 12, color: '#64748B', lineHeight: '1.5' }}>Test your trade knowledge, earn 500 XP, and generate a downloadable digital verified certificate!</div>
            </div>
          </div>
        </div>
      )}

      {/* 2. COUNTRY BASED RULES */}
      {activeTab === 'country_rules' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Country-Specific Export & Import Regulations</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Select a destination country to inspect registration requirements, prohibited cargo, duty tariffs, and compliance rules.</div>

          {/* Country Selector Pills */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
            {countryRulesData.map((c) => (
              <button
                key={c.code}
                onClick={() => setSelectedCountryRule(c.code)}
                style={{
                  padding: '10px 18px',
                  borderRadius: 12,
                  border: `2px solid ${selectedCountryRule === c.code ? '#2563EB' : '#E2E8F0'}`,
                  background: selectedCountryRule === c.code ? '#EFF6FF' : '#F8FAFC',
                  color: selectedCountryRule === c.code ? '#1D4ED8' : '#334155',
                  fontWeight: 800,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8
                }}
              >
                <span style={{ fontSize: 18 }}>{c.flag}</span> {c.country}
              </button>
            ))}
          </div>

          {/* Selected Country Breakdown */}
          {(() => {
            const rule = countryRulesData.find((c) => c.code === selectedCountryRule) || countryRulesData[0];
            return (
              <div style={{ background: '#F8FAFC', borderRadius: 16, padding: 20, border: '1px solid #CBD5E1', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid #E2E8F0', paddingBottom: 12 }}>
                  <span style={{ fontSize: 32 }}>{rule.flag}</span>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 800 }}>{rule.country} Trade Regulatory Profile</div>
                    <div style={{ fontSize: 12, color: '#64748B' }}>Primary Agreements: {rule.agreements}</div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
                  <div style={{ background: 'white', padding: 14, borderRadius: 12, border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#2563EB', marginBottom: 4 }}>IMPORT REGISTRATION MANDATE</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{rule.importRegistration}</div>
                  </div>

                  <div style={{ background: 'white', padding: 14, borderRadius: 12, border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#16A34A', marginBottom: 4 }}>EXPORT FILING REQUIREMENTS</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{rule.exportRegistration}</div>
                  </div>

                  <div style={{ background: 'white', padding: 14, borderRadius: 12, border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#DC2626', marginBottom: 4 }}>PROHIBITED / RESTRICTED CARGO</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#991B1B' }}>{rule.prohibitedItems}</div>
                  </div>

                  <div style={{ background: 'white', padding: 14, borderRadius: 12, border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#D97706', marginBottom: 4 }}>TARIFFS & CUSTOMS DUTIES</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{rule.tariffs}</div>
                  </div>
                </div>

                <div style={{ background: '#EFF6FF', padding: 16, borderRadius: 12, border: '1px solid #BFDBFE' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#1E40AF', marginBottom: 4 }}>⚡ AI Compliance & Operational Guidelines:</div>
                  <div style={{ fontSize: 13, color: '#1E293B', lineHeight: '1.5' }}>{rule.guidelines}</div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* 3. PRODUCT RULES & HS CODES CATALOG */}
      {activeTab === 'hs_catalog' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Product Rules & Harmonized System (HS Code) Catalog</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 16 }}>Search product names, commodities, or 6-digit HS codes to uncover tariffs, quality testing, and RODTEP export benefits.</div>

          {/* Search Input Bar */}
          <div style={{ position: 'relative', marginBottom: 20, maxWidth: 500 }}>
            <Search size={18} color="#64748B" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              value={hsSearchTerm}
              onChange={(e) => setHsSearchTerm(e.target.value)}
              placeholder="Search by product name or code (e.g. 0910, Turmeric, Coffee, Garments)..."
              style={{ width: '100%', padding: '12px 14px 12px 42px', borderRadius: 12, border: '1px solid #CBD5E1', fontSize: 13, outline: 'none' }}
            />
          </div>

          {/* Search Results List */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
            {filteredHsProducts.map((prod) => (
              <div key={prod.hsCode} style={{ background: '#F8FAFC', borderRadius: 14, padding: 18, border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 800, padding: '3px 10px', borderRadius: 100, background: '#DBEAFE', color: '#1E40AF' }}>HS Code: {prod.hsCode}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 100, background: '#DCFCE7', color: '#16A34A' }}>{prod.incentives}</span>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 800, marginBottom: 4, color: '#0F172A' }}>{prod.productName}</div>
                  <div style={{ fontSize: 11, color: '#64748B', marginBottom: 12 }}>Category: {prod.category}</div>

                  <div style={{ fontSize: 12, marginBottom: 8 }}>
                    <strong>Export Rules:</strong> {prod.exportRules}
                  </div>
                  <div style={{ fontSize: 12, marginBottom: 12 }}>
                    <strong>Import Clearance:</strong> {prod.importRules}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedHsProduct(prod)}
                  style={{ width: '100%', padding: '8px 12px', borderRadius: 8, background: '#0F172A', color: 'white', fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer' }}
                >
                  View Full Compliance Checklist →
                </button>
              </div>
            ))}
          </div>

          {/* Product Detail Modal */}
          {selectedHsProduct && (
            <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.75)', backdropFilter: 'blur(6px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
              <div style={{ background: 'white', borderRadius: 20, maxWidth: 560, width: '100%', padding: 24, boxShadow: '0 20px 40px rgba(0,0,0,0.3)', position: 'relative' }}>
                <button onClick={() => setSelectedHsProduct(null)} style={{ position: 'absolute', top: 16, right: 16, background: '#F1F5F9', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', fontWeight: 800 }}>✕</button>

                <div style={{ fontSize: 12, fontWeight: 800, color: '#2563EB', marginBottom: 2 }}>HS CODE: {selectedHsProduct.hsCode}</div>
                <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 12 }}>{selectedHsProduct.productName}</div>

                <div style={{ background: '#F8FAFC', padding: 14, borderRadius: 12, border: '1px solid #E2E8F0', marginBottom: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>MFN Customs Duty Rates by Destination:</div>
                  <div style={{ fontSize: 12, color: '#334155' }}>{selectedHsProduct.mfnDuty}</div>
                </div>

                <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>Mandatory Export/Import Documents Required:</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                  {selectedHsProduct.documentsReq.map((doc: string, idx: number) => (
                    <span key={idx} style={{ padding: '4px 10px', borderRadius: 6, background: '#EFF6FF', border: '1px solid #BFDBFE', fontSize: 11, fontWeight: 700, color: '#1E40AF' }}>✓ {doc}</span>
                  ))}
                </div>

                <div style={{ background: '#F0FDF4', padding: 12, borderRadius: 10, border: '1px solid #86EFAC', fontSize: 12, color: '#16A34A', marginBottom: 16 }}>
                  <strong>Operational Rule:</strong> {selectedHsProduct.guideline}
                </div>

                <button onClick={() => setSelectedHsProduct(null)} style={{ width: '100%', padding: '10px', borderRadius: 10, background: '#2563EB', color: 'white', fontWeight: 700, fontSize: 13, border: 'none', cursor: 'pointer' }}>Close Checklist</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. REQUIRED DOCUMENTS */}
      {activeTab === 'documents' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>All Core Import & Export Documents with Guidelines</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Master the 6 essential trade documents required for customs clearance, ocean carriage, and letter of credit bank negotiation.</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
            {documentsData.map((doc) => (
              <div key={doc.id} style={{ background: '#F8FAFC', borderRadius: 14, padding: 20, border: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 100, background: '#DBEAFE', color: '#1E40AF' }}>{doc.category}</span>
                    <FileText size={18} color="#2563EB" />
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 6 }}>{doc.name}</div>
                  <div style={{ fontSize: 12, color: '#475569', lineHeight: '1.5', marginBottom: 12 }}>{doc.desc}</div>

                  <div style={{ fontSize: 11, fontWeight: 700, color: '#0F172A', marginBottom: 4 }}>Key Essential Fields:</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 12 }}>
                    {doc.keyFields.map((field, i) => (
                      <span key={i} style={{ fontSize: 10, padding: '2px 6px', borderRadius: 4, background: 'white', border: '1px solid #CBD5E1', color: '#334155' }}>• {field}</span>
                    ))}
                  </div>
                </div>

                <div style={{ background: '#FEF3C7', padding: 10, borderRadius: 8, border: '1px solid #FDE68A', fontSize: 11, color: '#92400E', lineHeight: '1.4' }}>
                  <strong>Guideline:</strong> {doc.guidelines}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. TRADE AGREEMENTS (FTAs) */}
      {activeTab === 'agreements' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Trade Agreements Between Countries (FTAs / CEPAs)</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Leverage preferential trade treaties to unlock 0% customs duties and save thousands on cross-border shipments.</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {ftaAgreements.map((fta) => (
              <div key={fta.id} style={{ background: '#F8FAFC', borderRadius: 14, padding: 20, border: '1px solid #CBD5E1' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap' }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#1E3A8A' }}>{fta.name}</div>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100, background: '#DCFCE7', color: '#16A34A' }}>Enacted {fta.signed}</span>
                </div>

                <div style={{ fontSize: 13, fontWeight: 700, color: '#2563EB', marginBottom: 12 }}>Corridor: {fta.partners}</div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12, marginBottom: 14 }}>
                  <div style={{ background: 'white', padding: 12, borderRadius: 10, border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#16A34A', marginBottom: 2 }}>DUTY BENEFIT</div>
                    <div style={{ fontSize: 12 }}>{fta.dutyBenefit}</div>
                  </div>

                  <div style={{ background: 'white', padding: 12, borderRadius: 10, border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#7C3AED', marginBottom: 2 }}>RULES OF ORIGIN</div>
                    <div style={{ fontSize: 12 }}>{fta.originRules}</div>
                  </div>

                  <div style={{ background: 'white', padding: 12, borderRadius: 10, border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#D97706', marginBottom: 2 }}>DOCUMENTATION</div>
                    <div style={{ fontSize: 12 }}>{fta.docRequired}</div>
                  </div>
                </div>

                <div style={{ background: '#F0FDF4', padding: 12, borderRadius: 10, border: '1px solid #86EFAC', fontSize: 12, color: '#15803D' }}>
                  <strong>Financial Impact:</strong> {fta.dutySavingsExample}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. PRODUCT DEMAND */}
      {activeTab === 'demand' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Global Product Demand & Market Intelligence</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Analyze high-demand import markets, annual volume trends, and price levels for key trade sectors.</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {[
              { product: 'Organic Spices & Turmeric', topImporter: 'USA 🇺🇸, Germany 🇩🇪, UAE 🇦🇪', annualGrowth: '+14.2% YoY', priceRange: '$3,800 - $4,200 / MT', demandIndex: '94/100 (Extremely High)' },
              { product: 'Arabica & Robusta Coffee', topImporter: 'EU 🇪🇺, USA 🇺🇸, Japan 🇯🇵', annualGrowth: '+8.5% YoY', priceRange: '$4,500 - $5,800 / MT', demandIndex: '88/100 (High)' },
              { product: 'Cotton Apparel & Garments', topImporter: 'USA 🇺🇸, UK 🇬🇧, Germany 🇩🇪', annualGrowth: '+6.1% YoY', priceRange: '$12.50 - $18.00 / Piece', demandIndex: '82/100 (Steady)' },
              { product: 'Smartphones & Electronics', topImporter: 'UAE 🇦🇪, USA 🇺🇸, Netherlands 🇳🇱', annualGrowth: '+18.7% YoY', priceRange: '$220 - $850 / Unit', demandIndex: '96/100 (Surging)' }
            ].map((item, idx) => (
              <div key={idx} style={{ background: '#F8FAFC', borderRadius: 14, padding: 18, border: '1px solid #E2E8F0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ fontSize: 15, fontWeight: 800 }}>{item.product}</div>
                  <span style={{ fontSize: 10, fontWeight: 800, padding: '2px 8px', borderRadius: 100, background: '#DCFCE7', color: '#16A34A' }}>{item.annualGrowth}</span>
                </div>
                <div style={{ fontSize: 12, color: '#64748B', marginBottom: 12 }}>Top Destinations: {item.topImporter}</div>

                <div style={{ display: 'flex', justifyContent: 'space-between', padding: 10, borderRadius: 8, background: 'white', border: '1px solid #CBD5E1', fontSize: 12, marginBottom: 8 }}>
                  <span>Price Range:</span>
                  <strong>{item.priceRange}</strong>
                </div>

                <div style={{ fontSize: 11, fontWeight: 700, color: '#2563EB' }}>Global Demand Index: {item.demandIndex}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. INSURANCE GUIDANCE */}
      {activeTab === 'insurance' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Insurance Guidance for Exporter & Importer</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Protect cargo against physical loss during ocean transit and safeguard receivables against buyer default.</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            <div style={{ background: '#F8FAFC', borderRadius: 14, padding: 20, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#2563EB', marginBottom: 6 }}>1. Marine Cargo Insurance (ICC A / B / C Clauses)</div>
              <p style={{ fontSize: 12, color: '#475569', lineHeight: '1.5' }}>
                <strong>Institute Cargo Clauses (A)</strong> offers "All Risk" coverage for physical cargo loss, theft, water damage, or vessel sinking. Premium is typically 0.1% to 0.35% of invoice value.
              </p>
              <div style={{ background: 'white', padding: 10, borderRadius: 8, border: '1px solid #CBD5E1', fontSize: 11, color: '#1E293B', marginTop: 10 }}>
                <strong>Best Practice:</strong> Always insure cargo for 110% of CIF value as per international Letter of Credit standards.
              </div>
            </div>

            <div style={{ background: '#F8FAFC', borderRadius: 14, padding: 20, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#16A34A', marginBottom: 6 }}>2. Credit Risk Insurance (ECGC / Atradius / Coface)</div>
              <p style={{ fontSize: 12, color: '#475569', lineHeight: '1.5' }}>
                Protects exporters against buyer insolvency, protracted default, or foreign government currency transfer restrictions. Covers up to 85%-90% of credit loss.
              </p>
              <div style={{ background: 'white', padding: 10, borderRadius: 8, border: '1px solid #CBD5E1', fontSize: 11, color: '#1E293B', marginTop: 10 }}>
                <strong>Best Practice:</strong> Obtain buyer credit limit approval from ECGC before shipping on Open Account terms.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. PROCEDURES & RULES */}
      {activeTab === 'procedures' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Basic Procedure, Rules & Regulations for Export & Import</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Step-by-step operational workflow from registration to shipping, customs clearance, and foreign exchange realization.</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
            {[
              { step: 'Step 1: Entity Setup', desc: 'Obtain IEC (Import Export Code), GST Registration, and Bank AD (Authorized Dealer) Code registration.' },
              { step: 'Step 2: EPC Registration', desc: 'Apply for RCMC (Registration cum Membership Certificate) from Export Promotion Council (e.g., APEDA, FIEO).' },
              { step: 'Step 3: Trade Contract', desc: 'Finalize Proforma Invoice & Sales Contract with Incoterms 2020 (FOB/CIF) and Payment terms (LC/Escrow).' },
              { step: 'Step 4: Logistics & Insurance', desc: 'Book container with freight forwarder, file shipping instructions, and issue Marine Cargo Insurance policy.' },
              { step: 'Step 5: Customs Clearance', desc: 'File Shipping Bill electronically on customs ICEGATE portal. Obtain Let Export Order (LEO).' },
              { step: 'Step 6: Payment Realization', desc: 'Present compliant shipping docs to bank for LC negotiation under UCP 600 rules. Receive e-BRC certificate.' }
            ].map((st, i) => (
              <div key={i} style={{ background: '#F8FAFC', padding: 16, borderRadius: 12, border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#2563EB', marginBottom: 4 }}>{st.step}</div>
                <div style={{ fontSize: 12, color: '#475569', lineHeight: '1.4' }}>{st.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. LOGISTICS CHECKLIST & INCOTERMS */}
      {activeTab === 'logistics_checklist' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Logistics Guidelines & Document Checklist Generator</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Interactive Incoterms 2020 guide and container selection guidelines.</div>

          {/* Incoterms Selector */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {incoterms2020.map((inco) => (
              <button
                key={inco.code}
                onClick={() => setIncotermSelected(inco.code)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 8,
                  border: `1.5px solid ${incotermSelected === inco.code ? '#2563EB' : '#CBD5E1'}`,
                  background: incotermSelected === inco.code ? '#DBEAFE' : '#F8FAFC',
                  color: incotermSelected === inco.code ? '#1E40AF' : '#334155',
                  fontWeight: 800,
                  fontSize: 12,
                  cursor: 'pointer'
                }}
              >
                {inco.code}
              </button>
            ))}
          </div>

          {(() => {
            const inco = incoterms2020.find((i) => i.code === incotermSelected) || incoterms2020[0];
            return (
              <div style={{ background: '#F8FAFC', padding: 18, borderRadius: 12, border: '1px solid #E2E8F0', marginBottom: 20 }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#1E3A8A' }}>Incoterm: {inco.code} ({inco.name})</div>
                <div style={{ fontSize: 12, color: '#64748B', marginTop: 4, marginBottom: 12 }}>Best Suited For: {inco.bestFor}</div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div style={{ background: 'white', padding: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#16A34A' }}>EXPORTER SELLER RESPONSIBILITY</div>
                    <div style={{ fontSize: 12, marginTop: 4 }}>{inco.sellerRisk}</div>
                  </div>
                  <div style={{ background: 'white', padding: 12, borderRadius: 8, border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: '#2563EB' }}>IMPORTER BUYER RESPONSIBILITY</div>
                    <div style={{ fontSize: 12, marginTop: 4 }}>{inco.buyerRisk}</div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* 10. VIDEO LESSONS */}
      {activeTab === 'video_tutorials' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Curated Video Lessons & Masterclasses</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Watch expert video tutorials covering customs clearance, HS code classification, and LC negotiation.</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {videoTutorials.map((v) => (
              <div key={v.id} style={{ background: '#F8FAFC', borderRadius: 14, padding: 16, border: '1px solid #E2E8F0' }}>
                <div style={{ background: '#0F172A', borderRadius: 10, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', marginBottom: 12, position: 'relative' }}>
                  <Video size={40} color="#22C55E" />
                  <span style={{ position: 'absolute', bottom: 8, right: 8, background: 'rgba(0,0,0,0.8)', padding: '2px 6px', borderRadius: 4, fontSize: 10 }}>{v.duration}</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 4 }}>{v.title}</div>
                <div style={{ fontSize: 11, color: '#64748B' }}>{v.channel} • {v.views} views</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 11. TRADE FUNDAMENTALS */}
      {activeTab === 'fundamentals' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>International & Domestic Trade Fundamentals</div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Core economic and operational concepts for cross-border commerce.</div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            <div style={{ background: '#F8FAFC', padding: 16, borderRadius: 12, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#2563EB', marginBottom: 4 }}>Balance of Trade & Foreign Exchange</div>
              <div style={{ fontSize: 12, color: '#475569', lineHeight: '1.5' }}>Difference between country exports and imports. Foreign exchange volatility risk can be hedged via Forward Contracts or Currency Options.</div>
            </div>

            <div style={{ background: '#F8FAFC', padding: 16, borderRadius: 12, border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#7C3AED', marginBottom: 4 }}>UCP 600 Letter of Credit Rules</div>
              <div style={{ fontSize: 12, color: '#475569', lineHeight: '1.5' }}>International Chamber of Commerce (ICC) uniform customs governing irrevocable LCs across 175 countries.</div>
            </div>
          </div>
        </div>
      )}

      {/* 12. AI TRADE MENTOR */}
      {activeTab === 'ai_mentor' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Bot size={22} color="#2563EB" /> AI Trade Mentor Assistant
          </div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 16 }}>Ask questions about export procedures, document errors, or tariff calculations in real-time.</div>

          <div style={{ background: '#F8FAFC', borderRadius: 14, padding: 16, border: '1px solid #E2E8F0', height: 320, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 14 }}>
            {mentorChat.map((m, idx) => (
              <div key={idx} style={{ alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '80%', padding: '10px 14px', borderRadius: 12, background: m.sender === 'user' ? '#2563EB' : 'white', color: m.sender === 'user' ? 'white' : '#0F172A', border: m.sender === 'user' ? 'none' : '1px solid #CBD5E1', fontSize: 12, lineHeight: '1.5' }}>
                {m.text}
              </div>
            ))}
            {isAiThinking && <div style={{ fontSize: 11, color: '#64748B' }}>🤖 AI Mentor is analyzing trade regulations...</div>}
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <input
              value={mentorInput}
              onChange={(e) => setMentorInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleMentorSend()}
              placeholder="Ask your trade question (e.g. How to get 0% duty under India-UAE CEPA?)..."
              style={{ flex: 1, padding: '10px 14px', borderRadius: 10, border: '1px solid #CBD5E1', fontSize: 13 }}
            />
            <button onClick={handleMentorSend} style={{ padding: '10px 20px', borderRadius: 10, background: '#2563EB', color: 'white', fontWeight: 700, fontSize: 13, border: 'none', cursor: 'pointer' }}>
              Send
            </button>
          </div>
        </div>
      )}

      {/* 13. CERTIFICATIONS EXAM */}
      {activeTab === 'certification' && (
        <div style={{ background: 'white', borderRadius: 16, padding: 24, border: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={22} color="#16A34A" /> Global Export Specialist Certification Exam
          </div>
          <div style={{ fontSize: 12, color: '#64748B', marginBottom: 20 }}>Answer all 4 questions correctly to earn 500 XP and unlock your official digital export readiness certificate.</div>

          {!certGenerated ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {quizQuestions.map((q, idx) => (
                <div key={q.id} style={{ background: '#F8FAFC', padding: 16, borderRadius: 12, border: '1px solid #E2E8F0' }}>
                  <div style={{ fontSize: 13, fontWeight: 800, marginBottom: 10 }}>Question {idx + 1}: {q.question}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {q.options.map((opt) => (
                      <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer', padding: '6px 10px', borderRadius: 6, background: quizAnswers[q.id] === opt ? '#DBEAFE' : 'white', border: '1px solid #CBD5E1' }}>
                        <input
                          type="radio"
                          name={q.id}
                          checked={quizAnswers[q.id] === opt}
                          onChange={() => setQuizAnswers({ ...quizAnswers, [q.id]: opt })}
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                </div>
              ))}

              <button onClick={handleQuizSubmit} style={{ padding: '12px 24px', borderRadius: 10, background: '#16A34A', color: 'white', fontWeight: 800, fontSize: 14, border: 'none', cursor: 'pointer', alignSelf: 'flex-start' }}>
                Submit Exam & Generate Certificate →
              </button>
            </div>
          ) : (
            <div style={{ background: 'linear-gradient(135deg, #0F172A, #1E3A8A)', color: 'white', borderRadius: 20, padding: 32, textAlign: 'center', border: '2px solid #22C55E' }}>
              <Award size={56} color="#22C55E" style={{ margin: '0 auto 12px' }} />
              <div style={{ fontSize: 22, fontWeight: 800, color: '#22C55E' }}>CERTIFICATE OF GLOBAL EXPORT READINESS</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>This certifies that</div>
              <div style={{ fontSize: 24, fontWeight: 800, margin: '12px 0' }}>Rajesh Kumar (TradeNavigator Learner)</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)', maxWidth: 500, margin: '0 auto 20px' }}>
                Has successfully passed the 2026 International Trade Compliance, HS Coding, Incoterms 2020, and Customs Procedures Exam.
              </div>
              <div style={{ display: 'inline-flex', gap: 12 }}>
                <button
                  onClick={() => {
                    if (addToast) addToast({ id: Date.now(), title: '📄 Certificate Downloaded', message: 'PDF Export Readiness Certificate saved to your device!', severity: 'success' });
                  }}
                  style={{ padding: '10px 20px', borderRadius: 10, background: '#22C55E', color: '#0F172A', fontWeight: 800, fontSize: 12, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}
                >
                  <Download size={14} /> Download PDF Certificate
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Helper LayoutGridIcon component
const LayoutGridIcon: React.FC<{ size?: number; color?: string }> = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);
