// Advanced API service for connecting frontend to backend
const API_BASE_URL = '/api';

// Helper function to get token from localStorage
const getToken = (): string | null => {
  return localStorage.getItem('token');
};

// Helper function to remove token and redirect to login
export const clearAuthData = (): void => {
  localStorage.removeItem('token');
  window.location.href = '/login';
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  const data = await response.json();
  
  if (!response.ok) {
    // If unauthorized, clear auth data and redirect
    if (response.status === 401) {
      clearAuthData();
      throw new Error('Session expired. Please login again.');
    }
    throw new Error(data.message || 'An error occurred');
  }
  
  return data;
};

// Auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });
    
    return handleResponse(response);
  },
  

  
  getProfile: async () => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
};

// Staff API
export const staffAPI = {
  getAll: async (params?: { page?: number; limit?: number; search?: string }) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    
    const response = await fetch(`${API_BASE_URL}/staff?${searchParams.toString()}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
  
  getById: async (id: string) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/staff/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
  
  create: async (staffData: { name: string; email: string; password: string; role: string; phone?: string }) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/staff`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(staffData),
    });
    
    return handleResponse(response);
  },
  
  update: async (id: string, staffData: { name?: string; email?: string; role?: string; phone?: string }) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/staff/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(staffData),
    });
    
    return handleResponse(response);
  },
  
  delete: async (id: string) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/staff/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
};

// Inventory API
export const inventoryAPI = {
  getAll: async (params?: { page?: number; limit?: number; search?: string; lowStockOnly?: boolean }) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.append('page', params.page.toString());
    if (params?.limit) searchParams.append('limit', params.limit.toString());
    if (params?.search) searchParams.append('search', params.search);
    if (params?.lowStockOnly) searchParams.append('lowStockOnly', params.lowStockOnly.toString());
    
    const response = await fetch(`${API_BASE_URL}/inventory?${searchParams.toString()}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
  
  getLowStock: async () => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/inventory/low-stock`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
  
  getById: async (id: string) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/inventory/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
  
  create: async (itemData: { name: string; quantity: number; unit: string; price: number; lowStockThreshold?: number }) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/inventory`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(itemData),
    });
    
    return handleResponse(response);
  },
  
  update: async (id: string, itemData: { name?: string; quantity?: number; unit?: string; price?: number; lowStockThreshold?: number }) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/inventory/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(itemData),
    });
    
    return handleResponse(response);
  },
  
  delete: async (id: string) => {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await fetch(`${API_BASE_URL}/inventory/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
};