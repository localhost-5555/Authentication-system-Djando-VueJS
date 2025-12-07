<script setup>
import { useAuthStore } from '../stores/auth'
import { useRoute, useRouter } from 'vue-router'
import { computed } from "vue"
import { useConfirm } from "primevue/useconfirm";
import { useToast } from "primevue/usetoast";
import 'primeicons/primeicons.css'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const confirm = useConfirm();
const toast = useToast();

const navItems = [
  { label: 'Home', path: '/', authRequired: false, guestOnly: false },
  { label: 'SignUp', path: '/signup', authRequired: false, guestOnly: true },
  { label: 'Login', path: '/login', authRequired: false, guestOnly: true },
  { label: 'Profile', path: '/profile', authRequired: true, guestOnly: false },
]

// NavBar items filter if the user is authenticated or not
const filteredNavItems = computed(() => {
  return navItems.filter(item => {
    if (item.authRequired && !auth.user) return false
    if (item.guestOnly && auth.user) return false
    return true
  })
})

const isActive = (path) => route.path === path

// Logout confirmation
const confirmLogout = () => {
  confirm.require({
    message: "Are you sure you want to logout?",
    header: "Confirm Logout",
    icon: "pi pi-exclamation-triangle",
    rejectProps: {
        label: 'Cancel',
        severity: 'secondary',
        outlined: true
    },
    acceptProps: {
        label: 'Logout',
        severity: 'danger'
    },
    rejectLabel: "Cancel",
    acceptLabel: "Logout",
    accept: async () => {
      await auth.logout();
      toast.add({
        severity: "info",
        summary: "Logged out",
        detail: "You have been logged out successfully.",
        life: 3000,
      });
      router.push('/login')
    },
    reject: () => {
      toast.add({
        severity: "warn",
        summary: "Cancelled",
        detail: "Logout cancelled.",
        life: 4000,
      });
    },
  });
};
</script>

<template>
  <div class="flex flex-col w-full justify-between bg-zinc-800 text-white p-10">
    <div class="flex flex-col content-center justify-center flex-wrap items-center">
      <h1>Authentication</h1>
      <p v-if="auth.user" class="text-emerald-300">Authenticated as: <span class="font-bold">{{ auth.user.username }}</span></p>
    </div>
    
    <nav class="flex gap-2 items-center overflow-x-scroll p-2">
      <router-link
        v-for="item in filteredNavItems"
        :key="item.path"
        :to="item.path"
        :class="[
          'button',
          isActive(item.path)
            ? 'bg-emerald-300 text-white'
            : 'text-white hover:border-2 hover:border-emerald-500'
        ]"
      >
        {{ item.label }}
      </router-link>

      <button
        v-if="auth.user"
        @click="confirmLogout"
        class="button"
      >
      Logout
      </button>
    </nav>
  </div>
</template>
