import { User, Role, TwilioNumber, Contact, Message, Transaction } from './types';

// Initial Mock Data
const MOCK_ADMIN_ID = 'admin_1';
const AVAILABLE_NUMBERS: TwilioNumber[] = [
  { id: 'n1', phoneNumber: '+12025550101', friendlyName: '(202) 555-0101', cost: 1.00, region: 'US' },
  { id: 'n2', phoneNumber: '+12025550102', friendlyName: '(202) 555-0102', cost: 1.00, region: 'US' },
  { id: 'n3', phoneNumber: '+447700900077', friendlyName: '+44 7700 900077', cost: 2.50, region: 'UK' },
  { id: 'n4', phoneNumber: '+61491570006', friendlyName: '+61 491 570 006', cost: 4.00, region: 'AU' },
  { id: 'n5', phoneNumber: '+15550199888', friendlyName: '(555) 019-9888', cost: 1.00, region: 'US' },
  { id: 'n6', phoneNumber: '+15550199999', friendlyName: '(555) 019-9999', cost: 5.00, region: 'US' },
];

export class MockStore {
  users: User[] = [];
  numbers: TwilioNumber[] = [];
  contacts: Contact[] = [];
  messages: Message[] = [];
  transactions: Transaction[] = [];
  currentUser: User | null = null;
  twilioCredentials: any = null;
  private listeners: (() => void)[] = [];

  constructor() {
    this.load();
    if (this.users.length === 0) {
      // Seed default admin
      this.users.push({
        id: MOCK_ADMIN_ID,
        name: 'Demo Admin',
        email: 'admin@textflow.com',
        role: Role.ADMIN,
        organizationId: `org_${MOCK_ADMIN_ID}`,
        walletBalance: 50.00,
        password: 'password',
        avatar: 'https://ui-avatars.com/api/?name=Demo+Admin&background=14b8a6&color=fff'
      });
      // Seed some contacts
      this.createContact(MOCK_ADMIN_ID, '+15550001111', 'Alice Client');
      this.createContact(MOCK_ADMIN_ID, '+15550002222', 'Bob Lead');
    }
  }

  private load() {
    try {
      const data = localStorage.getItem('textflow_db');
      if (data) {
        const parsed = JSON.parse(data);
        this.users = parsed.users || [];
        this.numbers = parsed.numbers || [];
        this.contacts = parsed.contacts || [];
        this.messages = parsed.messages || [];
        this.transactions = parsed.transactions || [];
      }
    } catch (e) {
      console.error("Failed to load store", e);
    }
  }

  private save() {
    localStorage.setItem('textflow_db', JSON.stringify({
      users: this.users,
      numbers: this.numbers,
      contacts: this.contacts,
      messages: this.messages,
      transactions: this.transactions
    }));
    this.notify();
  }

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  // --- Auth ---
  login(email: string): User | null {
    const user = this.users.find(u => u.email === email);
    if (user) {
      this.currentUser = user;
      return user;
    }
    return null;
  }

  signup(name: string, email: string): User {
    const orgId = `org_${Date.now()}`;
    const newUser: User = {
      id: `u_${Date.now()}`,
      name,
      email,
      role: Role.ADMIN,
      organizationId: orgId,
      walletBalance: 15.00, // Sign up bonus
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=14b8a6&color=fff`
    };
    this.users.push(newUser);
    this.currentUser = newUser;
    this.save();
    return newUser;
  }

  logout() {
    this.currentUser = null;
    this.notify();
  }

  // --- Team ---
  createTeamMember(adminId: string, name: string, email: string) {
    const admin = this.users.find(u => u.id === adminId);
    const newMember: User = {
      id: `m_${Date.now()}`,
      name,
      email,
      role: Role.MEMBER,
      organizationId: admin?.organizationId || `org_${Date.now()}`,
      adminId,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`
    };
    this.users.push(newMember);
    this.save();
    return newMember;
  }

  getTeamMembers(adminId: string) {
    return this.users.filter(u => u.adminId === adminId);
  }

  deleteTeamMember(memberId: string) {
    this.users = this.users.filter(u => u.id !== memberId);
    // Unassign numbers
    this.numbers.forEach(n => {
      if (n.assignedToMemberId === memberId) {
        n.assignedToMemberId = null;
      }
    });
    this.save();
  }

  // --- Numbers ---
  getAvailableNumbers() {
    const boughtIds = this.numbers.map(n => n.id);
    return AVAILABLE_NUMBERS.filter(n => !boughtIds.includes(n.id));
  }

  getMyNumbers(adminId: string) {
    // In a real app, numbers would be linked to the organization/adminId.
    // Here we return all purchased numbers for simplicity, assuming single tenant mock.
    return this.numbers; 
  }

  buyNumber(numberId: string, adminId: string) {
    const numToBuy = AVAILABLE_NUMBERS.find(n => n.id === numberId);
    const admin = this.users.find(u => u.id === adminId);
    
    if (numToBuy && admin && (admin.walletBalance || 0) >= numToBuy.cost) {
      admin.walletBalance = (admin.walletBalance || 0) - numToBuy.cost;
      const boughtNumber: TwilioNumber = { 
        ...numToBuy, 
        purchasedAt: new Date().toISOString(),
        assignedToMemberId: null
      };
      this.numbers.push(boughtNumber);
      
      this.transactions.push({
        id: `tx_${Date.now()}`,
        type: 'purchase',
        amount: numToBuy.cost,
        date: new Date().toISOString(),
        description: `Purchased Number ${numToBuy.friendlyName}`,
        status: 'completed'
      });

      this.save();
      return true;
    }
    return false;
  }

  assignNumber(numberId: string, memberId: string | null) {
    const num = this.numbers.find(n => n.id === numberId);
    if (num) {
      num.assignedToMemberId = memberId;
      this.save();
    }
  }

  // --- Conversation ---
  getContacts(adminId: string) {
    return this.contacts.filter(c => c.adminId === adminId).sort((a, b) => b.lastMessageTime - a.lastMessageTime);
  }

  createContact(adminId: string, phoneNumber: string, name?: string) {
    const newContact: Contact = {
      id: `c_${Date.now()}`,
      phoneNumber,
      name: name || phoneNumber,
      adminId,
      isPinned: false,
      folder: 'general',
      lastMessageTime: Date.now(),
      lastMessagePreview: 'New contact created',
      unreadCount: 0
    };
    this.contacts.push(newContact);
    this.save();
    return newContact;
  }

  updateContact(contactId: string, updates: Partial<Contact>) {
    const contactIndex = this.contacts.findIndex(c => c.id === contactId);
    if (contactIndex > -1) {
      this.contacts[contactIndex] = { ...this.contacts[contactIndex], ...updates };
      this.save();
    }
  }

  deleteContact(contactId: string) {
    this.contacts = this.contacts.filter(c => c.id !== contactId);
    this.messages = this.messages.filter(m => m.contactId !== contactId);
    this.save();
  }

  getMessages(contactId: string) {
    return this.messages.filter(m => m.contactId === contactId).sort((a, b) => a.timestamp - b.timestamp);
  }

  sendMessage(contactId: string, body: string, senderMemberId?: string) {
    const contact = this.contacts.find(c => c.id === contactId);
    if (contact) {
      const msg: Message = {
        id: `msg_${Date.now()}`,
        contactId,
        direction: 'outbound',
        body,
        timestamp: Date.now(),
        status: 'sent',
        senderMemberId
      };
      this.messages.push(msg);
      
      // Update contact preview
      contact.lastMessageTime = msg.timestamp;
      contact.lastMessagePreview = body;
      
      this.save();
      
      // Simulate reply after 3 seconds
      setTimeout(() => {
        this.simulateIncomingMessage(contactId);
      }, 3000);
    }
  }

  simulateIncomingMessage(contactId: string) {
    const contact = this.contacts.find(c => c.id === contactId);
    if (contact) {
      const responses = ["Thanks for the update!", "Can we schedule a call?", "Received.", "Not interested right now.", "How much does it cost?", "Okay, talk soon."];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const msg: Message = {
        id: `msg_in_${Date.now()}`,
        contactId,
        direction: 'inbound',
        body: randomResponse,
        timestamp: Date.now(),
        status: 'delivered'
      };
      
      this.messages.push(msg);
      
      contact.lastMessageTime = msg.timestamp;
      contact.lastMessagePreview = randomResponse;
      contact.unreadCount = (contact.unreadCount || 0) + 1;
      
      // Play simulated notification sound if in browser
      if (typeof Audio !== 'undefined') {
        // Just a console log in mock, real app would play audio
        console.log("DING! New SMS");
      }
      
      this.save();
    }
  }

  markRead(contactId: string) {
    const contact = this.contacts.find(c => c.id === contactId);
    if (contact) {
      contact.unreadCount = 0;
      this.save();
    }
  }

  // --- Wallet ---
  deposit(adminId: string, amount: number) {
    const admin = this.users.find(u => u.id === adminId);
    if (admin) {
      admin.walletBalance = (admin.walletBalance || 0) + amount;
      this.transactions.push({
        id: `tx_dep_${Date.now()}`,
        type: 'deposit',
        amount: amount,
        date: new Date().toISOString(),
        description: 'Wallet Deposit',
        status: 'completed'
      });
      this.save();
    }
  }

  getTransactions() {
    return this.transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  // --- Twilio ---
  saveTwilioCredentials(sid: string, token: string) {
    this.twilioCredentials = { sid, token };
    this.save();
  }

  getTwilioStatus() {
    return {
      connected: !!this.twilioCredentials,
      accountSid: this.twilioCredentials?.sid || null
    };
  }

  getTwilioAccount() {
    if (!this.twilioCredentials) {
      return {
        accountSid: null,
        accountName: null,
        balance: 0,
        currency: 'USD',
        connected: false,
        status: 'unconnected'
      };
    }
    return {
      accountSid: this.twilioCredentials.sid,
      accountName: 'Mock Twilio Account',
      balance: 100.00,
      currency: 'USD',
      connected: true,
      status: 'active'
    };
  }
}

export const store = new MockStore();
