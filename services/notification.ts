import { AuditLog } from '../types';

export const notificationService = {
  sendInvitationEmail: async (clientName: string, email: string): Promise<boolean> => {
    console.log(`[SIMULATION] Sending Email to ${email}...`);
    console.log(`Subject: LuxComply — Compliance Portal Access`);
    console.log(`Body: You’ve been granted access to the LuxComply portal for ${clientName}. Please upload the requested documents.`);
    
    await new Promise(resolve => setTimeout(resolve, 1200));
    return true;
  },

  logOnboardingAction: (clientName: string, userEmail: string): AuditLog => {
    return {
      id: `LOG-ONB-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userEmail: userEmail,
      action: 'CLIENT_ONBOARDING_INITIATED',
      objectType: 'Client',
      objectId: clientName,
      previousValue: 'N/A',
      newValue: 'Provisioned with default regulatory requirements',
      ipAddress: '10.2.14.88'
    };
  }
};