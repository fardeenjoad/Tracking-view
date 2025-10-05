import { authAPI } from './api';

interface LoginData {
  email: string;
  password: string;
}



export class AuthService {
  static async login(data: LoginData) {
    try {
      const response = await authAPI.login(data.email, data.password);
      // Store token in localStorage
      localStorage.setItem('token', response.data.token);
      return response;
    } catch (error) {
      throw error;
    }
  }



  static async getProfile() {
    try {
      const response = await authAPI.getProfile();
      return response;
    } catch (error) {
      throw error;
    }
  }

  static logout() {
    localStorage.removeItem('token');
  }

  static isAuthenticated(): boolean {
    const token = localStorage.getItem('token');
    return !!token;
  }

  static getToken(): string | null {
    return localStorage.getItem('token');
  }
}