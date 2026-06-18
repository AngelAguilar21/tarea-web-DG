import { defineStore, acceptHMRUpdate } from 'pinia'
import { ref, computed } from 'vue'

const API_URL = 'https://dragonball-api.com/api/characters?limit=100'
const ALL_RACES = 'All'

export const useCharactersStore = defineStore('characters', () => {
  const characters = ref([])
  const loading = ref(true)
  const error = ref(null)
  const searchQuery = ref('')
  const selectedRace = ref(ALL_RACES)

  const races = computed(() => {
    const unique = new Set(characters.value.map((c) => c.race).filter(Boolean))
    return [ALL_RACES, ...Array.from(unique).sort()]
  })

  const filteredCharacters = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    return characters.value.filter((c) => {
      const matchesQuery =
        !q || c.name?.toLowerCase().includes(q) || c.race?.toLowerCase().includes(q)
      const matchesRace = selectedRace.value === ALL_RACES || c.race === selectedRace.value
      return matchesQuery && matchesRace
    })
  })

  async function fetchCharacters() {
    loading.value = true
    error.value = null
    try {
      const res = await fetch(API_URL)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data = await res.json()
      characters.value = data.items ?? data
    } catch {
      error.value = 'No se pudo conectar con la API. Verifica tu conexión a internet.'
    } finally {
      loading.value = false
    }
  }

  function setSearchQuery(value) {
    searchQuery.value = value ?? ''
  }

  function setRaceFilter(race) {
    selectedRace.value = race
  }

  return {
    characters,
    loading,
    error,
    searchQuery,
    selectedRace,
    races,
    filteredCharacters,
    fetchCharacters,
    setSearchQuery,
    setRaceFilter,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useCharactersStore, import.meta.hot))
}
