
export enum Role {
  ADMIN = 'ADMIN',
  MEMBER = 'MEMBER'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  adminId?: string; // If member, who created them
  avatar?: string;
  walletBalance?: number; // Only for admin
  password?: string; // For mock auth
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
