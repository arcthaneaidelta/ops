export interface User {
  name: string;
  role: string;
}

export interface Property {
  id: number;
  name: string;
}

export interface Stats {
  activeConversions: number;
  pendingReview: number;
  approvedThisWeek: number;
  governanceFlags: number;
}

export interface Milestone {
  id: string;
  title: string;
  date: string;
  status: "complete" | "in-progress" | "upcoming";
}

export interface Conversion {
  id: string;
  name: string;
  type: string;
  source: string;
  status: "draft" | "under-review" | "approved" | "published" | "ai-assisted" | "flagged";
  lastUpdated: string;
}

export interface DeploymentQueueItem {
  id: string;
  name: string;
  type: string;
  target: string;
  scope: string;
  status: "draft" | "under-review" | "approved" | "published" | "ai-assisted" | "flagged";
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  object: string;
  result: string;
  isAi?: boolean;
}

export interface ObjectTypeCount {
  type: string;
  count: number;
  percent: number;
}

export interface GovernanceRule {
  id: string;
  title: string;
  description: string;
}

export const currentUser: User = {
  name: "Demo User",
  role: "Hotel Operations Manager"
};

export const portfolio: Property[] = [
  { id: 1, name: "Grand Hotel Downtown" },
  { id: 2, name: "Harbor Suites" },
  { id: 3, name: "Airport Inn" }
];

export const stats: Stats = {
  activeConversions: 7,
  pendingReview: 3,
  approvedThisWeek: 12,
  governanceFlags: 1
};

export const milestones: Milestone[] = [
  { id: "M1", title: "Architecture Mapping & Object Model Validation", date: "May 29", status: "complete" },
  { id: "M2", title: "Shared Deployment Layer Foundation", date: "June 6", status: "complete" },
  { id: "M3", title: "Operational Conversion Engine", date: "June 19", status: "in-progress" },
  { id: "M4", title: "Propagation & Deployment Preparation", date: "June 27", status: "upcoming" },
  { id: "M5", title: "QA, Governance Audit & Production Hardening", date: "July 4", status: "upcoming" }
];

export const conversions: Conversion[] = [
  { id: "c1", name: "Guest Injury Incident Report", type: "Incident Report", source: "PDF Upload", status: "under-review", lastUpdated: "2 hours ago" },
  { id: "c2", name: "PTAC Unit PM Checklist", type: "PM Workflow", source: "Spreadsheet Import", status: "ai-assisted", lastUpdated: "4 hours ago" },
  { id: "c3", name: "Breakfast Attendant Sidework", type: "Checklist", source: "Conversational", status: "approved", lastUpdated: "Yesterday" },
  { id: "c4", name: "Deep Clean Program — Suites", type: "Recurring Program", source: "SOP Paste", status: "draft", lastUpdated: "Yesterday" },
  { id: "c5", name: "Pool Safety Inspection", type: "Inspection Workflow", source: "PDF Upload", status: "flagged", lastUpdated: "2 days ago" },
  { id: "c6", name: "Housekeeping Standards SOP", type: "SOP", source: "Manual", status: "published", lastUpdated: "3 days ago" }
];

export const deploymentQueue: DeploymentQueueItem[] = [
  { id: "d1", name: "Breakfast Attendant Sidework", type: "Checklist", target: "Agenda Execution", scope: "Property-wide", status: "approved" },
  { id: "d2", name: "PTAC Unit PM Checklist", type: "PM Workflow", target: "Recurring Task", scope: "Dept: Maintenance", status: "under-review" },
  { id: "d3", name: "Pool Safety Inspection", type: "Inspection", target: "Verification Workflow", scope: "Portfolio-wide", status: "flagged" },
  { id: "d4", name: "Deep Clean Program", type: "Recurring Program", target: "Operational Program", scope: "Multi-property", status: "draft" }
];

export const auditLog: AuditLogEntry[] = [
  { id: "a1", timestamp: "Today 14:32", actor: "Demo User", action: "AI Draft Generated", object: "Guest Injury Report", result: "Draft Created", isAi: true },
  { id: "a2", timestamp: "Today 14:30", actor: "Demo User", action: "Confirmation Provided", object: "Guest Injury Report", result: "Preview Confirmed" },
  { id: "a3", timestamp: "Today 11:15", actor: "J. Martinez", action: "Approved", object: "Breakfast Checklist", result: "Approved" },
  { id: "a4", timestamp: "Yesterday 16:40", actor: "AI System", action: "Flagged", object: "Pool Inspection", result: "2 Unsupported Fields", isAi: true },
  { id: "a5", timestamp: "Yesterday 14:10", actor: "Demo User", action: "PDF Uploaded", object: "Pool Inspection", result: "Parsed" },
  { id: "a6", timestamp: "2 days ago", actor: "Admin", action: "Published", object: "Housekeeping SOP", result: "Published" }
];

export const objectTypeCounts: ObjectTypeCount[] = [
  { type: "Checklists", count: 18, percent: 100 },
  { type: "SOPs", count: 9, percent: 50 },
  { type: "PM Workflows", count: 6, percent: 33 },
  { type: "Inspection Workflows", count: 5, percent: 28 },
  { type: "Recurring Programs", count: 4, percent: 22 },
  { type: "Incident Reports", count: 3, percent: 17 }
];

export const governanceRules: GovernanceRule[] = [
  { id: "g1", title: "Non-Autonomous Operationalization", description: "AI may recommend structures, classifications, and deployment targets. AI may not activate, publish, assign, or deploy without explicit human authorization." },
  { id: "g2", title: "Shared Infrastructure Enforcement", description: "Isolated governance, recurrence, lifecycle, permission, audit, or deployment systems may not be introduced where shared architecture layers exist." },
  { id: "g3", title: "Execution Boundary Enforcement", description: "Ops Studio may not become a direct execution runtime surface. Task completion, escalation, and verification remain in governed execution systems." },
  { id: "g4", title: "Rollback Protection", description: "All deployment-related architecture remains reversible and non-destructive until explicitly approved for production deployment." },
  { id: "g5", title: "Tenant Safety Enforcement", description: "All deployment and propagation behaviors must preserve tenant-safe isolation and hotel_id governance compatibility." }
];
