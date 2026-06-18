<template>
  <q-page class="home-page">
    <!-- Hero Section -->
    <section class="hero-section q-px-md q-pt-xl q-pb-lg text-center">
      <div class="hero-logo-wrap q-mb-md">
        <img
          src="https://web.dragonball-api.com/images-2/dragonballapi.webp"
          alt="Dragon Ball Super API"
          class="hero-logo-img"
          @error="onHeroError"
          ref="heroImg"
        />
        <div v-if="heroFailed" class="hero-text-fallback">
          <span class="hero-title-main">DRAGON BALL</span>
          <span class="hero-title-sub">SUPER</span>
          <span class="hero-title-api">API</span>
        </div>
      </div>
      <p class="hero-subtitle">The Dragon Ball API</p>
    </section>

    <!-- Search Bar (sticky at the top while scrolling) -->
    <section class="search-section q-px-md q-pb-md">
      <SearchBar @search="store.setSearchQuery" />
    </section>

    <!-- Race Filter -->
    <section v-if="!store.loading && !store.error" class="filter-section q-px-md q-pb-lg">
      <RaceFilter
        :races="store.races"
        :model-value="store.selectedRace"
        @update:model-value="store.setRaceFilter"
      />
    </section>

    <!-- Characters Grid -->
    <section class="characters-section q-px-md q-pb-xl">
      <div v-if="store.loading" class="cards-grid">
        <q-card v-for="n in 10" :key="n" class="skeleton-card">
          <q-skeleton height="220px" square />
          <q-card-section>
            <q-skeleton type="text" width="70%" />
            <q-skeleton type="text" width="40%" class="q-mt-xs" />
          </q-card-section>
        </q-card>
      </div>

      <div v-else-if="store.error" class="text-center q-py-xl">
        <q-icon name="error_outline" color="negative" size="48px" />
        <p class="text-negative q-mt-sm">{{ store.error }}</p>
        <q-btn
          outline
          color="orange"
          label="Reintentar"
          @click="store.fetchCharacters"
          class="q-mt-sm"
        />
      </div>

      <template v-else>
        <div v-if="store.filteredCharacters.length === 0" class="text-center q-py-xl">
          <q-icon name="search_off" color="orange-3" size="48px" />
          <p class="text-orange-3 q-mt-sm text-subtitle1">
            No se encontraron personajes para <strong>"{{ store.searchQuery }}"</strong>
          </p>
        </div>

        <div v-else class="cards-grid">
          <CharacterCard
            v-for="character in store.filteredCharacters"
            :key="character.id"
            :character="character"
            @click="openDetail"
          />
        </div>

        <p class="text-center text-grey-5 q-mt-lg text-caption">
          Mostrando {{ store.filteredCharacters.length }} de
          {{ store.characters.length }} personajes
        </p>
      </template>
    </section>

    <CharacterDetailDialog v-model="showDetail" :character="selectedCharacter" />
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import SearchBar from '@/components/SearchBar.vue'
import RaceFilter from '@/components/RaceFilter.vue'
import CharacterCard from '@/components/CharacterCard.vue'
import CharacterDetailDialog from '@/components/CharacterDetailDialog.vue'
import { useCharactersStore } from '@/stores/characters'

const store = useCharactersStore()

const heroFailed = ref(false)
const heroImg = ref(null)
const showDetail = ref(false)
const selectedCharacter = ref(null)

function onHeroError() {
  heroFailed.value = true
  if (heroImg.value) heroImg.value.style.display = 'none'
}

function openDetail(character) {
  selectedCharacter.value = character
  showDetail.value = true
}

onMounted(() => {
  if (store.characters.length === 0) store.fetchCharacters()
})
</script>

<style scoped>
.home-page {
  background: linear-gradient(180deg, #16213e 0%, #0f3460 40%, #1a1a2e 100%);
  min-height: 100vh;
}

/* Hero */
.hero-section {
  padding-top: 60px;
}

.hero-logo-wrap {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 220px;
}

.hero-logo-img {
  max-width: 560px;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 4px 24px rgba(0, 0, 0, 0.6));
}

/* Text fallback when image fails */
.hero-text-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1.05;
  text-shadow: 3px 3px 8px rgba(0, 0, 0, 0.8);
}

.hero-title-main {
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 900;
  color: #f5a623;
  letter-spacing: 4px;
  -webkit-text-stroke: 2px #e07b00;
}

.hero-title-sub {
  font-size: clamp(1.5rem, 5vw, 3rem);
  font-weight: 900;
  color: #e53935;
  letter-spacing: 6px;
  -webkit-text-stroke: 1px #b71c1c;
}

.hero-title-api {
  font-size: clamp(2rem, 6vw, 4rem);
  font-weight: 900;
  color: #ffffff;
  letter-spacing: 12px;
  -webkit-text-stroke: 2px #aaa;
}

.hero-subtitle {
  font-size: clamp(1.1rem, 3vw, 1.6rem);
  font-weight: 700;
  color: #f5a623;
  letter-spacing: 1px;
  margin: 0;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
}

/* Sticky search bar: stays reachable at the top while scrolling the grid */
.search-section {
  position: sticky;
  top: 0;
  z-index: 10;
  padding-top: 16px;
  backdrop-filter: blur(8px);
  background: rgba(15, 52, 96, 0.85);
}

/* Cards grid */
.cards-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  max-width: 1300px;
  margin: 0 auto;
}

.skeleton-card {
  width: 210px;
  border-radius: 14px;
  overflow: hidden;
  background: #ffffff;
}
</style>
