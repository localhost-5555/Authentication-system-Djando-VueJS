import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../stores/auth";
import LoginView from "../views/LoginView.vue";
import SignupView from "../views/SignupView.vue";
import ProfileView from "../views/ProfileView.vue";
import HomeView from "../views/HomeView.vue";
import NotFound from "../views/NotFound.vue";

const routes = [
  { 
    path: "/", 
    name: "Home", 
    component: HomeView 
  },
  { 
    path: "/login", 
    name: "Login", 
    component: LoginView 
  },
  { 
    path: "/signup", 
    name: "SignUp", 
    component: SignupView 
  },
  { 
    path: "/profile", 
    name: "Profile", 
    component: ProfileView 
  },

  // Catch-all route for 404
  {
    path: '/:pathMatch(.*)*', // Matches any path that hasn't been matched yet
    name: 'NotFound',
    component: NotFound,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Protected routes
router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore();

  // URLs that require login
  const protectedRoutes = ["Profile"];

  if (protectedRoutes.includes(to.name)) {
    // ensure user is loaded first
    if (auth.user === null) {
      await auth.fetchUser().catch(() => {});
    }

    if (!auth.user) {
      return next("/login");
    }
  }

  next();
});
export default router;