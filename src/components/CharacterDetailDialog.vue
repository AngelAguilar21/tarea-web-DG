<template>
  <q-dialog :model-value="modelValue" @update:model-value="emit('update:modelValue', $event)">
    <q-card v-if="character" class="detail-card">
      <div class="detail-image-area">
        <img :src="character.image" :alt="character.name" class="detail-img" />
      </div>

      <q-card-section>
        <div class="row items-center no-wrap">
          <div class="text-h6 text-weight-bold">{{ character.name }}</div>
          <q-space />
          <q-badge :color="raceColor" outline>{{ character.race ?? 'Unknown' }}</q-badge>
        </div>

        <div class="row q-gutter-xs q-mt-sm">
          <q-chip dense square color="blue-grey-9" text-color="grey-3">
            {{ character.gender ?? 'Unknown' }}
          </q-chip>
          <q-chip v-if="character.affiliation" dense square color="blue-grey-9" text-color="grey-3">
            {{ character.affiliation }}
          </q-chip>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section class="stats-section">
        <div class="row q-col-gutter-md">
          <div class="col-6">
            <div class="text-caption text-grey-5">Ki</div>
            <div class="text-subtitle2 text-orange-4 text-weight-bold">
              {{ character.ki ?? 'Desconocido' }}
            </div>
          </div>
          <div class="col-6">
            <div class="text-caption text-grey-5">Max Ki</div>
            <div class="text-subtitle2 text-orange-4 text-weight-bold">
              {{ character.maxKi ?? 'Desconocido' }}
            </div>
          </div>
        </div>
      </q-card-section>

      <q-separator />

      <q-card-section class="description-section">
        <p class="text-body2 text-grey-3">
          {{ character.description || 'Sin descripción disponible.' }}
        </p>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat no-caps label="Cerrar" color="orange" v-close-popup />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed } from 'vue'
import { getRaceColor } from '@/utils/raceColors'

const props = defineProps({
  character: {
    type: Object,
    default: null,
  },
  modelValue: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue'])

const raceColor = computed(() => getRaceColor(props.character?.race))
</script>

<style scoped>
.detail-card {
  width: 420px;
  max-width: 90vw;
  background: #16213e;
  color: #ffffff;
  border-radius: 14px;
  overflow: hidden;
}

.detail-image-area {
  height: 260px;
  background-color: #cdd0d8;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.detail-img {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
}

.description-section {
  max-height: 180px;
  overflow-y: auto;
}
</style>
