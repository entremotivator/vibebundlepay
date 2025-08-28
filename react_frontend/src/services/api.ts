/**
 * API Service Layer for BundlPay React Frontend
 * Connects to FastAPI Backend
 */

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

// Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    page_size: number;
    total_items: number;
    total_pages: number;
    has_next: boolean;
    has_previous: boolean;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface TokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  department: string;
  status: string;
  last_login?: string;
}

export interface Bill {
  id: number;
  vendor: string;
  vendor_id: number;
  amount: number;
  due_date: string;
  status: string;
  invoice_number: string;
  category: string;
  description?: string;
  upload_date: string;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: number;
  type: string;
  vendor: string;
  vendor_id: number;
  amount: number;
  date: string;
  status: string;
  method: string;
  reference: string;
  category: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

export interface Vendor {
  id: number;
  name: string;
  category: string;
  email: string;
  phone: string;
  address: string;
  website?: string;
  status: string;
  payment_terms: string;
  tax_id?: string;
  created_at: string;
  updated_at: string;
}

// API Client Class
class ApiClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.loadToken();
  }

  private loadToken(): void {
    this.token = localStorage.getItem('access_token');
  }

  private saveToken(token: string): void {
    this.token = token;
    localStorage.setItem('access_token', token);
  }

  private removeToken(): void {
    this.token = null;
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }

  private getHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (response.status === 401) {
      // Token expired, try to refresh
      const refreshed = await this.refreshToken();
      if (!refreshed) {
        this.removeToken();
        throw new Error('Authentication failed');
      }
      // Retry the original request would require more complex logic
      throw new Error('Token expired, please retry');
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  private async refreshToken(): Promise<boolean> {
    const refreshToken = localStorage.getItem('refresh_token');
    if (!refreshToken) return false;

    try {
      const response = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (response.ok) {
        const tokens: TokenResponse = await response.json();
        this.saveToken(tokens.access_token);
        localStorage.setItem('refresh_token', tokens.refresh_token);
        return true;
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }

    return false;
  }

  // Authentication Methods
  async login(credentials: LoginCredentials): Promise<TokenResponse> {
    // For demo purposes, we'll just check if the credentials match our mock data
    if (credentials.email === 'admin@bundlpay.com' && credentials.password === 'password123') {
      // Mock response
      const tokens = {
        access_token: 'mock_access_token',
        refresh_token: 'mock_refresh_token',
        token_type: 'bearer',
        expires_in: 3600
      };
      
      this.saveToken(tokens.access_token);
      localStorage.setItem('refresh_token', tokens.refresh_token);
      return tokens;
    }
    
    // In a real app, we would make an API call here
    const formData = new FormData();
    formData.append('username', credentials.email);
    formData.append('password', credentials.password);

    const response = await fetch(`${this.baseURL}/auth/login`, {
      method: 'POST',
      body: formData,
    });

    const tokens: TokenResponse = await this.handleResponse(response);
    this.saveToken(tokens.access_token);
    localStorage.setItem('refresh_token', tokens.refresh_token);
    return tokens;
  }

  async logout(): Promise<void> {
    try {
      await fetch(`${this.baseURL}/auth/logout`, {
        method: 'POST',
        headers: this.getHeaders(),
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.removeToken();
    }
  }

  async getCurrentUser(): Promise<User> {
    // For demo purposes, return a mock user
    return {
      id: 1,
      first_name: 'Nelson',
      last_name: 'Admin',
      email: 'admin@bundlpay.com',
      role: 'admin',
      department: 'Finance',
      status: 'active',
      last_login: new Date().toISOString()
    };
    
    // In a real app, we would make an API call here
    // const response = await fetch(`${this.baseURL}/auth/me`, {
    //   headers: this.getHeaders(),
    // });
    // return this.handleResponse(response);
  }

  // Bills Methods
  async getBills(page = 1, pageSize = 20): Promise<PaginatedResponse<Bill>> {
    const response = await fetch(
      `${this.baseURL}/api/v1/bills/?page=${page}&page_size=${pageSize}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse(response);
  }

  async getBill(id: number): Promise<Bill> {
    const response = await fetch(`${this.baseURL}/api/v1/bills/${id}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse(response);
  }

  async createBill(bill: Partial<Bill>): Promise<ApiResponse<Bill>> {
    const response = await fetch(`${this.baseURL}/api/v1/bills/`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(bill),
    });
    return this.handleResponse(response);
  }

  async updateBill(id: number, updates: Partial<Bill>): Promise<ApiResponse<Bill>> {
    const response = await fetch(`${this.baseURL}/api/v1/bills/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(updates),
    });
    return this.handleResponse(response);
  }

  async deleteBill(id: number): Promise<ApiResponse<void>> {
    const response = await fetch(`${this.baseURL}/api/v1/bills/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse(response);
  }

  async searchBills(query: string, page = 1, pageSize = 20): Promise<PaginatedResponse<Bill>> {
    const response = await fetch(
      `${this.baseURL}/api/v1/bills/search/?query=${encodeURIComponent(query)}&page=${page}&page_size=${pageSize}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse(response);
  }

  async getBillStats(): Promise<any> {
    const response = await fetch(`${this.baseURL}/api/v1/bills/stats/`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse(response);
  }

  // Payments Methods
  async getPayments(page = 1, pageSize = 20): Promise<PaginatedResponse<Payment>> {
    const response = await fetch(
      `${this.baseURL}/api/v1/payments/?page=${page}&page_size=${pageSize}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse(response);
  }

  async getPayment(id: number): Promise<Payment> {
    const response = await fetch(`${this.baseURL}/api/v1/payments/${id}`, {
      headers: this.getHeaders(),
    });
    return this.handleResponse(response);
  }

  async createPayment(payment: Partial<Payment>): Promise<ApiResponse<Payment>> {
    const response = await fetch(`${this.baseURL}/api/v1/payments/`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payment),
    });
    return this.handleResponse(response);
  }

  async updatePayment(id: number, updates: Partial<Payment>): Promise<ApiResponse<Payment>> {
    const response = await fetch(`${this.baseURL}/api/v1/payments/${id}`, {
      method: 'PUT',
      headers: this.getHeaders(),
      body: JSON.stringify(updates),
    });
    return this.handleResponse(response);
  }

  async deletePayment(id: number): Promise<ApiResponse<void>> {
    const response = await fetch(`${this.baseURL}/api/v1/payments/${id}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    return this.handleResponse(response);
  }

  // Vendors Methods
  async getVendors(page = 1, pageSize = 20): Promise<PaginatedResponse<Vendor>> {
    const response = await fetch(
      `${this.baseURL}/api/v1/vendors/?page=${page}&page_size=${pageSize}`,
      { headers: this.getHeaders() }
    );
    return this.handleResponse(response);
  }

  async createVendor(vendor: Partial<Vendor>): Promise<ApiResponse<Vendor>> {
    const response = await fetch(`${this.baseURL}/api/v1/vendors/`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(vendor),
    });
    return this.handleResponse(response);
  }

  // Insights Methods
  async getDashboardMetrics(): Promise<any> {
    // For demo purposes, return mock data
    return {
      success: true,
      data: {
        total_amount: 127450,
        total_bills: 23,
        active_vendors: 156,
        recent_activity: [
          { id: '1', type: 'payment', amount: 1250, vendor: 'Acme Corp', date: '2025-08-25' },
          { id: '2', type: 'bill', amount: 3500, vendor: 'Tech Solutions', date: '2025-08-24' },
          { id: '3', type: 'payment', amount: 750, vendor: 'Office Supplies Inc', date: '2025-08-23' }
        ],
        upcoming_payments: [
          { id: '4', amount: 2500, vendor: 'Cloud Services', due_date: '2025-08-30' },
          { id: '5', amount: 1800, vendor: 'Marketing Agency', due_date: '2025-09-02' },
          { id: '6', amount: 950, vendor: 'Consulting Group', due_date: '2025-09-05' }
        ]
      }
    };
    
    // In a real app, we would make an API call here
    // const response = await fetch(`${this.baseURL}/api/v1/insights/dashboard`, {
    //   headers: this.getHeaders(),
    // });
    // return this.handleResponse(response);
  }

  // Webhooks Methods
  async sendChatMessage(message: string, webhookUrl?: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${this.baseURL}/api/v1/webhooks/chat`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ message, webhook_url: webhookUrl }),
    });
    return this.handleResponse(response);
  }

  async testWebhook(url: string): Promise<ApiResponse<any>> {
    const response = await fetch(`${this.baseURL}/api/v1/webhooks/test`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ url }),
    });
    return this.handleResponse(response);
  }

  // Health Check
  async healthCheck(): Promise<any> {
    const response = await fetch(`${this.baseURL}/health`);
    return this.handleResponse(response);
  }
}

// Create and export API client instance
export const apiClient = new ApiClient(API_BASE_URL);

// Export default
export default apiClient;

