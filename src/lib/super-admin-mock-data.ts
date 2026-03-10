// ── Super Admin Mock Data ──────────────────────────────────

export interface Tenant {
  id: string;
  name: string;
  domain: string;
  status: "active" | "suspended" | "trial";
  tier: "starter" | "professional" | "enterprise";
  adminEmail: string;
  providers: number;
  users: number;
  revenue: number;
  features: string[];
  vertical: string;
  createdAt: string;
}

export interface PlatformProvider {
  id: string;
  name: string;
  tenant: string;
  category: string;
  status: "active" | "pending" | "suspended" | "rejected";
  verified: boolean;
  rating: number;
  reviews: number;
  revenue: number;
  listed: string;
  lastActive: string;
  flagged: boolean;
}

export interface AuditEntry {
  id: string;
  actor: string;
  action: string;
  entity: string;
  entityId: string;
  timestamp: string;
  details: string;
}

export const platformMetrics = {
  totalTenants: 47,
  activeProviders: 2_841,
  pendingVerifications: 126,
  pendingApprovals: 38,
  revenueThisMonth: 284_920,
  revenuePrevMonth: 261_400,
  activeSubscriptions: 1_892,
  bookingsToday: 347,
  conversionRate: 12.4,
  flaggedContent: 14,
  totalUsers: 18_420,
  searchesThisWeek: 42_190,
};

export const revenueByMonth = [
  { month: "Sep", revenue: 198_000 },
  { month: "Oct", revenue: 212_000 },
  { month: "Nov", revenue: 228_500 },
  { month: "Dec", revenue: 241_000 },
  { month: "Jan", revenue: 261_400 },
  { month: "Feb", revenue: 284_920 },
];

export const providersByCategory = [
  { category: "Health & Medical", count: 842 },
  { category: "Legal Services", count: 524 },
  { category: "Contractors", count: 618 },
  { category: "Fitness & Wellness", count: 389 },
  { category: "Financial Services", count: 271 },
  { category: "Education", count: 197 },
];

export const tenants: Tenant[] = [
  { id: "t1", name: "HealthConnect Bay Area", domain: "healthconnect-ba.com", status: "active", tier: "enterprise", adminEmail: "admin@healthconnect-ba.com", providers: 342, users: 4_210, revenue: 48_200, features: ["booking", "telehealth", "insurance-filter", "messaging"], vertical: "Health & Medical", createdAt: "2024-03-15" },
  { id: "t2", name: "LegalFind National", domain: "legalfind.com", status: "active", tier: "professional", adminEmail: "ops@legalfind.com", providers: 218, users: 2_890, revenue: 32_100, features: ["booking", "messaging", "intake-forms"], vertical: "Legal Services", createdAt: "2024-05-22" },
  { id: "t3", name: "BuilderHub West", domain: "builderhub-west.com", status: "active", tier: "enterprise", adminEmail: "admin@builderhub.com", providers: 405, users: 3_150, revenue: 41_800, features: ["booking", "comparison", "messaging"], vertical: "Contractors", createdAt: "2024-01-10" },
  { id: "t4", name: "FitDirectory Pro", domain: "fitdirectory.pro", status: "trial", tier: "starter", adminEmail: "trial@fitdir.com", providers: 67, users: 540, revenue: 0, features: ["booking"], vertical: "Fitness & Wellness", createdAt: "2026-01-28" },
  { id: "t5", name: "FinAdvisor Network", domain: "finadvisor.net", status: "active", tier: "professional", adminEmail: "admin@finadvisor.net", providers: 189, users: 1_820, revenue: 28_400, features: ["booking", "messaging", "analytics"], vertical: "Financial Services", createdAt: "2024-08-03" },
  { id: "t6", name: "TutorMap Regional", domain: "tutormap.io", status: "suspended", tier: "starter", adminEmail: "hello@tutormap.io", providers: 34, users: 280, revenue: 1_200, features: ["booking"], vertical: "Education", createdAt: "2025-06-14" },
  { id: "t7", name: "DentalSpot California", domain: "dentalspot.ca", status: "active", tier: "professional", adminEmail: "admin@dentalspot.ca", providers: 156, users: 2_100, revenue: 24_600, features: ["booking", "telehealth", "insurance-filter"], vertical: "Health & Medical", createdAt: "2024-11-20" },
  { id: "t8", name: "HomePro Services", domain: "homepro-svc.com", status: "active", tier: "enterprise", adminEmail: "ops@homepro.com", providers: 512, users: 4_800, revenue: 56_300, features: ["booking", "comparison", "messaging", "analytics"], vertical: "Contractors", createdAt: "2023-09-01" },
];

export const platformProviders: PlatformProvider[] = [
  { id: "p1", name: "Dr. Sarah Chen", tenant: "HealthConnect Bay Area", category: "Health & Medical", status: "active", verified: true, rating: 4.9, reviews: 127, revenue: 3_400, listed: "2024-06-10", lastActive: "2026-02-28", flagged: false },
  { id: "p2", name: "Martinez & Associates Law", tenant: "LegalFind National", category: "Legal Services", status: "active", verified: true, rating: 4.7, reviews: 89, revenue: 2_800, listed: "2024-07-15", lastActive: "2026-02-27", flagged: false },
  { id: "p3", name: "Precision Builders Co.", tenant: "BuilderHub West", category: "Contractors", status: "active", verified: true, rating: 4.6, reviews: 64, revenue: 2_100, listed: "2024-04-20", lastActive: "2026-02-26", flagged: false },
  { id: "p4", name: "Elevate Fitness Studio", tenant: "FitDirectory Pro", category: "Fitness & Wellness", status: "pending", verified: false, rating: 4.8, reviews: 156, revenue: 0, listed: "2026-02-01", lastActive: "2026-02-25", flagged: false },
  { id: "p5", name: "Greenfield Financial Advisory", tenant: "FinAdvisor Network", category: "Financial Services", status: "active", verified: true, rating: 4.5, reviews: 43, revenue: 1_900, listed: "2024-09-12", lastActive: "2026-02-24", flagged: false },
  { id: "p6", name: "Mindful Therapy Collective", tenant: "HealthConnect Bay Area", category: "Health & Medical", status: "active", verified: true, rating: 4.8, reviews: 92, revenue: 4_100, listed: "2024-05-08", lastActive: "2026-02-28", flagged: false },
  { id: "p7", name: "QuickFix Plumbing", tenant: "HomePro Services", category: "Contractors", status: "active", verified: true, rating: 3.9, reviews: 21, revenue: 800, listed: "2025-03-14", lastActive: "2026-02-20", flagged: true },
  { id: "p8", name: "Sunrise Dental Care", tenant: "DentalSpot California", category: "Health & Medical", status: "pending", verified: false, rating: 0, reviews: 0, revenue: 0, listed: "2026-02-22", lastActive: "2026-02-22", flagged: false },
  { id: "p9", name: "Peak Performance Training", tenant: "FitDirectory Pro", category: "Fitness & Wellness", status: "rejected", verified: false, rating: 0, reviews: 0, revenue: 0, listed: "2026-01-30", lastActive: "2026-01-30", flagged: true },
  { id: "p10", name: "Harbor Law Group", tenant: "LegalFind National", category: "Legal Services", status: "suspended", verified: true, rating: 4.2, reviews: 37, revenue: 1_600, listed: "2024-12-01", lastActive: "2026-01-15", flagged: true },
];

export const auditLog: AuditEntry[] = [
  { id: "a1", actor: "super@thotic.com", action: "SUSPEND_TENANT", entity: "Tenant", entityId: "t6", timestamp: "2026-02-28 14:32:01", details: "Suspended TutorMap Regional — payment failure" },
  { id: "a2", actor: "super@thotic.com", action: "APPROVE_PROVIDER", entity: "Provider", entityId: "p1", timestamp: "2026-02-28 13:10:44", details: "Approved Dr. Sarah Chen listing" },
  { id: "a3", actor: "super@thotic.com", action: "REJECT_PROVIDER", entity: "Provider", entityId: "p9", timestamp: "2026-02-27 11:22:18", details: "Rejected Peak Performance Training — incomplete credentials" },
  { id: "a4", actor: "super@thotic.com", action: "SUSPEND_PROVIDER", entity: "Provider", entityId: "p10", timestamp: "2026-02-26 09:45:33", details: "Suspended Harbor Law Group — fraud report investigation" },
  { id: "a5", actor: "super@thotic.com", action: "CREATE_TENANT", entity: "Tenant", entityId: "t4", timestamp: "2026-01-28 08:00:00", details: "Created FitDirectory Pro trial tenant" },
  { id: "a6", actor: "super@thotic.com", action: "UPDATE_FEATURE_FLAG", entity: "Tenant", entityId: "t1", timestamp: "2026-02-25 16:15:22", details: "Enabled telehealth module for HealthConnect Bay Area" },
  { id: "a7", actor: "super@thotic.com", action: "OVERRIDE_RATING", entity: "Provider", entityId: "p7", timestamp: "2026-02-24 10:30:00", details: "Reset QuickFix Plumbing rating — fraudulent review removal" },
];

// ── Verification Engine ────────────────────────────────────

export interface VerificationType {
  id: string;
  name: string;
  description: string;
  required: boolean;
  autoExpire: boolean;
  expiryDays: number;
  vertical: string | "all";
  status: "active" | "disabled";
}

export interface VerificationRequest {
  id: string;
  providerId: string;
  providerName: string;
  tenant: string;
  category: string;
  type: string;
  documentName: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected" | "expired";
  riskScore: number;
  riskFactors: string[];
  notes: string;
  reviewedBy: string | null;
  reviewedAt: string | null;
}

export const verificationTypes: VerificationType[] = [
  { id: "vt1", name: "Professional License", description: "State-issued professional license (medical, legal, contractor)", required: true, autoExpire: true, expiryDays: 365, vertical: "all", status: "active" },
  { id: "vt2", name: "Board Certification", description: "Specialty board certification for medical providers", required: true, autoExpire: true, expiryDays: 730, vertical: "Health & Medical", status: "active" },
  { id: "vt3", name: "Bar Admission", description: "State bar admission and good standing verification", required: true, autoExpire: true, expiryDays: 365, vertical: "Legal Services", status: "active" },
  { id: "vt4", name: "Insurance Certificate", description: "General liability and professional liability insurance", required: true, autoExpire: true, expiryDays: 365, vertical: "all", status: "active" },
  { id: "vt5", name: "Background Check", description: "Criminal background check via third-party provider", required: false, autoExpire: true, expiryDays: 365, vertical: "all", status: "active" },
  { id: "vt6", name: "Business Registration", description: "Secretary of State business registration / DBA", required: false, autoExpire: false, expiryDays: 0, vertical: "all", status: "active" },
  { id: "vt7", name: "Contractor Bond", description: "Surety bond for licensed contractors", required: true, autoExpire: true, expiryDays: 365, vertical: "Contractors", status: "active" },
  { id: "vt8", name: "DEA Registration", description: "DEA registration for prescribing providers", required: false, autoExpire: true, expiryDays: 1095, vertical: "Health & Medical", status: "active" },
  { id: "vt9", name: "CPR Certification", description: "Current CPR/BLS certification", required: false, autoExpire: true, expiryDays: 730, vertical: "Fitness & Wellness", status: "disabled" },
  { id: "vt10", name: "Teaching Credential", description: "State teaching credential or equivalent certification", required: false, autoExpire: true, expiryDays: 1825, vertical: "Education", status: "disabled" },
];

export const verificationQueue: VerificationRequest[] = [
  { id: "vr1", providerId: "p8", providerName: "Sunrise Dental Care", tenant: "DentalSpot California", category: "Health & Medical", type: "Professional License", documentName: "CA_Dental_License_2026.pdf", submittedAt: "2026-02-28 09:15", status: "pending", riskScore: 12, riskFactors: ["New provider", "First submission"], notes: "", reviewedBy: null, reviewedAt: null },
  { id: "vr2", providerId: "p8", providerName: "Sunrise Dental Care", tenant: "DentalSpot California", category: "Health & Medical", type: "Insurance Certificate", documentName: "Liability_Insurance_SunriseDental.pdf", submittedAt: "2026-02-28 09:18", status: "pending", riskScore: 8, riskFactors: ["New provider"], notes: "", reviewedBy: null, reviewedAt: null },
  { id: "vr3", providerId: "p4", providerName: "Elevate Fitness Studio", tenant: "FitDirectory Pro", category: "Fitness & Wellness", type: "Insurance Certificate", documentName: "GL_Insurance_Elevate_2026.pdf", submittedAt: "2026-02-27 14:30", status: "pending", riskScore: 22, riskFactors: ["Trial tenant", "Unverified provider", "First submission"], notes: "", reviewedBy: null, reviewedAt: null },
  { id: "vr4", providerId: "p4", providerName: "Elevate Fitness Studio", tenant: "FitDirectory Pro", category: "Fitness & Wellness", type: "Background Check", documentName: "BGCheck_ElevateFitness_Report.pdf", submittedAt: "2026-02-27 14:35", status: "pending", riskScore: 35, riskFactors: ["Trial tenant", "Unverified provider", "Third-party report mismatch"], notes: "Background check report has inconsistent dates", reviewedBy: null, reviewedAt: null },
  { id: "vr5", providerId: "p7", providerName: "QuickFix Plumbing", tenant: "HomePro Services", category: "Contractors", type: "Contractor Bond", documentName: "Surety_Bond_QuickFix_2026.pdf", submittedAt: "2026-02-26 11:00", status: "pending", riskScore: 58, riskFactors: ["Flagged provider", "Previous complaint", "Bond amount below threshold"], notes: "Provider flagged for fraud investigation", reviewedBy: null, reviewedAt: null },
  { id: "vr6", providerId: "p1", providerName: "Dr. Sarah Chen", tenant: "HealthConnect Bay Area", category: "Health & Medical", type: "Board Certification", documentName: "ABFM_Cert_SarahChen_2026.pdf", submittedAt: "2026-02-25 08:40", status: "approved", riskScore: 3, riskFactors: [], notes: "Renewal — verified against ABFM registry", reviewedBy: "super@thotic.com", reviewedAt: "2026-02-25 10:15" },
  { id: "vr7", providerId: "p2", providerName: "Martinez & Associates Law", tenant: "LegalFind National", category: "Legal Services", type: "Bar Admission", documentName: "CA_Bar_Martinez_2026.pdf", submittedAt: "2026-02-24 16:20", status: "approved", riskScore: 5, riskFactors: [], notes: "Verified against State Bar website", reviewedBy: "super@thotic.com", reviewedAt: "2026-02-24 17:00" },
  { id: "vr8", providerId: "p9", providerName: "Peak Performance Training", tenant: "FitDirectory Pro", category: "Fitness & Wellness", type: "Professional License", documentName: "NASM_Cert_PeakPerf.pdf", submittedAt: "2026-02-20 10:00", status: "rejected", riskScore: 72, riskFactors: ["Document appears altered", "Certification number invalid", "Provider previously rejected"], notes: "NASM registry lookup failed — cert number does not exist", reviewedBy: "super@thotic.com", reviewedAt: "2026-02-20 14:30" },
  { id: "vr9", providerId: "p10", providerName: "Harbor Law Group", tenant: "LegalFind National", category: "Legal Services", type: "Insurance Certificate", documentName: "ProfLiability_HarborLaw_2025.pdf", submittedAt: "2026-01-10 09:00", status: "expired", riskScore: 45, riskFactors: ["Document expired", "Provider suspended"], notes: "Insurance expired 2025-12-31 — no renewal submitted", reviewedBy: "super@thotic.com", reviewedAt: "2026-01-15 11:00" },
  { id: "vr10", providerId: "p3", providerName: "Precision Builders Co.", tenant: "BuilderHub West", category: "Contractors", type: "Professional License", documentName: "CSLB_License_PrecisionBuilders.pdf", submittedAt: "2026-02-22 13:45", status: "approved", riskScore: 6, riskFactors: [], notes: "Verified against CSLB database", reviewedBy: "super@thotic.com", reviewedAt: "2026-02-22 15:10" },
];

// ── Category Tree ──────────────────────────────────────────

export interface CategoryNode {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  status: "active" | "draft" | "archived";
  providerCount: number;
  verticals: string[];
  metadata: { label: string; type: "text" | "select" | "boolean" | "number" }[];
  children: CategoryNode[];
}

export const verticals = [
  "Health & Medical",
  "Legal Services",
  "Contractors",
  "Fitness & Wellness",
  "Financial Services",
  "Education",
  "Real Estate",
  "Automotive",
];

export const categoryTree: CategoryNode[] = [
  {
    id: "cat-1", name: "Health & Medical", slug: "health-medical", status: "active", providerCount: 842, verticals: ["Health & Medical"],
    metadata: [
      { label: "License Number", type: "text" },
      { label: "Accepts Insurance", type: "boolean" },
      { label: "Telehealth Available", type: "boolean" },
    ],
    children: [
      {
        id: "cat-1-1", name: "Primary Care", slug: "primary-care", status: "active", providerCount: 218, verticals: ["Health & Medical"],
        metadata: [{ label: "Board Certified", type: "boolean" }],
        children: [
          { id: "cat-1-1-1", name: "Family Medicine", slug: "family-medicine", status: "active", providerCount: 124, verticals: ["Health & Medical"], metadata: [], children: [] },
          { id: "cat-1-1-2", name: "Internal Medicine", slug: "internal-medicine", status: "active", providerCount: 94, verticals: ["Health & Medical"], metadata: [], children: [] },
        ],
      },
      {
        id: "cat-1-2", name: "Dental", slug: "dental", status: "active", providerCount: 156, verticals: ["Health & Medical"],
        metadata: [{ label: "Emergency Services", type: "boolean" }],
        children: [
          { id: "cat-1-2-1", name: "General Dentistry", slug: "general-dentistry", status: "active", providerCount: 98, verticals: ["Health & Medical"], metadata: [], children: [] },
          { id: "cat-1-2-2", name: "Orthodontics", slug: "orthodontics", status: "active", providerCount: 58, verticals: ["Health & Medical"], metadata: [], children: [] },
        ],
      },
      {
        id: "cat-1-3", name: "Mental Health", slug: "mental-health", status: "active", providerCount: 203, verticals: ["Health & Medical"],
        metadata: [{ label: "Specialization", type: "select" }, { label: "Online Sessions", type: "boolean" }],
        children: [
          { id: "cat-1-3-1", name: "Therapy & Counseling", slug: "therapy-counseling", status: "active", providerCount: 142, verticals: ["Health & Medical"], metadata: [], children: [] },
          { id: "cat-1-3-2", name: "Psychiatry", slug: "psychiatry", status: "active", providerCount: 61, verticals: ["Health & Medical"], metadata: [], children: [] },
        ],
      },
      { id: "cat-1-4", name: "Chiropractic", slug: "chiropractic", status: "active", providerCount: 89, verticals: ["Health & Medical", "Fitness & Wellness"], metadata: [], children: [] },
      { id: "cat-1-5", name: "Optometry", slug: "optometry", status: "draft", providerCount: 0, verticals: ["Health & Medical"], metadata: [], children: [] },
    ],
  },
  {
    id: "cat-2", name: "Legal Services", slug: "legal-services", status: "active", providerCount: 524, verticals: ["Legal Services"],
    metadata: [
      { label: "Bar Number", type: "text" },
      { label: "Free Consultation", type: "boolean" },
      { label: "Practice Areas", type: "select" },
    ],
    children: [
      { id: "cat-2-1", name: "Family Law", slug: "family-law", status: "active", providerCount: 142, verticals: ["Legal Services"], metadata: [], children: [] },
      { id: "cat-2-2", name: "Criminal Defense", slug: "criminal-defense", status: "active", providerCount: 98, verticals: ["Legal Services"], metadata: [], children: [] },
      { id: "cat-2-3", name: "Personal Injury", slug: "personal-injury", status: "active", providerCount: 116, verticals: ["Legal Services"], metadata: [], children: [] },
      { id: "cat-2-4", name: "Business Law", slug: "business-law", status: "active", providerCount: 87, verticals: ["Legal Services", "Financial Services"], metadata: [], children: [] },
      { id: "cat-2-5", name: "Immigration", slug: "immigration", status: "active", providerCount: 81, verticals: ["Legal Services"], metadata: [], children: [] },
    ],
  },
  {
    id: "cat-3", name: "Contractors", slug: "contractors", status: "active", providerCount: 618, verticals: ["Contractors"],
    metadata: [
      { label: "License #", type: "text" },
      { label: "Bonded & Insured", type: "boolean" },
      { label: "Service Radius (mi)", type: "number" },
    ],
    children: [
      { id: "cat-3-1", name: "Plumbing", slug: "plumbing", status: "active", providerCount: 145, verticals: ["Contractors"], metadata: [], children: [] },
      { id: "cat-3-2", name: "Electrical", slug: "electrical", status: "active", providerCount: 132, verticals: ["Contractors"], metadata: [], children: [] },
      { id: "cat-3-3", name: "HVAC", slug: "hvac", status: "active", providerCount: 98, verticals: ["Contractors"], metadata: [], children: [] },
      { id: "cat-3-4", name: "Roofing", slug: "roofing", status: "active", providerCount: 76, verticals: ["Contractors"], metadata: [], children: [] },
      { id: "cat-3-5", name: "Landscaping", slug: "landscaping", status: "active", providerCount: 89, verticals: ["Contractors"], metadata: [{ label: "Seasonal", type: "boolean" }], children: [] },
      { id: "cat-3-6", name: "General Contractor", slug: "general-contractor", status: "active", providerCount: 78, verticals: ["Contractors", "Real Estate"], metadata: [], children: [] },
    ],
  },
  {
    id: "cat-4", name: "Fitness & Wellness", slug: "fitness-wellness", status: "active", providerCount: 389, verticals: ["Fitness & Wellness"],
    metadata: [{ label: "Certification", type: "text" }],
    children: [
      { id: "cat-4-1", name: "Personal Training", slug: "personal-training", status: "active", providerCount: 156, verticals: ["Fitness & Wellness"], metadata: [], children: [] },
      { id: "cat-4-2", name: "Yoga & Pilates", slug: "yoga-pilates", status: "active", providerCount: 98, verticals: ["Fitness & Wellness"], metadata: [], children: [] },
      { id: "cat-4-3", name: "Nutrition", slug: "nutrition", status: "active", providerCount: 67, verticals: ["Fitness & Wellness", "Health & Medical"], metadata: [], children: [] },
      { id: "cat-4-4", name: "Massage Therapy", slug: "massage-therapy", status: "active", providerCount: 68, verticals: ["Fitness & Wellness", "Health & Medical"], metadata: [], children: [] },
    ],
  },
  {
    id: "cat-5", name: "Financial Services", slug: "financial-services", status: "active", providerCount: 271, verticals: ["Financial Services"],
    metadata: [{ label: "License Type", type: "select" }, { label: "Fiduciary", type: "boolean" }],
    children: [
      { id: "cat-5-1", name: "Financial Planning", slug: "financial-planning", status: "active", providerCount: 89, verticals: ["Financial Services"], metadata: [], children: [] },
      { id: "cat-5-2", name: "Tax Services", slug: "tax-services", status: "active", providerCount: 112, verticals: ["Financial Services"], metadata: [], children: [] },
      { id: "cat-5-3", name: "Insurance", slug: "insurance", status: "active", providerCount: 70, verticals: ["Financial Services"], metadata: [], children: [] },
    ],
  },
  {
    id: "cat-6", name: "Education", slug: "education", status: "active", providerCount: 197, verticals: ["Education"],
    metadata: [{ label: "Subject Area", type: "select" }, { label: "Online Available", type: "boolean" }],
    children: [
      { id: "cat-6-1", name: "Tutoring", slug: "tutoring", status: "active", providerCount: 98, verticals: ["Education"], metadata: [], children: [] },
      { id: "cat-6-2", name: "Test Prep", slug: "test-prep", status: "active", providerCount: 54, verticals: ["Education"], metadata: [], children: [] },
      { id: "cat-6-3", name: "Music Lessons", slug: "music-lessons", status: "active", providerCount: 45, verticals: ["Education"], metadata: [], children: [] },
    ],
  },
];

// ── Feature Flags ──────────────────────────────────────────

export interface FeatureFlag {
  id: string;
  key: string;
  name: string;
  description: string;
  category: "core" | "monetization" | "experimental" | "integration";
  defaultEnabled: boolean;
  overrides: { tenantId: string; tenantName: string; enabled: boolean }[];
  createdAt: string;
  updatedAt: string;
}

export const featureFlags: FeatureFlag[] = [
  { id: "ff1", key: "booking_system", name: "Booking System", description: "Online appointment scheduling and calendar management", category: "core", defaultEnabled: true, overrides: [], createdAt: "2024-01-10", updatedAt: "2026-02-15" },
  { id: "ff2", key: "telehealth", name: "Telehealth Module", description: "Video consultation and virtual visit capabilities", category: "core", defaultEnabled: false, overrides: [{ tenantId: "t1", tenantName: "HealthConnect Bay Area", enabled: true }, { tenantId: "t7", tenantName: "DentalSpot California", enabled: true }], createdAt: "2024-06-01", updatedAt: "2026-02-20" },
  { id: "ff3", key: "insurance_filter", name: "Insurance Filter", description: "Filter providers by accepted insurance plans", category: "core", defaultEnabled: false, overrides: [{ tenantId: "t1", tenantName: "HealthConnect Bay Area", enabled: true }, { tenantId: "t7", tenantName: "DentalSpot California", enabled: true }], createdAt: "2024-06-15", updatedAt: "2026-01-10" },
  { id: "ff4", key: "messaging", name: "In-App Messaging", description: "Direct messaging between providers and clients", category: "core", defaultEnabled: false, overrides: [{ tenantId: "t1", tenantName: "HealthConnect Bay Area", enabled: true }, { tenantId: "t2", tenantName: "LegalFind National", enabled: true }, { tenantId: "t3", tenantName: "BuilderHub West", enabled: true }, { tenantId: "t5", tenantName: "FinAdvisor Network", enabled: false }, { tenantId: "t8", tenantName: "HomePro Services", enabled: true }], createdAt: "2024-03-20", updatedAt: "2026-02-28" },
  { id: "ff5", key: "comparison_tool", name: "Provider Comparison", description: "Side-by-side provider comparison tool", category: "core", defaultEnabled: false, overrides: [{ tenantId: "t3", tenantName: "BuilderHub West", enabled: true }, { tenantId: "t8", tenantName: "HomePro Services", enabled: true }], createdAt: "2024-09-01", updatedAt: "2026-02-10" },
  { id: "ff6", key: "intake_forms", name: "Intake Forms", description: "Custom client intake forms and questionnaires", category: "core", defaultEnabled: false, overrides: [{ tenantId: "t2", tenantName: "LegalFind National", enabled: true }], createdAt: "2025-01-15", updatedAt: "2026-01-20" },
  { id: "ff7", key: "advanced_analytics", name: "Advanced Analytics", description: "Enhanced reporting dashboards for tenant admins", category: "monetization", defaultEnabled: false, overrides: [{ tenantId: "t5", tenantName: "FinAdvisor Network", enabled: true }, { tenantId: "t8", tenantName: "HomePro Services", enabled: true }], createdAt: "2025-03-01", updatedAt: "2026-02-25" },
  { id: "ff8", key: "white_label", name: "White Label Branding", description: "Full custom branding with removed platform attribution", category: "monetization", defaultEnabled: false, overrides: [{ tenantId: "t1", tenantName: "HealthConnect Bay Area", enabled: true }, { tenantId: "t8", tenantName: "HomePro Services", enabled: true }], createdAt: "2025-06-01", updatedAt: "2026-02-18" },
  { id: "ff9", key: "ai_matching", name: "AI Provider Matching", description: "ML-powered provider recommendations based on user needs", category: "experimental", defaultEnabled: false, overrides: [{ tenantId: "t1", tenantName: "HealthConnect Bay Area", enabled: true }], createdAt: "2026-01-01", updatedAt: "2026-02-28" },
  { id: "ff10", key: "api_access", name: "API Access", description: "REST and webhook integrations for tenant systems", category: "integration", defaultEnabled: false, overrides: [{ tenantId: "t8", tenantName: "HomePro Services", enabled: true }], createdAt: "2025-08-01", updatedAt: "2026-02-12" },
  { id: "ff11", key: "sms_notifications", name: "SMS Notifications", description: "SMS appointment reminders and notifications", category: "integration", defaultEnabled: false, overrides: [], createdAt: "2026-02-01", updatedAt: "2026-02-01" },
  { id: "ff12", key: "review_gating", name: "Review Gating", description: "Require verified booking before leaving a review", category: "experimental", defaultEnabled: false, overrides: [{ tenantId: "t2", tenantName: "LegalFind National", enabled: true }], createdAt: "2026-01-15", updatedAt: "2026-02-22" },
];

// ── Monetization ───────────────────────────────────────────

export interface SubscriptionTier {
  id: string;
  name: string;
  slug: "starter" | "professional" | "enterprise";
  price: number;
  billingCycle: "monthly" | "annual";
  maxProviders: number;
  maxUsers: number;
  includedFeatures: string[];
  activeTenants: number;
  mrr: number;
  color: string;
}

export const subscriptionTiers: SubscriptionTier[] = [
  { id: "tier-1", name: "Starter", slug: "starter", price: 99, billingCycle: "monthly", maxProviders: 100, maxUsers: 1000, includedFeatures: ["booking_system"], activeTenants: 12, mrr: 1_188, color: "hsl(var(--muted-foreground))" },
  { id: "tier-2", name: "Professional", slug: "professional", price: 299, billingCycle: "monthly", maxProviders: 500, maxUsers: 5000, includedFeatures: ["booking_system", "messaging", "intake_forms", "advanced_analytics"], activeTenants: 23, mrr: 6_877, color: "hsl(var(--primary))" },
  { id: "tier-3", name: "Enterprise", slug: "enterprise", price: 799, billingCycle: "monthly", maxProviders: -1, maxUsers: -1, includedFeatures: ["booking_system", "messaging", "telehealth", "insurance_filter", "comparison_tool", "intake_forms", "advanced_analytics", "white_label", "api_access"], activeTenants: 12, mrr: 9_588, color: "hsl(var(--success))" },
];

export const monthlyRevenue = [
  { month: "Sep", starter: 890, professional: 4_200, enterprise: 6_400, total: 11_490 },
  { month: "Oct", starter: 980, professional: 4_800, enterprise: 7_200, total: 12_980 },
  { month: "Nov", starter: 1_050, professional: 5_300, enterprise: 7_800, total: 14_150 },
  { month: "Dec", starter: 1_100, professional: 5_600, enterprise: 8_400, total: 15_100 },
  { month: "Jan", starter: 1_150, professional: 6_200, enterprise: 9_000, total: 16_350 },
  { month: "Feb", starter: 1_188, professional: 6_877, enterprise: 9_588, total: 17_653 },
];

export const revenueBreakdown = [
  { source: "Subscriptions", amount: 17_653, percentage: 62 },
  { source: "Transaction Fees", amount: 5_840, percentage: 20 },
  { source: "Premium Listings", amount: 3_120, percentage: 11 },
  { source: "API Usage", amount: 1_980, percentage: 7 },
];
