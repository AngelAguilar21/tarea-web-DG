<template>
  <q-layout view="hHh lpR fFf" class="db-layout">
    <AppHeader />
    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import AppHeader from '@/components/AppHeader.vue'
</script>

<style scoped>
.db-layout {
  background-color: #0f3460;
  min-height: 100vh;
}
</style>
