<template>
  <div class="search-wrapper">
    <q-input
      v-model="query"
      outlined
      dark
      clearable
      placeholder="Buscar personaje por nombre o raza..."
      class="search-input"
      color="orange"
      bg-color="dark-card"
      @update:model-value="onInput"
      @clear="onClear"
    >
      <template #prepend>
        <q-icon name="search" color="orange-4" size="22px" />
      </template>
    </q-input>
  </div>
</template>

<script setup>
import { ref, onBeforeUnmount } from 'vue'

const query = ref('')
const emit = defineEmits(['search'])

let debounceTimer = null

function onInput(value) {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => emit('search', value ?? ''), 250)
}

function onClear() {
  clearTimeout(debounceTimer)
  emit('search', '')
}

onBeforeUnmount(() => clearTimeout(debounceTimer))
</script>

<style scoped>
.search-wrapper {
  max-width: 620px;
  margin: 0 auto;
  width: 100%;
}

.search-input :deep(.q-field__control) {
  border-radius: 10px;
  background-color: #1e2a45;
}

.search-input :deep(.q-field__outline) {
  color: rgba(245, 166, 35, 0.4) !important;
}

.search-input :deep(.q-field--focused .q-field__outline) {
  color: #f5a623 !important;
}
</style>
