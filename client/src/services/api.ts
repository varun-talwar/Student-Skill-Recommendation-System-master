const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

class ApiService {
  private getToken(): string | null {
    return localStorage.getItem('skillpath_token');
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {})
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage = data?.error || data?.message || `Request failed with status ${response.status}`;
      throw new Error(errorMessage);
    }

    return data as T;
  }

  // Auth Endpoints
  auth = {
    login: (body: any) => this.request<any>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
    register: (body: any) => this.request<any>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
    demoLogin: () => this.request<any>('/auth/demo-login', { method: 'POST' }),
    adminLogin: (password: string) => this.request<any>('/auth/admin-login', { method: 'POST', body: JSON.stringify({ password }) }),
    forgotPassword: (email: string) => this.request<any>('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
    resetPassword: (body: any) => this.request<any>('/auth/reset-password', { method: 'POST', body: JSON.stringify(body) }),
    getMe: () => this.request<any>('/auth/me')
  };

  // Profile Endpoints
  profile = {
    get: () => this.request<any>('/profile'),
    update: (body: any) => this.request<any>('/profile', { method: 'PUT', body: JSON.stringify(body) }),
    batchSaveSkills: (skills: any[]) => this.request<any>('/profile/skills/batch', { method: 'POST', body: JSON.stringify({ skills }) })
  };

  // Assessment Endpoints
  assessment = {
    getQuestions: () => this.request<{ total: number; questions: any[] }>('/assessment/questions'),
    submit: (answers: Record<string, number>) => this.request<any>('/assessment/submit', { method: 'POST', body: JSON.stringify({ answers }) }),
    getLatest: () => this.request<{ assessment: any }>('/assessment/latest'),
    getHistory: () => this.request<{ assessments: any[] }>('/assessment/history')
  };

  // Recommendation Endpoints
  recommendations = {
    get: (refresh = false) => this.request<{ cached: boolean; data: any }>(`/recommendations${refresh ? '?refresh=true' : ''}`),
    getCareer: (id: string) => this.request<any>(`/recommendations/career/${id}`),
    getGapAnalysis: (role?: string) => this.request<any>(`/recommendations/gap-analysis${role ? `?role=${encodeURIComponent(role)}` : ''}`)
  };

  // Courses Endpoints
  courses = {
    getAll: (params?: { skill?: string; platform?: string; difficulty?: string; search?: string }) => {
      const searchParams = new URLSearchParams();
      if (params) {
        Object.entries(params).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== '' && value !== 'All' && value !== 'undefined') {
            searchParams.append(key, value);
          }
        });
      }
      const qs = searchParams.toString();
      return this.request<{ courses: any[] }>(`/courses${qs ? `?${qs}` : ''}`);
    },
    save: (course_name: string, status = 'in_progress', progress_percentage = 20) =>
      this.request<any>('/courses/save', { method: 'POST', body: JSON.stringify({ course_name, status, progress_percentage }) }),
    toggleComplete: (course_name: string) =>
      this.request<any>('/courses/toggle-complete', { method: 'POST', body: JSON.stringify({ course_name }) })
  };

  // Projects Endpoints
  projects = {
    getAll: (params?: { difficulty?: string; skill?: string; search?: string }) => {
      const searchParams = new URLSearchParams(params as any);
      return this.request<{ projects: any[] }>(`/projects?${searchParams.toString()}`);
    },
    save: (project_name: string, status = 'in_progress', progress_percentage = 25) =>
      this.request<any>('/projects/save', { method: 'POST', body: JSON.stringify({ project_name, status, progress_percentage }) }),
    toggleComplete: (project_name: string) =>
      this.request<any>('/projects/toggle-complete', { method: 'POST', body: JSON.stringify({ project_name }) })
  };

  // Progress Endpoints
  progress = {
    getSummary: () => this.request<any>('/progress'),
    logHours: (hours: number, activity_type: string, notes?: string) =>
      this.request<any>('/progress/log-hours', { method: 'POST', body: JSON.stringify({ hours, activity_type, notes }) })
  };

  // Settings Endpoints
  settings = {
    updatePassword: (body: any) => this.request<any>('/settings/password', { method: 'PUT', body: JSON.stringify(body) }),
    deleteAccount: (body: any) => this.request<any>('/settings/account', { method: 'DELETE', body: JSON.stringify(body) })
  };

  // Admin Endpoints (backend)
  admin = {
    getUsers: (adminToken?: string) => this.request<{ users: any[] }>('/admin/users', adminToken ? { headers: { Authorization: `Bearer ${adminToken}` } } : {}),
    createUser: (body: any, adminToken?: string) => this.request<any>('/admin/users', { method: 'POST', body: JSON.stringify(body), ...(adminToken ? { headers: { Authorization: `Bearer ${adminToken}` } } : {}) }),
    updateUser: (id: string, body: any, adminToken?: string) => this.request<any>(`/admin/users/${id}`, { method: 'PUT', body: JSON.stringify(body), ...(adminToken ? { headers: { Authorization: `Bearer ${adminToken}` } } : {}) }),
    deleteUser: (id: string, adminToken?: string) => this.request<any>(`/admin/users/${id}`, { method: 'DELETE', ...(adminToken ? { headers: { Authorization: `Bearer ${adminToken}` } } : {}) })
  };
}

export const api = new ApiService();
