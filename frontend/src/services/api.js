import axios from "axios";
import router from "../router";
import { useAuthStore } from "../stores/auth";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error.response?.status === 401 && !error.response?.status === 404) {
      const auth = useAuthStore();
      await auth.logout(); // clears store
      router.push("/login"); // Redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;
