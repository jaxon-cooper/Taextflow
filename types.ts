export enum Role {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  organizationId: string; // All users linked to an organization
  adminId?: string; // If member, who is the admin of their organization
  avatar?: string;
  walletBalance?: number; // Only for admin
  password?: string; // For mock auth
}

export interface Organization {
  id: string;
  adminId: string;
  name: string;
  twilioAccountSid?: string;
  twilioAuthToken?: string;
  twilioConnectedAt?: string;
  createdAt: string;
}

export interface TwilioCredential {
  sid: string;
  authToken: string;
}

export interface TwilioNumber {
  id: string;
  phoneNumber: string;
  friendlyName: string;
  cost: number;
  purchasedAt?: string;
  assignedToMemberId?: string | null; // null means unassigned (or assigned to admin by default)
  region: string;
  state?: string | null; // State/Province for numbers in US/CA/AU
}

export interface Contact {
  id: string;
  phoneNumber: string;
  name?: string;
  adminId: string; // Belongs to this admin's organization
  isPinned: boolean;
  folder: 'general' | 'sales';
  lastMessageTime: number;
  lastMessagePreview: string;
  unreadCount: number;
}

export interface Message {
  id: string;
  contactId: string;
  direction: 'inbound' | 'outbound';
  body: string;
  timestamp: number;
  status: 'sent' | 'delivered' | 'read' | 'failed';
  senderMemberId?: string; // Which team member sent it
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'purchase' | 'expense';
  amount: number;
  date: string;
  description: string;
  status: 'completed' | 'pending';
}
