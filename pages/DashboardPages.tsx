import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { DashboardLayout, useDemoMode } from '../components/Layouts';
import { Button, Card, RiskBadge, StatusBadge } from '../components/UI';
import { mockClients, mockDocuments, mockAuditLogs, mockTemplates } from '../services/mockData';
import { DocStatus, Document, RiskLevel, DocCategory, Client, ComplianceTemplate } from '../types';
import { 
  AlertTriangle, 
  Database, 
  ShieldCheck, 
  Clock, 
  Globe,
  ExternalLink,
  History,
  FileText,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  Upload,
  Key,
  Zap,
  Filter,
  UserCheck,
  Calendar,
  ClipboardCheck,
  BookOpen,
  Plus,
  Lock,
  Download,
  Shield
} from 'lucide-react';

// --- Shared KPI Component ---
const KPIStats: React.FC<{ 
  totalEntities: number; 
  unapprovedDocs: number; 
  highRiskJustifications: number; 
}> = ({ totalEntities, unapprovedDocs, highRiskJustifications }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <Card className="p-6 border-l-4 border-l-brand-500 bg-white shadow-sm">
      <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Portfolio Summary</h3>
      <div className="text-3xl font-extrabold text-brand-800 font-heading">{totalEntities} Entities</div>
      <p className="text-[10px] text-slate-400 mt-2 flex items-center">
        <ShieldCheck size={10} className="mr-1" /> Sovereign Cloud (EU)
      </p>
    </Card>
    <Card className="p-6 border-l-4 border-l-status-warning bg-white shadow-sm">
      <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Queue Handover</h3>
      <div className="text-3xl font-extrabold text-brand-800 font-heading">{unapprovedDocs} Pending</div>
      <p className="text-[10px] text-slate-400 mt-2 flex items-center">
        <Clock size={10} className="mr-1" /> Avg Processing: 4.2h
      </p>
    </Card>
    <Card className="p-6 border-l-4 border-l-status-error bg-white shadow-sm">
      <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Risk Governance</h3>
      <div className="text-3xl font-extrabold text-brand-800 font-heading">{highRiskJustifications} High Risk</div>
      <p className="text-[10px] text-slate-400 mt-2 flex items-center">
        <AlertTriangle size={10} className="mr-1" /> Explicit Justifications
      </p>
    </Card>
  </div>
);

/**
 * REGULATORY INSPECTION VIEW (Frozen Snapshot)
 * Follows strict principles: Evidence > Interaction, Deterministic, Hierarchy beats beauty.
 * Accessible via /inspection/entity/:id
 */
export const RegulatoryInspectionView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  // Use client from mock or default to Alpine
  const entity = useMemo(() => {
    return mockClients.find(c => c.id === id) || mockClients[0];
  }, [id]);

  const docs = useMemo(() => {
    return mockDocuments.filter(d => d.clientId === entity.id);
  }, [entity]);

  const stats = useMemo(() => {
    const total = docs.length || 1;
    const valid = docs.filter(d => d.status === DocStatus.COMPLETE).length;
    const expired = docs.filter(d => d.status === DocStatus.EXPIRED).length;
    const missing = docs.filter(d => d.status === DocStatus.MISSING).length;
    const highRisk = docs.filter(d => (d.category === DocCategory.OWNERSHIP || d.category === DocCategory.AML_CFT) && d.status !== DocStatus.COMPLETE).length;
    
    return {
      valid,
      total,
      expired,
      missing,
      highRisk,
      date: '12/03/2025'
    };
  }, [docs]);

  const issues = useMemo(() => {
    const list = [];
    docs.forEach(d => {
      if (d.status === DocStatus.EXPIRED) {
        list.push({ title: `${d.name} expired`, risk: 'High', since: d.expiryDate, owner: d.owner });
      }
      if (d.status === DocStatus.MISSING) {
        list.push({ title: `${d.name} missing`, risk: 'Medium', since: 'Onboarding', owner: 'Client' });
      }
    });
    return list;
  }, [docs]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-brand-100 p-0 m-0 overflow-x-hidden relative">
      {/* Watermark Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 flex flex-wrap gap-20 p-20 opacity-[0.04] overflow-hidden select-none">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="-rotate-12 whitespace-nowrap text-2xl font-black uppercase tracking-widest text-brand-800">
            Inspection Access — Read Only — Expires 26/03/2025
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-300 px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-brand-800" />
            <span className="font-heading font-extrabold text-brand-800 text-lg uppercase tracking-tight">LuxComply</span>
          </div>
          <div className="h-6 w-px bg-slate-200"></div>
          <div className="flex items-center space-x-2 bg-brand-800 text-white px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest">
            <ShieldAlert size={12} className="mr-1.5" /> Inspection Mode
          </div>
        </div>
        <div className="flex items-center space-x-8 text-right">
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Entity</div>
            <div className="text-sm font-bold text-brand-800">{entity.name}</div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Access Expiry</div>
            <div className="text-sm font-bold text-status-error">13d 23h 59m</div>
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Role</div>
            <div className="text-sm font-bold text-slate-600">Regulatory Auditor</div>
          </div>
        </div>
      </header>

      {/* Main Content (One Column, High Density) */}
      <main className="max-w-6xl mx-auto px-8 py-10 space-y-12 pb-32">
        
        {/* SECTION 1: Entity Identification */}
        <section>
          <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 border-b-2 border-brand-800 w-fit pb-1">
            1. Entity Overview
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-6 bg-white border border-slate-200 p-8 rounded shadow-sm">
            {[
              { label: 'Legal name', value: entity.name },
              { label: 'Entity type', value: entity.type },
              { label: 'Country', value: 'Luxembourg' },
              { label: 'CSSF status', value: 'Regulated' },
              { label: 'Risk level', value: entity.riskLevel },
              { label: 'Responsible officer', value: 'John Doe' },
              { label: 'Last full review', value: '12/01/2025' },
              { label: 'Entity ID', value: `LU-${entity.id.padStart(6, '0')}` }
            ].map(item => (
              <div key={item.label}>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</div>
                <div className="text-sm font-bold text-slate-800">{item.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: Compliance Readiness Snapshot */}
        <section>
          <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 border-b-2 border-brand-800 w-fit pb-1">
            2. Compliance Status (as of {stats.date})
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { label: 'Documents valid', value: `${stats.valid} / ${stats.total}`, color: 'text-brand-800' },
              { label: 'Documents expired', value: stats.expired, color: stats.expired > 0 ? 'text-status-error' : 'text-slate-500' },
              { label: 'Documents missing', value: stats.missing, color: stats.missing > 0 ? 'text-status-error' : 'text-slate-500' },
              { label: 'High-risk open items', value: stats.highRisk, color: stats.highRisk > 0 ? 'text-status-error' : 'text-slate-500' },
              { label: 'Last AML report', value: '31/12/2024', color: 'text-brand-800' }
            ].map(stat => (
              <div key={stat.label} className="bg-white border border-slate-200 p-5 rounded shadow-sm">
                <div className="text-2xl font-black mb-1 font-heading tracking-tight" style={{ color: 'inherit' }}>
                  <span className={stat.color}>{stat.value}</span>
                </div>
                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-tight">{stat.label}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[10px] text-slate-500 italic">
            "Status is calculated automatically based on document validity, approvals, and deadlines."
          </p>
        </section>

        {/* SECTION 3: Document Register */}
        <section>
          <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 border-b-2 border-brand-800 w-fit pb-1">
            3. Document Register
          </h2>
          <div className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
            <table className="min-w-full text-left table-fixed">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 w-1/4">Document</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Category</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Expiry</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Last update</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Owner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {docs.map(doc => (
                  <tr key={doc.id} className="text-xs">
                    <td className="px-6 py-4 font-bold text-slate-800 truncate">{doc.name}</td>
                    <td className="px-6 py-4 text-slate-500">{doc.category}</td>
                    <td className="px-6 py-4">
                      <span className={`font-bold uppercase tracking-widest ${
                        doc.status === DocStatus.COMPLETE ? 'text-status-success' : 
                        doc.status === DocStatus.EXPIRED ? 'text-status-error' : 'text-slate-400'
                      }`}>
                        {doc.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{doc.expiryDate || '—'}</td>
                    <td className="px-6 py-4 text-slate-500">{doc.uploadDate}</td>
                    <td className="px-6 py-4 text-right text-slate-800 font-medium">{doc.owner.split('@')[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 4: Open Issues */}
        <section>
          <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 border-b-2 border-brand-800 w-fit pb-1">
            4. Outstanding Compliance Issues
          </h2>
          <div className="space-y-3">
            {issues.length > 0 ? issues.map((issue, idx) => (
              <div key={idx} className="bg-white border-l-4 border-l-status-error border border-slate-200 p-6 rounded shadow-sm flex justify-between items-center">
                <div>
                  <div className="text-sm font-black text-slate-800">{issue.title} ({issue.risk} risk)</div>
                  <div className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest">Detected since: {issue.since}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Responsibility</div>
                  <div className="text-xs font-bold text-brand-800">{issue.owner}</div>
                </div>
              </div>
            )) : (
              <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded text-slate-400 text-xs font-bold uppercase tracking-widest">
                No active compliance breaches detected in the current scope
              </div>
            )}
          </div>
        </section>

        {/* SECTION 5: Audit Log */}
        <section>
          <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 border-b-2 border-brand-800 w-fit pb-1">
            5. Audit Trail
          </h2>
          <div className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
            <table className="min-w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Timestamp</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">User</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Action</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Object</th>
                  <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-[10px]">
                {mockAuditLogs.map(log => (
                  <tr key={log.id} className="text-slate-600">
                    <td className="px-6 py-4 whitespace-nowrap">{log.timestamp}</td>
                    <td className="px-6 py-4 font-bold text-slate-800">{log.userEmail.split('@')[0]}</td>
                    <td className="px-6 py-4 uppercase font-black tracking-tighter text-slate-400">{log.action}</td>
                    <td className="px-6 py-4">{log.objectType}</td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">{log.previousValue} → {log.newValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 6: Export & Evidence Pack */}
        <section className="bg-slate-100 border border-slate-200 p-10 rounded text-center">
          <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4">
            6. Evidence Export
          </h2>
          <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
            <button className="bg-white border border-slate-300 text-slate-800 font-bold px-6 py-3 rounded text-xs uppercase tracking-widest flex items-center shadow-sm cursor-not-allowed">
              <Download size={16} className="mr-2" /> Export Document Register (PDF)
            </button>
            <button className="bg-white border border-slate-300 text-slate-800 font-bold px-6 py-3 rounded text-xs uppercase tracking-widest flex items-center shadow-sm cursor-not-allowed">
              <Download size={16} className="mr-2" /> Export Audit Log (PDF)
            </button>
            <button className="bg-white border border-slate-300 text-slate-800 font-bold px-6 py-3 rounded text-xs uppercase tracking-widest flex items-center shadow-sm cursor-not-allowed">
              <Download size={16} className="mr-2" /> Export Entity Snapshot (PDF)
            </button>
          </div>
          <p className="text-[10px] text-slate-400 italic max-w-lg mx-auto">
            "Exports reflect the state of the system at the time of access. Export functionality is disabled for this demonstration but will generate cryptographically signed documents in production."
          </p>
        </section>

        <div className="flex justify-center pt-10">
           <Link to="/admin" className="text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-brand-800 transition-colors">
              Exit Regulatory Inspection Mode
           </Link>
        </div>
      </main>
    </div>
  );
};

// --- 1. Inspection Mode Dashboard (Separate Page) ---
export const InspectorDashboard: React.FC = () => {
  const [selectedEntity, setSelectedEntity] = useState<Client>(mockClients[2]); // High Risk (Fiduciary) for demonstration
  const [docFilter, setDocFilter] = useState<'All' | 'Expired' | 'High Risk' | 'Missing'>('All');

  // Filtering Logic for Document Register
  const filteredDocs = useMemo(() => {
    let docs = mockDocuments.filter(d => d.clientId === selectedEntity.id);
    if (docFilter === 'Expired') return docs.filter(d => d.status === DocStatus.EXPIRED);
    if (docFilter === 'High Risk') return docs.filter(d => d.category === DocCategory.OWNERSHIP || d.category === DocCategory.AML_CFT);
    if (docFilter === 'Missing') return docs.filter(d => d.status === DocStatus.MISSING);
    return docs;
  }, [selectedEntity, docFilter]);

  // Derived Stats for Snapshot
  const snapshot = useMemo(() => {
    const total = mockDocuments.filter(d => d.clientId === selectedEntity.id).length || 1;
    const validCount = mockDocuments.filter(d => d.clientId === selectedEntity.id && d.status === DocStatus.COMPLETE).length;
    const expiredCount = mockDocuments.filter(d => d.clientId === selectedEntity.id && d.status === DocStatus.EXPIRED).length;
    const highRiskOpen = mockDocuments.filter(d => d.clientId === selectedEntity.id && (d.category === DocCategory.OWNERSHIP || d.category === DocCategory.AML_CFT) && d.status !== DocStatus.COMPLETE).length;

    return {
      validPercent: Math.round((validCount / total) * 100),
      expiredPercent: Math.round((expiredCount / total) * 100),
      highRiskOpen,
      lastAmlReport: '2023-12-15'
    };
  }, [selectedEntity]);

  return (
    <DashboardLayout>
      {/* Access Logic: Watermark & Header */}
      <div className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center overflow-hidden opacity-[0.03]">
        <div className="rotate-[-35deg] whitespace-nowrap text-9xl font-black tracking-tighter text-brand-800 select-none">
          INSPECTION ACCESS — READ ONLY • INSPECTION ACCESS — READ ONLY • INSPECTION ACCESS — READ ONLY
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-6 gap-4">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-800 text-white text-[10px] font-bold uppercase tracking-widest mb-4">
              <ShieldAlert size={12} className="mr-2" /> CSSF Inspection Mode Enabled
            </div>
            <h1 className="text-3xl font-black text-brand-800 font-heading tracking-tight">Regulatory Evidence Vault</h1>
            <p className="text-slate-500 text-sm mt-1">Temporary Read-Only Access • Session Expires: 13d 23h 59m</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Inspection Subject:</span>
            <select 
              className="bg-white border border-slate-300 rounded-lg px-4 py-2 text-sm font-bold text-brand-800 shadow-sm focus:ring-2 focus:ring-brand-500 outline-none transition-all"
              value={selectedEntity.id}
              onChange={(e) => setSelectedEntity(mockClients.find(c => c.id === e.target.value)!)}
            >
              {mockClients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <Link to={`/inspection/entity/${selectedEntity.id}`}>
               <Button size="sm" variant="secondary">Open Formal View</Button>
            </Link>
          </div>
        </header>

        {/* 1. Entity Overview */}
        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
            <div className="w-1.5 h-1.5 bg-brand-500 rounded-full mr-2"></div> 1. Entity Overview
          </h2>
          <Card className="p-8 border-t-4 border-t-brand-800 bg-white">
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-2">
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Entity Name</div>
                <div className="text-xl font-bold text-brand-800">{selectedEntity.name}</div>
                <div className="mt-2 flex items-center text-xs font-medium text-brand-600 bg-brand-50 w-fit px-2 py-0.5 rounded">
                  {selectedEntity.type}
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Regulatory Status</div>
                <div className="text-sm font-bold text-status-success flex items-center">
                  <CheckCircle2 size={16} className="mr-2" /> Compliant (Art. 544)
                </div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Risk Level</div>
                <div className="mt-1"><RiskBadge level={selectedEntity.riskLevel} /></div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Last Full Review</div>
                <div className="text-sm font-bold text-brand-800 flex items-center">
                  <Calendar size={14} className="mr-2 text-slate-400" /> 2024-03-01
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="flex items-center">
                <UserCheck size={16} className="mr-2 text-brand-500" />
                <span className="text-xs font-bold text-slate-500 uppercase tracking-tight mr-2">Responsible Officer:</span>
                <span className="text-sm font-bold text-brand-800">{selectedEntity.responsibleEmail}</span>
              </div>
              <div className="text-[10px] font-mono text-slate-400">UUID: {selectedEntity.id.padStart(8, '0')}</div>
            </div>
          </Card>
        </section>

        {/* 2. Compliance Status Snapshot */}
        <section>
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
            <div className="w-1.5 h-1.5 bg-brand-500 rounded-full mr-2"></div> 2. Compliance Status Snapshot
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 bg-white border-l-4 border-l-status-success">
              <div className="text-3xl font-black text-brand-800">{snapshot.validPercent}%</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase mt-1">Documents Valid</div>
            </Card>
            <Card className="p-6 bg-white border-l-4 border-l-status-error">
              <div className="text-3xl font-black text-brand-800">{snapshot.expiredPercent}%</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase mt-1">Expired Documents</div>
            </Card>
            <Card className="p-6 bg-white border-l-4 border-l-brand-800">
              <div className="text-3xl font-black text-brand-800">{snapshot.highRiskOpen}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase mt-1">High-Risk Items Open</div>
            </Card>
            <Card className="p-6 bg-brand-900 text-white shadow-xl">
              <div className="text-xl font-bold text-brand-300">{snapshot.lastAmlReport}</div>
              <div className="text-[10px] font-bold text-brand-500 uppercase mt-1">Last AML Report Date</div>
              <div className="mt-2 text-[9px] text-brand-400 italic font-medium">Automatic RC Filing Triggered</div>
            </Card>
          </div>
        </section>

        {/* 3. Document Register */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
              <div className="w-1.5 h-1.5 bg-brand-500 rounded-full mr-2"></div> 3. Document Register
            </h2>
            <div className="flex items-center gap-2">
              <Filter size={14} className="text-slate-400 mr-2" />
              {(['All', 'Expired', 'High Risk', 'Missing'] as const).map(tag => (
                <button 
                  key={tag}
                  onClick={() => setDocFilter(tag)}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${docFilter === tag ? 'bg-brand-800 border-brand-800 text-white shadow-md' : 'bg-white border-slate-200 text-slate-500 hover:border-brand-500'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
          <Card className="overflow-hidden bg-white shadow-sm border-slate-200">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Document Type</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expiry Date</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Updated</th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold text-slate-400 uppercase tracking-widest">Uploaded By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDocs.map(doc => (
                  <tr key={doc.id} className="hover:bg-brand-50/20 group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-brand-800">{doc.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{doc.category}</div>
                    </td>
                    <td className="px-6 py-4"><StatusBadge status={doc.status} /></td>
                    <td className="px-6 py-4 text-xs font-medium text-slate-600">{doc.expiryDate || '—'}</td>
                    <td className="px-6 py-4 text-xs text-slate-500">{doc.uploadDate}</td>
                    <td className="px-6 py-4 text-right font-medium text-brand-700">{doc.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>

        {/* 4. Audit Log */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center">
              <div className="w-1.5 h-1.5 bg-brand-500 rounded-full mr-2"></div> 4. System Audit Log (Immutable)
            </h2>
            <div className="text-[10px] font-mono text-status-success font-bold flex items-center">
              <Globe size={12} className="mr-1.5" /> HSM SIGNATURE VERIFIED
            </div>
          </div>
          <Card className="overflow-hidden bg-white border-slate-200 shadow-sm">
            <table className="min-w-full text-sm">
              <thead className="bg-brand-900 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest opacity-70">Timestamp</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest opacity-70">User</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest opacity-70">Action</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold uppercase tracking-widest opacity-70">Object</th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold uppercase tracking-widest opacity-70">Before → After</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {/* Mock session start log */}
                <tr className="bg-brand-50/30 text-[11px]">
                  <td className="px-6 py-4 font-mono text-slate-400 italic">2024-03-12 11:30:00</td>
                  <td className="px-6 py-4 font-bold text-brand-800">SYSTEM_AGENT</td>
                  <td className="px-6 py-4"><span className="bg-slate-200 px-2 py-0.5 rounded font-bold uppercase">INSPECTION_SESSION_STARTED</span></td>
                  <td className="px-6 py-4 text-slate-500">Subject: {selectedEntity.name}</td>
                  <td className="px-6 py-4 text-right text-status-success font-bold">N/A → ACTIVE</td>
                </tr>
                {mockAuditLogs.map(log => (
                  <tr key={log.id} className="text-[11px]">
                    <td className="px-6 py-4 font-mono text-slate-500 whitespace-nowrap">{log.timestamp}</td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-brand-800">{log.userEmail}</div>
                      <div className="text-[9px] text-slate-400 uppercase">IP: {log.ipAddress || '10.2.14.22'}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold uppercase">{log.action}</span>
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-600">{log.objectType} #{log.objectId}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] text-status-error line-through">{log.previousValue}</span>
                        <span className="text-[10px] text-status-success font-bold flex items-center">
                          <ArrowRight size={10} className="mx-1" /> {log.newValue}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
};

// --- Compliance Standards Page (New) ---
export const ComplianceStandardsPage: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('All');

  const filteredTemplates = useMemo(() => {
    if (filterType === 'All') return mockTemplates;
    return mockTemplates.filter(t => t.entityType === filterType);
  }, [filterType]);

  const entityTypes = useMemo(() => ['All', ...Array.from(new Set(mockTemplates.map(t => t.entityType)))], []);

  return (
    <DashboardLayout isAdmin={true}>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-brand-800 font-heading">Regulatory Standards & Templates</h2>
            <p className="text-sm text-slate-500">Defined requirements driving automated evidence collection.</p>
          </div>
          <Button size="sm">
            <Plus size={16} className="mr-2" /> New Requirement
          </Button>
        </div>

        <div className="flex items-center gap-2 mb-6">
          <Filter size={16} className="text-slate-400 mr-2" />
          {entityTypes.map(type => (
            <button 
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all ${filterType === type ? 'bg-brand-800 border-brand-800 text-white shadow-md' : 'bg-white border-slate-200 text-slate-500 hover:border-brand-500'}`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map(template => (
            <Card key={template.id} className="p-0 overflow-hidden border-t-4 border-t-brand-500 group hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-brand-50 text-brand-800 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest border border-brand-100">
                    {template.entityType}
                  </div>
                  <RiskBadge level={template.riskLevel} />
                </div>
                <h3 className="text-lg font-bold text-brand-800 font-heading group-hover:text-brand-600 transition-colors">
                  {template.taskName}
                </h3>
                <div className="flex items-center text-xs text-slate-500 mt-1 mb-6">
                  <ClipboardCheck size={14} className="mr-1.5 text-brand-500" />
                  Standard Frequency: <span className="font-bold ml-1 text-brand-800">{template.frequency}</span>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                    <div className="text-[10px] font-bold text-slate-400 uppercase mb-2">Primary Evidence Required</div>
                    <div className="flex items-center text-sm font-bold text-brand-800">
                      <BookOpen size={16} className="mr-3 text-brand-500" />
                      {template.requiredDocument}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                    <span>Category: {template.category}</span>
                    <button className="text-brand-600 hover:underline">View LBR Ref</button>
                  </div>
                </div>
              </div>
              <div className="bg-brand-800 p-3 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-white text-xs font-bold flex items-center">
                  Edit Template Logic <ArrowRight size={14} className="ml-2" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

// --- Standard User Dashboard (Managed View) ---
export const UserDashboard: React.FC = () => {
  const { isInspectionMode } = useDemoMode();
  const [selectedEntity, setSelectedEntity] = useState(mockClients[2]); 
  const [docs] = useState<Document[]>(mockDocuments);

  // If globally in inspection mode, default to the Inspector Dashboard logic
  if (isInspectionMode) return <InspectorDashboard />;

  const entityDocs = docs.filter(d => d.clientId === selectedEntity.id);

  return (
    <DashboardLayout>
      <div className="mb-10">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-brand-800 font-heading">Entity Portfolio Review</h2>
            <p className="text-sm text-slate-500">Comprehensive evidence-based compliance monitoring.</p>
          </div>
          <Button size="sm">
            <Upload size={14} className="mr-2" /> Upload New Evidence
          </Button>
        </div>
        
        <KPIStats 
          totalEntities={mockClients.length} 
          unapprovedDocs={docs.filter(d => d.status === DocStatus.PROCESSING).length} 
          highRiskJustifications={mockClients.filter(c => c.riskLevel === RiskLevel.HIGH).length} 
        />
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-4">
            <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">Select Active Entity</h3>
            {mockClients.map(client => (
              <button 
                key={client.id}
                onClick={() => setSelectedEntity(client)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${selectedEntity.id === client.id ? 'bg-brand-800 border-brand-800 text-white shadow-lg' : 'bg-white border-slate-100 hover:border-brand-500'}`}
              >
                <div className="font-bold text-sm truncate">{client.name}</div>
                <div className="flex items-center justify-between mt-2">
                   <span className={`text-[10px] font-bold uppercase tracking-wider ${selectedEntity.id === client.id ? 'text-brand-300' : 'text-slate-400'}`}>{client.type}</span>
                   <RiskBadge level={client.riskLevel} />
                </div>
              </button>
            ))}
        </div>

        <div className="lg:col-span-3 space-y-8">
            <Card className="p-8 border-t-4 border-t-brand-800">
               <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-brand-800 font-heading">{selectedEntity.name}</h3>
                    <p className="text-sm text-slate-500 mt-1">Managed By: {selectedEntity.responsibleEmail}</p>
                  </div>
                  <div className="text-right">
                    <RiskBadge level={selectedEntity.riskLevel} />
                    <div className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-tighter">Residency: eu-central-1</div>
                  </div>
               </div>

               <div className="bg-brand-50 rounded-xl p-6 border border-brand-100 mb-8">
                  <h4 className="text-[10px] font-bold text-brand-700 uppercase tracking-widest mb-3 flex items-center">
                    <ShieldCheck size={14} className="mr-2" /> Regulatory Risk Justification (L. 544-1)
                  </h4>
                  <p className="text-sm text-brand-900 leading-relaxed font-medium italic">"{selectedEntity.riskJustification}"</p>
               </div>

               <h4 className="text-xs font-bold text-brand-800 uppercase tracking-widest mb-4 flex items-center">
                 <Database size={16} className="mr-2" /> Evidence Vault
               </h4>
               <div className="overflow-x-auto">
                 <table className="min-w-full text-sm">
                    <thead>
                        <tr className="border-b border-slate-100">
                            <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Document & Trace</th>
                            <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Category</th>
                            <th className="px-4 py-3 text-left text-[10px] font-bold text-slate-400 uppercase">Status</th>
                            <th className="px-4 py-3 text-right text-[10px] font-bold text-slate-400 uppercase">Evidence</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {entityDocs.map(doc => (
                            <tr key={doc.id} className="group">
                                <td className="px-4 py-4">
                                    <div className="font-bold text-brand-800">{doc.name}</div>
                                    <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate max-w-[200px]">{doc.checksum || 'Pending HSM Hash...'}</div>
                                </td>
                                <td className="px-4 py-4">
                                    <span className="text-[9px] bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded font-bold uppercase tracking-widest">{doc.category}</span>
                                </td>
                                <td className="px-4 py-4"><StatusBadge status={doc.status} /></td>
                                <td className="px-4 py-4 text-right">
                                    <button className="text-brand-500 hover:text-brand-800 p-2"><ExternalLink size={16} /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
               </div>
            </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

// --- Admin Dashboard (Audit Hub) ---
export const AdminDashboard: React.FC = () => {
  const { isInspectionMode } = useDemoMode();
  if (isInspectionMode) return <InspectorDashboard />;

  return (
    <DashboardLayout isAdmin={true}>
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-brand-800 font-heading mb-4 tracking-tight">Governance & Traceability</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
            <Card className="p-6 bg-brand-900 text-white shadow-xl">
               <h4 className="text-[10px] font-bold text-brand-500 uppercase tracking-widest mb-4 flex items-center">
                  <Key size={14} className="mr-2" /> HSM Key Residency
               </h4>
               <div className="flex justify-between items-end">
                  <div>
                    <div className="text-2xl font-bold">Frankfurt (EU)</div>
                    <div className="text-[10px] text-brand-400 mt-1 uppercase">Hardware Module Verified</div>
                  </div>
                  <Globe className="text-brand-700" size={32} />
               </div>
            </Card>
            <Card className="p-6 border-l-4 border-l-status-success">
               <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Retention Integrity</h4>
               <div className="text-2xl font-bold text-brand-800">10 Years Enforced</div>
               <p className="text-[10px] text-slate-500 mt-2">Compliance with Art. 544 LBR</p>
            </Card>
            <Card className="p-6 border-l-4 border-l-brand-800">
               <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Maker-Checker System</h4>
               <div className="text-2xl font-bold text-brand-800">SoD Active</div>
               <p className="text-[10px] text-slate-500 mt-2">Verification Loop: 100% Audit Coverage</p>
            </Card>
        </div>

        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-brand-800 font-heading flex items-center">
                    <History size={20} className="mr-2 text-brand-500" /> System Audit Trail (Immutable)
                </h3>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline">Export Evidence Bundle (PDF)</Button>
                </div>
            </div>

            <Card className="overflow-hidden">
                <table className="min-w-full text-sm">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase">Timestamp (UTC)</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase">Actor</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase">Operation</th>
                            <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase">Delta</th>
                            <th className="px-6 py-4 text-right text-[10px] font-bold text-slate-500 uppercase">Traceability</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                        {mockAuditLogs.map(log => (
                            <tr key={log.id} className="hover:bg-brand-50/20 text-[11px]">
                                <td className="px-6 py-4 font-mono text-slate-500">{log.timestamp}</td>
                                <td className="px-6 py-4">
                                    <div className="font-bold text-brand-800">{log.userEmail}</div>
                                    <div className="text-[9px] text-slate-400">IP: {log.ipAddress || '127.0.0.1'}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="bg-slate-900 text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-tighter">{log.action}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-[10px] text-status-error line-through">{log.previousValue}</div>
                                    <div className="text-[10px] text-status-success font-bold">{log.newValue}</div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <span className="text-[10px] font-mono text-brand-400">{log.id}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

// --- Admin Automations (Governance Rules) ---
export const AdminAutomations: React.FC = () => {
  const { isInspectionMode } = useDemoMode();
  if (isInspectionMode) return <InspectorDashboard />;

  const rules = [
    { id: '1', name: 'AML Report Recurrence', trigger: 'Annually (Dec 31)', action: 'Generate RC Report Template', active: true },
    { id: '2', name: 'Sanction List Sync', trigger: 'Daily @ 04:00', action: 'Update Screening Engine (Refinitiv)', active: true },
    { id: '3', name: 'KMS Key Rotation', trigger: '90 Days', action: 'Regenerate Master Key Encryptor', active: true }
  ];

  return (
    <DashboardLayout isAdmin={true}>
      <h2 className="text-2xl font-bold text-brand-800 font-heading mb-8">Governance Automation Logic</h2>
      <div className="grid gap-6">
        {rules.map(rule => (
          <Card key={rule.id} className="p-8 border-l-4 border-l-brand-800">
             <div className="flex justify-between items-center">
                <div>
                   <h4 className="text-lg font-bold text-brand-800 font-heading flex items-center">
                     <Zap size={20} className="mr-2 text-brand-500" /> {rule.name}
                   </h4>
                   <div className="grid grid-cols-2 gap-8 mt-4">
                      <div className="bg-slate-50 p-4 rounded border border-slate-100">
                         <div className="text-[9px] font-bold text-slate-400 uppercase mb-1">Triggering Event</div>
                         <code className="text-xs font-bold text-brand-800">{rule.trigger}</code>
                      </div>
                      <div className="bg-brand-900 p-4 rounded border border-brand-800 shadow-inner">
                         <div className="text-[9px] font-bold text-brand-400 uppercase mb-1">System Operation</div>
                         <code className="text-xs font-bold text-white">{rule.action}</code>
                      </div>
                   </div>
                </div>
                <div className="text-right pl-10 border-l border-slate-100">
                   <div className="text-[10px] font-bold text-status-success uppercase mb-2 flex items-center justify-end"><CheckCircle2 size={12} className="mr-1.5" /> Deterministic</div>
                   <div className="text-[10px] font-bold text-slate-400 uppercase">Status: ACTIVE</div>
                </div>
             </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};