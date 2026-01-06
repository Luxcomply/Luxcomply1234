import { Client, Document, DocStatus, DocCategory, RiskLevel, ComplianceTask, TaskStatus } from '../types';

export const clientService = {
  generateRequiredDocs: (clientId: string, clientName: string): Document[] => {
    const requirements = [
      { name: 'RCS extract (≤ 3 months)', cat: DocCategory.IDENTIFICATION },
      { name: 'Articles of Association', cat: DocCategory.IDENTIFICATION },
      { name: 'UBO declaration', cat: DocCategory.OWNERSHIP },
      { name: 'AML / CFT Policy', cat: DocCategory.AML_CFT }
    ];

    return requirements.map((req, idx) => ({
      id: `REQ-${clientId}-${idx}`,
      clientId,
      name: `${req.name} - ${clientName}`,
      category: req.cat,
      type: req.name,
      status: DocStatus.MISSING,
      uploadDate: '-',
      owner: 'pending@client.lu',
      fileUrl: '',
      storageRegion: 'eu-central-1',
      encryption: 'SSE-KMS'
    }));
  },

  generateDefaultTasks: (clientId: string, clientName: string): ComplianceTask[] => {
    return [{
      id: `TASK-INIT-${clientId}`,
      title: 'Initial KYC Review',
      category: 'KYC',
      status: TaskStatus.PENDING,
      riskLevel: RiskLevel.MEDIUM,
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      clientName: clientName,
      isMissingDocs: true
    }];
  }
};