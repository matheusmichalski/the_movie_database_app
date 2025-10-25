import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useGenreStore } from './genre'
import api from '@/plugins/axios'

export const useMovieStore = defineStore('movie', () => {
  const genreStore = useGenreStore()

  const movies = ref([])
  const currentMovie = ref(null)
  const isLoading = ref(false)
  const error = ref(null)

  const hasMovies = computed(() => movies.value.length > 0)

  async function fetchByGenre(genreId) {
    genreStore.setCurrentGenreId(genreId)
    isLoading.value = true
    error.value = null

    try {
      const { data } = await api.get('discover/movie', {
        params: {
          with_genres: genreId,
          language: 'pt-BR',
        },
      })
      movies.value = data.results
    } catch (err) {
      error.value = err?.message || 'Erro ao carregar filmes.'
      movies.value = []
    } finally {
      isLoading.value = false
    }
  }

  async function getMovieDetail(movieId) {
    isLoading.value = true
    error.value = null

    try {
      const { data } = await api.get(`movie/${movieId}`)
      currentMovie.value = data
    } catch (err) {
      error.value = err?.message || 'Erro ao carregar detalhes do filme.'
      currentMovie.value = null
    } finally {
      isLoading.value = false
    }
  }

  return {
    movies,
    currentMovie,
    isLoading,
    error,
    hasMovies,
    fetchByGenre,
    getMovieDetail,
  }
})
