// AuthService.js

const TOKEN_KEY = "auth_token";
const USER_KEY = "user_data";

// Save token & user info
const setAuthData = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  notifyAuthChange(user);
};

// Get token
const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

// Get user data
const getUser = () => {
  const user = localStorage.getItem(USER_KEY);
  console.log(user);
  return user ? JSON.parse(user) : null;
};

// Check login status
const isAuthenticated = () => {
  return !!getToken();
};

// Check admin role
const isAdmin = () => {
  const user = getUser();
  return user?.role === "admin";
};

// Logout / clear data
const clearAuthData = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  notifyAuthChange(null);
};

// Authorization header for API
const getAuthHeader = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Notify other parts of app about login/logout
const notifyAuthChange = (user) => {
  window.dispatchEvent(new CustomEvent("authStateChanged", { detail: user }));
};

// Export all functions as an object (similar to class instance)
const AuthService = {
  setAuthData,
  getToken,
  getUser,
  isAuthenticated,
  isAdmin,
  clearAuthData,
  getAuthHeader,
};

export default AuthService;
