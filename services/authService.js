import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock user database (in memory)
const MOCK_USERS = [
  {
    id: '1',
    name: 'Test User',
    email: 'test@test.com',
    password: 'password123',
    token: 'mock-token-123'
  }
];

const AuthService = {
  async login(email, password) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Find user in mock database
    const user = MOCK_USERS.find(u => u.email === email);
    
    if (user && user.password === password) {
      return {
        data: {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
          },
          token: user.token
        }
      };
    }
    
    // For demo, accept any credentials
    return {
      data: {
        user: {
          id: Date.now().toString(),
          name: email.split('@')[0],
          email: email,
        },
        token: 'mock-token-' + Date.now()
      }
    };
  },

  async register(userData) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      token: 'mock-token-' + Date.now()
    };
    
    return {
      data: {
        user: newUser,
        token: newUser.token
      }
    };
  },

  async logout() {
    await new Promise(resolve => setTimeout(resolve, 500));
    await AsyncStorage.multiRemove(['userToken', 'user']);
    return { success: true };
  },

  async getCurrentUser() {
    try {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        return JSON.parse(userStr);
      }
      return null;
    } catch (error) {
      return null;
    }
  }
};

export default AuthService;