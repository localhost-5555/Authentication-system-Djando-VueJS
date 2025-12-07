import { defineStore } from "pinia";
import { ref } from "vue";
import { getUser, logout as apiLogout } from "../services/auth";

export const useAuthStore = defineStore("auth", () => {
  const user = ref(null);

  async function fetchUser() {
    try {
      user.value = await getUser();
    } catch {
      user.value = null;
    }
  }

  async function logout() {
    try {
      await apiLogout();
    } catch {
      // ignore network errors on logout
    }
    user.value = null;
  }

  return { user, fetchUser, logout };
});
