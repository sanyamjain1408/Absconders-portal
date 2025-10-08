import { jwtDecode } from 'jwt-decode';

interface UserToken {
  sub: string;
  name: string;
  email: string;
  role: string;
  iat: number;
}

export const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

export const setAuthToken = (token: string) => {
  localStorage.setItem('authToken', token);
};

export const removeAuthToken = () => {
  localStorage.removeItem('authToken');
};

export const decodeToken = (token: string): UserToken | null => {
  try {
    return jwtDecode<UserToken>(token);
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
};

export const login = async (credentials: { email: string; password: string }) => {
  // Mock successful login with properly formatted JWT token
  const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFkbWluIFVzZXIiLCJlbWFpbCI6ImFkbWluQGV4YW1wbGUuY29tIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
  setAuthToken(mockToken);
  return {
    success: true,
    user: {
      id: "1",
      name: "Admin User",
      email: credentials.email,
      role: "admin"
    },
    token: mockToken
  };
};

export const logout = async () => {
  removeAuthToken();
  return { success: true };
};

export const getCurrentUser = async () => {
  const token = getAuthToken();
  if (!token) return null;
  
  try {
    const decoded = decodeToken(token);
    if (!decoded) return null;
    
    return {
      id: decoded.sub,
      name: decoded.name,
      email: decoded.email,
      role: decoded.role
    };
  } catch (error) {
    console.error('Error getting current user:', error);
    return null;
  }
}; 