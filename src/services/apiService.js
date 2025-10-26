// ApiService.js
import authService from "./authService.js";

const API_BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://insightshare.onrender.com/api/v1"
    : "http://localhost:5000/api/v1";

// 🔹 Base request handler
const request = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...authService.getAuthHeader(), // Add auth header
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      // Handle unauthorized errors
      if (response.status === 401) {
        authService.clearAuthData();
        // when ?
        if (
          !window.location.pathname.includes("/login") &&
          !window.location.pathname.includes("/signup")
        ) {
          window.location.href = "/login";
        }
      }
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error("API request failed:", error);
    throw error;
  }
};

// 🔹 Review API methods
const getAllReviews = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const endpoint = `/reviews${queryString ? `?${queryString}` : ""}`;
  const response = await request(endpoint);
  return response.data;
};

const getReviewById = async (id) => {
  try {
    const response = await request(`/reviews/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching review by ID:", error);
    return null;
  }
};

const createReview = async (reviewData) => {
  const response = await request("/reviews", {
    method: "POST",
    body: JSON.stringify(reviewData),
  });
  return response.data;
};

const updateReview = async (id, reviewData) => {
  const response = await request(`/reviews/${id}`, {
    method: "PUT",
    body: JSON.stringify(reviewData),
  });
  return response.data;
};

const deleteReview = async (id) => {
  await request(`/reviews/${id}`, { method: "DELETE" });
};

const getReviewStats = async () => {
  const response = await request("/reviews/stats");
  return response.data;
};

const getMyReviews = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const endpoint = `/reviews/me${queryString ? `?${queryString}` : ""}`;
  const response = await request(endpoint);
  return response.data;
};

const getUserReviews = async (userId, params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const endpoint = `/reviews/user/${userId}${
    queryString ? `?${queryString}` : ""
  }`;
  const response = await request(endpoint);
  return response.data;
};

// 🔹 Authentication API methods
const signup = async (userData) => {
  const response = await request("/users/signup", {
    method: "POST",
    body: JSON.stringify(userData),
  });

  if (response.token && response.user) {
    authService.setAuthData(response.token, response.user);
  }

  return response;
};

const login = async (credentials) => {
  const response = await request("/users/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

  if (response.token && response.user) {
    authService.setAuthData(response.token, response.user);
  }

  return response;
};

const logout = () => {
  authService.clearAuthData();
};

// 🔹 Health check
const healthCheck = async () => {
  try {
    const url =
      process.env.NODE_ENV === "production"
        ? "https://studentspark-backend.onrender.com/health"
        : "http://localhost:5000/health";

    const response = await fetch(url);
    return await response.json();
  } catch (error) {
    console.error("Health check failed:", error);
    return { success: false, error: error.message };
  }
};

// Export as singleton-like object
const apiService = {
  request,
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
  getReviewStats,
  getMyReviews,
  getUserReviews,
  signup,
  login,
  logout,
  healthCheck,
};

export default apiService;
