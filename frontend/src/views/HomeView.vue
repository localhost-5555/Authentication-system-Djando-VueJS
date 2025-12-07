<script setup>
</script>

<template>
  <div class="main-container">
    <div class="simple-container">
      <h1>Home</h1>
      <p>Authetication example using Django restframework and VueJS</p>
      <div class="flex flex-wrap gap-2">
        <img src="/django.png" class="h-20">
        <img src="/vue.png" class="h-20">
      </div>

      <div class="flex gap-3">
        <router-link to='/signup' class="button">SignUp</router-link>
        <router-link to='/login' class="button">Login</router-link>
      </div>
    </div>
  </div>
</template>
