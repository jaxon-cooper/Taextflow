import { User, Role, Contact, TwilioNumber, Message, Transaction } from './types';
import { store } from './store';

const API_BASE = '/.netlify/functions';
let authToken = localStorage.getItem('authToken') || '';
let API_AVAILABLE: boolean | null = null;
let CHECKED_API_AVAILABILITY = false;

// Get whether to use mock API - check env first, then try to detect API availability
function shouldUseMockApi(): boolean {
  // If explicitly set in environment, use that
  const envVal = import.meta.env.VITE_USE_MOCK_API;
  if (envVal === 'true') return true;
  if (envVal === 'false') return false;

  // Otherwise, if API is confirmed unavailable, use mock
  if (API_AVAILABLE === false) return true;

  // Default: try real API
  return false;
}

// Auto-detect if API is available
async function checkApiAvailable(): Promise<boolean> {
  if (CHECKED_API_AVAILABILITY) return API_AVAILABLE !== false;

  CHECKED_API_AVAILABILITY = true;
  try {
    const response = await fetch(`${API_BASE}/auth`, {
      method: 'HEAD',
      headers: { 'Content-Type': 'application/json' },
    });
    API_AVAILABLE = response.ok || response.status !== 404;
  } catch (e) {
    API_AVAILABLE = false;
  }

  return API_AVAILABLE;
}

export const api = {
  setAuthToken(token: string) {
    authToken = token;
    localStorage.setItem('authToken', token);
  },

  getAuthToken() {
    return authToken;
  },

  clearAuth() {
    authToken = '';
    localStorage.removeItem('authToken');
  },

  async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    // Check if API is available on first request
    if (API_AVAILABLE === null && !shouldUseMockApi()) {
      await checkApiAvailable();
    }

    // If mock API is enabled, this shouldn't be called - it means a method didn't check shouldUseMockApi()
    if (shouldUseMockApi()) {
      throw new Error('Method should check shouldUseMockApi() before calling makeRequest');
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (authToken) {
      headers['Authorization'] = `Bearer ${authToken}`;
      headers['x-user-id'] = this.getUserId();
    }

    try {
      const response = await fetch(`${API_BASE}${endpoint}`, {
        ...options,
        headers,
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.clearAuth();
          window.location.href = '/';
        }
        throw new Error(`API Error: ${response.status}`);
      }

      // Get response text first to handle non-JSON responses
      const text = await response.text();
      if (!text) {
        throw new Error('Empty response from API');
      }

      const data = JSON.parse(text);
      if (!data.success) {
        throw new Error(data.error || 'API Error');
      }

      return data.data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  },

  getUserId(): string {
    if (!authToken) return '';
    try {
      const decoded = atob(authToken.split(':')[0] || '');
      return decoded;
    } catch {
      return '';
    }
  },

  // Auth endpoints
  async login(email: string): Promise<User & { token: string }> {
    if (shouldUseMockApi()) {
      const user = store.login(email);
      if (!user) throw new Error('User not found');
      const token = 'mock_' + user.id;
      this.setAuthToken(token);
      return { ...user, token } as any;
    }

    const user = await this.makeRequest<User & { token: string }>('/auth', {
      method: 'POST',
      body: JSON.stringify({ action: 'login', email }),
    });

    if (user.token) {
      this.setAuthToken(user.token);
    }

    return user;
  },

  async signup(
    name: string,
    email: string,
    password: string = 'Member123!'
  ): Promise<User & { token: string }> {
    if (shouldUseMockApi()) {
      const user = store.signup(name, email);
      const token = 'mock_' + user.id;
      this.setAuthToken(token);
      return { ...user, token } as any;
    }

    const user = await this.makeRequest<User & { token: string }>('/auth', {
      method: 'POST',
      body: JSON.stringify({ action: 'signup', name, email, password }),
    });

    if (user.token) {
      this.setAuthToken(user.token);
    }

    return user;
  },

  async verifyToken(): Promise<User> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      return user;
    }
    return this.makeRequest('/auth?verify=true');
  },

  // Contacts endpoints
  async getContacts(): Promise<Contact[]> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      return store.getContacts(user.role === Role.ADMIN ? user.id : user.adminId!);
    }
    return this.makeRequest('/contacts');
  },

  async createContact(phoneNumber: string, name?: string): Promise<Contact> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      return store.createContact(user.role === Role.ADMIN ? user.id : user.adminId!, phoneNumber, name);
    }
    return this.makeRequest('/contacts', {
      method: 'POST',
      body: JSON.stringify({ phoneNumber, name }),
    });
  },

  async updateContact(
    contactId: string,
    updates: Partial<Contact>
  ): Promise<Contact> {
    if (shouldUseMockApi()) {
      store.updateContact(contactId, updates);
      const contacts = store.contacts;
      return contacts.find(c => c.id === contactId) as Contact;
    }
    return this.makeRequest(`/contacts/${contactId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  async deleteContact(contactId: string): Promise<{ id: string }> {
    if (shouldUseMockApi()) {
      store.deleteContact(contactId);
      return { id: contactId };
    }
    return this.makeRequest(`/contacts/${contactId}`, {
      method: 'DELETE',
    });
  },

  // Messages endpoints
  async getMessages(contactId: string): Promise<Message[]> {
    if (shouldUseMockApi()) {
      return store.getMessages(contactId);
    }
    return this.makeRequest(`/messages?contactId=${contactId}`);
  },

  async sendMessage(contactId: string, body: string): Promise<Message> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      store.sendMessage(contactId, body, user.id);
      const messages = store.getMessages(contactId);
      return messages[messages.length - 1];
    }
    return this.makeRequest('/messages', {
      method: 'POST',
      body: JSON.stringify({ contactId, body }),
    });
  },

  // Numbers endpoints
  async getNumbers(): Promise<TwilioNumber[]> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      return store.getMyNumbers(user.id);
    }
    return this.makeRequest('/numbers');
  },

  async getAvailableNumbers(): Promise<TwilioNumber[]> {
    if (shouldUseMockApi()) {
      return store.getAvailableNumbers();
    }
    return this.makeRequest('/numbers?available=true');
  },

  async buyNumber(numberId: string): Promise<TwilioNumber> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      if (!store.buyNumber(numberId, user.id)) {
        throw new Error('Insufficient funds');
      }
      return store.numbers.find(n => n.id === numberId) as TwilioNumber;
    }
    return this.makeRequest('/numbers', {
      method: 'POST',
      body: JSON.stringify({ action: 'buy', numberId }),
    });
  },

  async assignNumber(
    numberId: string,
    memberId: string | null
  ): Promise<{ id: string }> {
    if (shouldUseMockApi()) {
      store.assignNumber(numberId, memberId);
      return { id: numberId };
    }
    return this.makeRequest(`/numbers/${numberId}`, {
      method: 'PUT',
      body: JSON.stringify({ memberId }),
    });
  },

  // Team endpoints
  async getTeamMembers(): Promise<User[]> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      return store.getTeamMembers(user.id);
    }
    return this.makeRequest('/team');
  },

  async createTeamMember(name: string, email: string): Promise<User> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      return store.createTeamMember(user.id, name, email);
    }
    return this.makeRequest('/team', {
      method: 'POST',
      body: JSON.stringify({ name, email }),
    });
  },

  async deleteTeamMember(memberId: string): Promise<{ id: string }> {
    if (shouldUseMockApi()) {
      store.deleteTeamMember(memberId);
      return { id: memberId };
    }
    return this.makeRequest(`/team/${memberId}`, {
      method: 'DELETE',
    });
  },

  // Wallet endpoints
  async getBalance(): Promise<{ balance: number }> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      const u = store.users.find(u => u.id === user.id);
      return { balance: u?.walletBalance || 0 };
    }
    return this.makeRequest('/wallet?balance=true');
  },

  async getTransactions(): Promise<Transaction[]> {
    if (shouldUseMockApi()) {
      return store.getTransactions();
    }
    return this.makeRequest('/wallet');
  },

  async deposit(amount: number): Promise<Transaction> {
    if (shouldUseMockApi()) {
      const user = store.currentUser;
      if (!user) throw new Error('Not authenticated');
      store.deposit(user.id, amount);
      return store.getTransactions()[0];
    }
    return this.makeRequest('/wallet', {
      method: 'POST',
      body: JSON.stringify({ action: 'deposit', amount }),
    });
  },

  // Twilio Integration
  async saveTwilioCredentials(
    accountSid: string,
    authToken: string
  ): Promise<{ message: string }> {
    if (shouldUseMockApi()) {
      store.saveTwilioCredentials(accountSid, authToken);
      return { message: 'Twilio credentials saved (mock mode)' };
    }
    return this.makeRequest('/twilio', {
      method: 'POST',
      body: JSON.stringify({ action: 'save-credentials', accountSid, authToken }),
    });
  },

  async getTwilioStatus(): Promise<{ connected: boolean; accountSid: string | null }> {
    if (shouldUseMockApi()) {
      return store.getTwilioStatus() as any;
    }
    return this.makeRequest('/twilio?connected=true');
  },

  async getTwilioAccount(): Promise<{
    accountSid: string;
    accountName: string;
    balance: number;
    currency: string;
    connected: boolean;
    status: string;
  }> {
    if (shouldUseMockApi()) {
      return store.getTwilioAccount() as any;
    }
    return this.makeRequest('/twilio?account=true');
  },

  async getTwilioAvailableNumbers(country: string = 'US', state?: string): Promise<any[]> {
    if (shouldUseMockApi()) {
      return [];
    }
    const stateParam = state ? `&state=${state}` : '';
    return this.makeRequest(`/twilio?available-numbers=true&country=${country}${stateParam}`);
  },

  async getTwilioStates(country: string): Promise<string[]> {
    // Return available states for a given country
    const states: { [key: string]: string[] } = {
      US: [
        'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
        'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
        'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
        'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
        'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
      ],
      CA: [
        'AB', 'BC', 'MB', 'NB', 'NL', 'NS', 'NT', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'
      ],
      AU: ['NSW', 'QLD', 'SA', 'TAS', 'VIC', 'WA'],
      GB: []
    };
    return states[country] || [];
  },

  async purchaseTwilioNumber(phoneNumber: string): Promise<any> {
    if (shouldUseMockApi()) {
      return { success: true, message: 'Number purchased in mock mode' };
    }
    return this.makeRequest('/twilio', {
      method: 'POST',
      body: JSON.stringify({ action: 'purchase-number', phoneNumber }),
    });
  },

  async getTwilioUsage(): Promise<any[]> {
    if (shouldUseMockApi()) {
      return [];
    }
    return this.makeRequest('/twilio?usage=true');
  },
};
