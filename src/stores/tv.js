import { reactive, computed } from 'vue'
import { defineStore } from 'pinia'
import { useGenreStore } from './genre'
import api from '@/plugins/axios'

export const useTVStore = defineStore('tv', () => {
  const genreStore = useGenreStore()

  const state = reactive({
    tvShows: [],
    currentTVShow: null,
    isLoading: false,
    error: null,
  })

  const tvShows = computed(() => state.tvShows)
  const currentTVShow = computed(() => state.currentTVShow)
  const isLoading = computed(() => state.isLoading)
  const error = computed(() => state.error)

  async function fetchByGenre(genreId) {
    genreStore.setCurrentGenreId(genreId)
    state.isLoading = true
    state.error = null

    try {
      const { data } = await api.get('discover/tv', {
        params: {
          with_genres: genreId,
          language: 'pt-BR',
        },
      })
      state.tvShows = data.results
    } catch (err) {
      state.error = err?.message || 'Erro ao carregar séries.'
      state.tvShows = []
    } finally {
      state.isLoading = false
    }
  }

  async function fetchPopular() {
    genreStore.setCurrentGenreId(null)
    state.isLoading = true
    state.error = null

    try {
      const { data } = await api.get('tv/popular', {
        params: {
          language: 'pt-BR',
        },
      })
      state.tvShows = data.results
    } catch (err) {
      state.error = err?.message || 'Erro ao carregar séries populares.'
      state.tvShows = []
    } finally {
      state.isLoading = false
    }
  }

  async function getTvDetail(tvShowId) {
    state.isLoading = true
    state.error = null

    try {
      const { data } = await api.get(`tv/${tvShowId}`, {
        params: {
          language: 'pt-BR',
          append_to_response: 'credits',
        },
      })
      state.currentTVShow = data
    } catch (err) {
      state.error = err?.message || 'Erro ao carregar detalhes da série.'
      state.currentTVShow = null
    } finally {
      state.isLoading = false
    }
  }

  return {
    tvShows,
    currentTVShow,
    isLoading,
    error,
    fetchByGenre,
    fetchPopular,
    getTvDetail,
  }
})
