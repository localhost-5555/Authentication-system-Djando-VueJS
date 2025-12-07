<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useToast } from "primevue/usetoast";
import { useAuthStore } from "../stores/auth";
import { login } from "../services/auth";

// vee-validate
import { useForm, useField } from "vee-validate";
import * as yup from "yup";

const router = useRouter();
const toast = useToast();
const auth = useAuthStore();
const showPass = ref(false);

// Login validation schema
const schema = yup.object({
  username: yup.string().required("Username or email is required."),
  password: yup.string().required("Password is required.")
});

const { handleSubmit, isSubmitting, errors } = useForm({ validationSchema: schema });

const { value: username } = useField("username");
const { value: password } = useField("password");

const onLogin = handleSubmit(async (values) => {
  try {
    await login(values.username, values.password);

    await auth.fetchUser();

    toast.add({
      severity: "success",
      summary: "Login successful",
      detail: "Welcome back!",
      life: 3000,
    });

    router.push("/profile");
  } catch (error) {
    toast.add({
      severity: "error",
      summary: "Login failed",
      detail: "Invalid username or password.",
      life: 3000,
    });
  }
});
</script>

<template>
  <div class="main-container">
    <form class="simple-container" @submit.prevent="onLogin">
      <h2>Login</h2>

      <label for="username">Username or Email</label>
      <input id="username" v-model="username" autocomplete="username" class="input" placeholder="youruser or email@mail.com" />
      <span class="error">{{ errors.username }}</span>

      <label for="password">Password</label>
      <div class="input">
        <input
          id="password"
          :type="showPass ? 'text' : 'password'"
          v-model="password"
          autocomplete="current-password"
          placeholder="********"
          />
        
        <button
          type="button"
          @click="showPass = !showPass"
          aria-label="Toggle password visibility"
          class="border-l flex items-center h-fit px-3 text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          <i :class="[
            'pi', 
            showPass
              ? 'pi-eye-slash'
              : 'pi-eye'
          ]"></i>
        </button>
      </div>
      <span class="error">{{ errors.password }}</span>

      <button type="submit" class="button" :disabled="isSubmitting">
        <svg
          v-if="isSubmitting"
          class="mr-3 -ml-1 size-5 animate-spin text-emerald-500"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        Login
      </button>
    </form>
  </div>
</template>
