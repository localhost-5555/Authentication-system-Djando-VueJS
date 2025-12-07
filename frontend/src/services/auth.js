import api from "./api";

// Signup (register a new user)
export async function signup(username, email, password1, password2) {
  return api.post("/auth/registration/", {
    username,
    email,
    password1,
    password2,
  });
}

// Login
export async function login(username, password) {
  try {
    const response = await api.post("/auth/login/", {
      username,
      password,
    });
    console.log("✅ Login successful, token stored in httpOnly cookie");
    return response.data;
  } catch (error) {
    console.error("❌ Login failed:", error.response?.data || error);
    throw error;
  }
}

// Get current logged-in user
// ✅ The interceptor will handle token refresh automatically
export async function getUser() {
  try {
    const response = await api.get("/auth/user/");
    return response.data;
  } catch (error) {
    console.error("❌ Failed to get user:", error);
    throw error;
  }
}

// Logout
export async function logout() {
  try {
    await api.post("/auth/logout/");
    console.log("✅ Logged out, cookie cleared");
  } catch (error) {
    console.error("❌ Logout failed:", error);
    throw error;
  }
}