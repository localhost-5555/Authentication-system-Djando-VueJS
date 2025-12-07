<script setup>
import { useAuthStore } from "../stores/auth";

const auth = useAuthStore();

</script>

<template>
  <div class="main-container">
    <div class="simple-container">
      <h2>User Profile</h2>

      <div>
        <p><strong>Username:</strong> {{ auth.user.username }}</p>
        <p><strong>Email:</strong> {{ auth.user.email }}</p>
      </div>
    </div>
  </div>
</template>
