import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'https://omenterprises.tech/api';

export const api = {
  // ==================== AUTHENTICATION ====================
  
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      return await response.json();
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  register: async (name, email, password, phone) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/register.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone }),
      });
      return await response.json();
    } catch (error) {
      console.error('Register error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  sendOtp: async (email) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/send-otp.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      return await response.json();
    } catch (error) {
      console.error('Send OTP error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  verifyOtp: async (email, otp) => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/verify-otp.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      return await response.json();
    } catch (error) {
      console.error('Verify OTP error:', error);
      return { success: false, message: 'Network error' };
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userData');
  },

  getCurrentUser: async () => {
    const userStr = await AsyncStorage.getItem('userData');
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken: async () => {
    return await AsyncStorage.getItem('userToken');
  },

  // ==================== PRODUCTS ====================
  
  getProducts: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products.php`);
      return await response.json();
    } catch (error) {
      console.error('Get products error:', error);
      return { success: false, products: [] };
    }
  },

  // ==================== SERVICES ====================
  
  getServices: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/services.php`);
      return await response.json();
    } catch (error) {
      console.error('Get services error:', error);
      return { success: false, services: [] };
    }
  },

  // ==================== CATEGORIES ====================
  
  getCategories: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/product-categories.php`);
      return await response.json();
    } catch (error) {
      console.error('Get categories error:', error);
      return { success: false, categories: [] };
    }
  },

  // ==================== BANNERS ====================
  
  getBanners: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/banners.php`);
      return await response.json();
    } catch (error) {
      console.error('Get banners error:', error);
      return { success: false, banners: [] };
    }
  },

  // ==================== CONTACT ====================
  
  submitContact: async (contactData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/contact.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactData),
      });
      return await response.json();
    } catch (error) {
      console.error('Submit contact error:', error);
      return { success: false, error: error.message };
    }
  },

  // ==================== SERVICE REQUESTS ====================
  
  createServiceRequest: async (requestData) => {
    try {
      const token = await api.getToken();
      const response = await fetch(`${API_BASE_URL}/service-requests.php`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(requestData),
      });
      return await response.json();
    } catch (error) {
      console.error('Create request error:', error);
      return { success: false, error: error.message };
    }
  },
};

export default api;
