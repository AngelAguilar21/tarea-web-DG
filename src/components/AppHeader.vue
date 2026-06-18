<template>
  <q-header class="app-header">
    <q-toolbar class="q-px-lg q-py-sm">
      <div class="header-logo row items-center no-wrap cursor-pointer" @click="$router.push('/')">
        <img
          src="https://dragonball-api.com/favicon.ico"
          alt="DB API"
          class="header-logo-img q-mr-sm"
          @error="onLogoError"
          ref="logoRef"
        />
        <span class="text-white text-weight-bold text-subtitle1 header-brand">Dragon Ball API</span>
      </div>

      <q-space />

      <q-btn flat no-caps label="Docs" color="white" class="q-mr-xs text-weight-medium" />
      <q-btn flat no-caps label="About" color="white" class="q-mr-md text-weight-medium" />
      <q-btn no-caps unelevated label="SUPPORT US" class="support-btn text-weight-bold" />
    </q-toolbar>
  </q-header>
</template>

<script setup>
import { ref } from 'vue'

const logoRef = ref(null)

function onLogoError() {
  if (logoRef.value) {
    logoRef.value.style.display = 'none'
  }
}
</script>

<style scoped>
.app-header {
  background-color: #16213e;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.header-logo-img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.header-brand {
  font-size: 1rem;
  letter-spacing: 0.5px;
}

.support-btn {
  background-color: #f5a623;
  color: #1a1a2e;
  font-size: 0.85rem;
  padding: 6px 16px;
  border-radius: 6px;
}

.support-btn:hover {
  background-color: #e09510;
}
</style>
