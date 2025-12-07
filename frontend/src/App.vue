<script setup>
import Header from './components/Header.vue';
import { useAuthStore } from './stores/auth'
import Toast from "primevue/toast";
import ConfirmDialog from "primevue/confirmdialog";

const auth = useAuthStore()
auth.fetchUser()
console.log('App mounted, fetching user if token exists')
</script>

<template>
  <Header/>
  <router-view/>

  <!-- Global toast + confirm dialog -->
  <Toast class="max-w-[90vw]"/>
  <ConfirmDialog />
</template>
