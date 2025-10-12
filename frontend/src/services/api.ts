// Advanced API service for connecting frontend to backend
const API_BASE_URL = '/api';

// Helper function to remove token and redirect to login
export const clearAuthData = (): void => {
  // With Clerk, sign out is handled by the Clerk component
  // This function is kept for compatibility
  console.log('Sign out handled by Clerk');
};

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  const data = await response.json();
  
  if (!response.ok) {
    // If unauthorized, let Clerk handle the session expiration
    // Don't automatically redirect or clear auth data
    if (response.status === 401) {
      // Just throw the error without clearing auth data
      throw new Error(data.message || 'Unauthorized access');
    }
    throw new Error(data.message || 'An error occurred');
  }
  
  return data;
};

// Helper function to get auth token
let authTokenGetter: (() => Promise<string | null>) | null = null;

export const setAuthTokenGetter = (getter: () => Promise<string | null>) => {
  authTokenGetter = getter;
};

export const getAuthToken = async (): Promise<string | null> => {
  console.log("Getting auth token, auth token getter available:", !!authTokenGetter);
  if (authTokenGetter) {
    try {
      const token = await authTokenGetter();
      console.log("API service retrieved token:", token ? "[TOKEN_PRESENT]" : "NULL");
      return token;
    } catch (error) {
      console.error("Error getting auth token:", error);
      return null;
    }
  }
  console.log("No auth token getter available");
  return null;
};

// Auth API
export const authAPI = {
  getProfile: async () => {
    const token = await getAuthToken();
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
    console.log("Staff API getAll called");
    const token = await getAuthToken();
    console.log("Staff API getAll called with token:", token ? "[TOKEN_PRESENT]" : "NULL");
    
    if (!token) {
      console.log("No token available, throwing error");
      throw new Error('No authentication token found. Please login again.');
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
    
    console.log("Staff API request sent with Authorization header");
    return handleResponse(response);
  },
  
  getById: async (id: string) => {
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
    }
    
    const response = await fetch(`${API_BASE_URL}/staff/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
  
  create: async (staffData: { name: string; email: string; password: string; role: string; phone?: string }) => {
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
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
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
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
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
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
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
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
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
    }
    
    const response = await fetch(`${API_BASE_URL}/inventory/low-stock`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
  
  getById: async (id: string) => {
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
    }
    
    const response = await fetch(`${API_BASE_URL}/inventory/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
  
  create: async (itemData: { name: string; quantity: number; unit: string; price: number; lowStockThreshold?: number }) => {
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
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
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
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
    const token = await getAuthToken();
    if (!token) {
      throw new Error('No authentication token found. Please login again.');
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