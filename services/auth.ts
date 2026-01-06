
import { User } from '../types';
import { mockUsers } from './mockData';

// Simulation of secure token storage keys
const ACCESS_TOKEN_KEY = 'luxcomply_access_token';
const REFRESH_TOKEN_KEY = 'luxcomply_refresh_token';
const USER_KEY = 'luxcomply_user';

interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

const generateToken = (user: User, expiresInMinutes: number = 15): string => {
  const header = { alg: "HS256", typ: "JWT" };
  const payload = {
    id: user.id,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + (expiresInMinutes * 60),
    iat: Math.floor(Date.now() / 1000)
  };

  const encodedHeader = btoa(JSON.stringify(header));
  const encodedPayload = btoa(JSON.stringify(payload));
  const signature = btoa(`mock_signature_${encodedHeader}.${encodedPayload}.secret`);

  return `${encodedHeader}.${encodedPayload}.${signature}`;
};

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    await new Promise(resolve => setTimeout(resolve, 800));

    const user = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    const isPasswordValid = password === 'password123'; 

    if (!user || !isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    if (user.status !== 'Active') {
        throw new Error('Account is inactive. Please contact support.');
    }

    const accessToken = generateToken(user);
    const refreshToken = generateToken(user, 60 * 24 * 7);

    document.cookie = `token=${accessToken}; path=/; max-age=900; Secure; SameSite=Strict`;

    localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    localStorage.setItem(USER_KEY, JSON.stringify(user));

    return { accessToken, refreshToken, user };
  },

  logout: () => {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    window.location.hash = '#/login';
    window.location.reload(); 
  },

  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: (): boolean => {
    const token = localStorage.getItem(ACCESS_TOKEN_KEY);
    return !!token;
  },

  getAccessToken: (): string | null => {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }
};