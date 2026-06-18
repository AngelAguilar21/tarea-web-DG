<template>
  <q-card class="character-card" @click="emit('click', character)">
    <div class="card-image-area">
      <div class="hex-pattern" />
      <img :src="character.image" :alt="character.name" class="character-img" @error="onImgError" />
    </div>

    <q-card-section class="card-info q-py-sm q-px-md">
      <div class="text-subtitle1 text-weight-bold text-dark character-name">
        {{ character.name }}
      </div>
      <q-badge :color="raceColor" class="q-mt-xs race-badge" outline>
        {{ character.race ?? 'Unknown' }}
      </q-badge>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { computed } from 'vue'
import { getRaceColor } from '@/utils/raceColors'

const props = defineProps({
  character: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['click'])

const raceColor = computed(() => getRaceColor(props.character.race))

function onImgError(e) {
  e.target.style.opacity = '0.3'
}
</script>

<style scoped>
.character-card {
  width: 210px;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  background: #ffffff;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
}

.character-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
}

.card-image-area {
  position: relative;
  height: 220px;
  overflow: hidden;
  background-color: #cdd0d8;
}

.hex-pattern {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49'%3E%3Cpolygon points='14,1 27,7.5 27,21.5 14,28 1,21.5 1,7.5' fill='none' stroke='rgba(255,255,255,0.35)' stroke-width='1'/%3E%3Cpolygon points='14,28 27,34.5 27,48.5 14,49 1,48.5 1,34.5' fill='none' stroke='rgba(255,255,255,0.35)' stroke-width='1'/%3E%3C/svg%3E");
  background-size: 28px 49px;
}

.character-img {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
}

.card-info {
  background: #ffffff;
}

.character-name {
  font-size: 0.95rem;
  color: #1a1a2e;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.race-badge {
  font-size: 0.72rem;
  letter-spacing: 0.3px;
}
</style>
