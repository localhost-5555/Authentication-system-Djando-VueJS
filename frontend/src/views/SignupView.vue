<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useToast } from "primevue/usetoast";
import { signup } from "../services/auth";

// Vee-Validate
import { useForm, useField } from "vee-validate";
import * as yup from "yup";

const router = useRouter();
const toast = useToast();
const showPass1 = ref(false)
const showPass2 = ref(false)


// Validation schema using Yup
const schema = yup.object({
  username: yup
    .string()
    .required("Username is required.")
    .min(3, "Username must be at least 3 characters.")
    .max(30, "Username is too long."),
  email: yup
    .string()
    .email("Enter a valid email.")
    .required("Email is required."),
  password1: yup
    .string()
    .required("Password is required.")
    .min(8, "Password must be at least 8 characters."),
  password2: yup
    .string()
    .oneOf([yup.ref("password1")], "Passwords must match.")
    .required("Confirm your password."),
});

// Initialize form with Vee-Validate
const { handleSubmit, isSubmitting, errors } = useForm({
  validationSchema: schema,
});

// Bind input fields
const { value: username } = useField("username");
const { value: email } = useField("email");
const { value: password1 } = useField("password1");
const { value: password2 } = useField("password2");

// Submit handler
const onSubmit = handleSubmit(async (values) => {
  try {
    await signup(values.username, values.email, values.password1, values.password2);

    toast.add({
      severity: "success",
      summary: "Account Created",
      detail: "Your account was created successfully!",
      life: 3000,
    });

    router.push("/login");
  } catch (error) {
    const backend = error.response?.data;

    let detail = "Signup failed.";

    if (backend?.email) detail = backend.email[0];
    if (backend?.username) detail = backend.username[0];
    if (backend?.password1) detail = backend.password1[0];

    toast.add({
      severity: "error",
      summary: "Signup failed",
      detail,
      life: 4000
    });
  }

});
</script>

<template>
  <div class="main-container">
    <form class="simple-container" @submit.prevent="onSubmit">
      <h2>Sign Up</h2>

      <!-- Username -->
      <label for="username">Username</label>
      <input id="username" v-model="username" placeholder="yourUsername45" class="input"/>
      <span class="error">{{ errors.username }}</span>

      <!-- Email -->
      <label for="email">Email</label>
      <input id="email" v-model="email" type="email" placeholder="youremail@mail.com" class="input"/>
      <span class="error">{{ errors.email }}</span>

      <!-- Password -->
      <label for="password1">Password</label>
      <div class="input">
        <input
          id="password1"
          :type="showPass1 ? 'text' : 'password'"
          v-model="password1"
          autocomplete="new-password"
          placeholder="********"
          />
        
        <button
          type="button"
          @click="showPass1 = !showPass1"
          aria-label="Toggle password visibility"
          class="border-l flex items-center h-fit px-3 text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          <i :class="[
            'pi', 
            showPass1
              ? 'pi-eye-slash'
              : 'pi-eye'
          ]"></i>
        </button>
      </div>
      <span class="error">{{ errors.password1 }}</span>

      <!-- Confirm password -->
      <label for="password1">Confirm password</label>
      <div class="input">
        <input
          id="password2"
          :type="showPass2 ? 'text' : 'password'"
          v-model="password2"
          autocomplete="new-password"
          placeholder="********"
          />
        
        <button
          type="button"
          @click="showPass2 = !showPass2"
          aria-label="Toggle password visibility"
          class="border-l flex items-center h-fit px-3 text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          <i :class="[
            'pi', 
            showPass2
              ? 'pi-eye-slash'
              : 'pi-eye'
          ]"></i>
        </button>
      </div>
      <span class="error">{{ errors.password2 }}</span>

      <!-- Submit -->
      <button type="submit" class="button" :disabled="isSubmitting">
        <svg v-if="isSubmitting" class="mr-3 -ml-1 size-5 animate-spin text-emerald-500"
          xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor"
            stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Sign Up
      </button>
    </form>
  </div>
</template>

