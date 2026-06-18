<template>
  <div class="race-filter row q-gutter-sm justify-center">
    <q-chip
      v-for="race in races"
      :key="race"
      clickable
      square
      :outline="modelValue !== race"
      :color="modelValue === race ? 'orange' : 'blue-grey-9'"
      :text-color="modelValue === race ? 'dark' : 'grey-3'"
      class="race-chip text-weight-medium"
      @click="emit('update:modelValue', race)"
    >
      {{ race === 'All' ? 'Todos' : race }}
    </q-chip>
  </div>
</template>

<script setup>
defineProps({
  races: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])
</script>

<style scoped>
.race-filter {
  max-width: 900px;
  margin: 0 auto;
}

.race-chip {
  border-radius: 8px;
  font-size: 0.8rem;
}
</style>
