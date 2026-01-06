import { Client, RiskLevel, TaskStatus, ComplianceTask, Document, DocStatus, User, AuditLog, DocCategory, ComplianceTemplate } from '../types';

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'Alpine UCITS Management S.A.',
    type: 'UCITS ManCo',
    staffCount: 12,
    location: 'Luxembourg',
    riskLevel: RiskLevel.LOW,
    riskJustification: 'Standard UCITS structure with internal RC/RR. Low geographical risk. Well-established institutional shareholders.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    officers: '1 RC + 1 RR (Internal)',
    status: 'Active',
    responsibleEmail: 'compliance@alpine.lu'
  },
  {
    id: '2',
    name: 'Horizon Alternatives S.A.',
    type: 'AIFM',
    staffCount: 35,
    location: 'Luxembourg',
    riskLevel: RiskLevel.MEDIUM,
    riskJustification: 'Private Equity / Real Estate assets. Diverse investor base including HNWI. Outsourced fund administration.',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    officers: '2 Compliance Officers + 1 External RC',
    status: 'Active',
    responsibleEmail: 'compliance@horizon-alt.lu'
  },
  {
    id: '3',
    name: 'LuxTrust Fiduciary & Multi-Family Office',
    type: 'Fiduciary',
    staffCount: 8,
    location: 'Luxembourg',
    riskLevel: RiskLevel.HIGH,
    riskJustification: 'Complex UBO structure involving non-EU trusts. Significant exposure to PEPs and high-net-worth individuals from emerging markets.',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80',
    officers: '1 Senior Compliance Lead + External Audit',
    status: 'Active',
    responsibleEmail: 'mfo@luxtrust-fiduciary.lu'
  }
];

export const mockTemplates: ComplianceTemplate[] = [
  {
    id: '1',
    entityType: 'AIFM',
    taskName: 'Annual AML Report',
    category: 'AML',
    riskLevel: RiskLevel.HIGH,
    frequency: 'Yearly',
    requiredDocument: 'AML Annual Report'
  },
  {
    id: '2',
    entityType: 'AIFM',
    taskName: 'UBO Verification',
    category: 'KYC',
    riskLevel: RiskLevel.HIGH,
    frequency: 'Onboarding',
    requiredDocument: 'UBO Declaration'
  },
  {
    id: '3',
    entityType: 'Fiduciary',
    taskName: 'Complaints Log Review',
    category: 'Compliance',
    riskLevel: RiskLevel.MEDIUM,
    frequency: 'Quarterly',
    requiredDocument: 'Complaints Register'
  }
];

export const mockDocuments: Document[] = [
  // Alpine (Low Risk)
  { 
    id: 'DOC-001', 
    clientId: '1',
    name: 'RCS Extract - Alpine UCITS', 
    category: DocCategory.IDENTIFICATION,
    type: 'RCS extract', 
    status: DocStatus.COMPLETE,
    expiryDate: '2024-09-15', 
    uploadDate: '2024-03-01', 
    owner: 'compliance@alpine.lu',
    assignedReviewer: 'admin@luxcomply.lu',
    fileUrl: 's3://luxcomply-prod/org-1/rcs_2024.pdf',
    storageRegion: 'eu-central-1',
    encryption: 'SSE-KMS',
    checksum: 'sha256:7f83b1657ff1712398...'
  },
  // Horizon (Medium Risk)
  { 
    id: 'DOC-002', 
    clientId: '2',
    name: 'Articles of Association - Horizon', 
    category: DocCategory.IDENTIFICATION,
    type: 'Articles', 
    status: DocStatus.PROCESSING,
    uploadDate: '2024-03-12', 
    owner: 'user@horizon.lu',
    assignedReviewer: 'reviewer@luxcomply.lu',
    fileUrl: 's3://luxcomply-prod/org-2/aoa_v2.pdf',
    storageRegion: 'eu-central-1',
    encryption: 'SSE-KMS'
  },
  // LuxTrust (High Risk)
  { 
    id: 'DOC-003', 
    clientId: '3',
    name: 'UBO Declaration - Trust A', 
    category: DocCategory.OWNERSHIP,
    type: 'UBO declaration', 
    status: DocStatus.NEEDS_CORRECTION,
    rejectionReason: 'The provided document does not list the underlying beneficiaries of the holding entity.',
    uploadDate: '2024-02-15', 
    owner: 'mfo@luxtrust.lu',
    assignedReviewer: 'admin@luxcomply.lu',
    fileUrl: 's3://luxcomply-prod/org-3/ubo_v1.pdf',
    storageRegion: 'eu-central-1',
    encryption: 'SSE-KMS'
  },
  { 
    id: 'DOC-004', 
    clientId: '3',
    name: 'ID Card - John Doe (PEP)', 
    category: DocCategory.INDIVIDUAL_KYC,
    type: 'Passport / ID', 
    status: DocStatus.EXPIRED,
    expiryDate: '2024-01-10',
    uploadDate: '2021-01-10', 
    owner: 'mfo@luxtrust.lu',
    assignedReviewer: 'admin@luxcomply.lu',
    fileUrl: 's3://luxcomply-prod/org-3/id_john.pdf',
    storageRegion: 'eu-central-1',
    encryption: 'SSE-KMS'
  }
];

export const mockTasks: ComplianceTask[] = [
  {
    id: 'T-001',
    title: 'Bi-Annual Risk Review',
    category: 'Risk',
    status: TaskStatus.PENDING,
    riskLevel: RiskLevel.HIGH,
    deadline: '2024-06-30',
    lastUpdated: '2024-03-10',
    clientName: 'LuxTrust Fiduciary & Multi-Family Office',
    isMissingDocs: true
  }
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'LOG-001',
    timestamp: '2024-03-12 10:45:00',
    userEmail: 'admin@luxcomply.lu',
    action: 'REJECT_DOCUMENT',
    objectType: 'Document',
    objectId: 'DOC-003',
    previousValue: 'Status: PROCESSING',
    newValue: 'Status: NEEDS_CORRECTION',
    storageUri: 's3://luxcomply-prod/org-3/ubo_v1.pdf'
  },
  {
    id: 'LOG-002',
    timestamp: '2024-03-01 09:15:22',
    userEmail: 'reviewer@luxcomply.lu',
    action: 'APPROVE_DOCUMENT',
    objectType: 'Document',
    objectId: 'DOC-001',
    previousValue: 'Status: PROCESSING',
    newValue: 'Status: COMPLETE'
  }
];

export const mockUsers: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@luxcomply.lu', role: 'Admin', status: 'Active', lastLogin: '2024-03-12 08:30' },
  { id: '2', name: 'Jane Doe', email: 'jane@luxcomply.lu', role: 'Compliance Officer', status: 'Active', lastLogin: '2024-03-12 09:00' },
  { id: '3', name: 'Regulator One', email: 'inspector@cssf.lu', role: 'Regulator', status: 'Active', lastLogin: '2024-03-10 14:00' },
  { id: '4', name: 'Compliance Reviewer', email: 'reviewer@luxcomply.lu', role: 'Compliance Officer', status: 'Active', lastLogin: '2024-03-11 16:20' }
];