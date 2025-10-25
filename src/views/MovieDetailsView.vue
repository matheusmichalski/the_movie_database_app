<script setup>
import { defineProps, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import Loading from 'vue-loading-overlay';
import { useMovieStore } from '@/stores/movie';

const movieStore = useMovieStore();
const { currentMovie, isLoading, error } = storeToRefs(movieStore);

const props = defineProps({
    movieId: {
        type: [Number, String],
        required: true,
    },
});

async function loadMovieDetails(id) {
    const numericId = Number(id);
    if (Number.isNaN(numericId)) {
        return;
    }
    await movieStore.getMovieDetail(numericId);
}

onMounted(() => {
    loadMovieDetails(props.movieId);
});

</script>

<template>
    <section v-if="currentMovie" class="main">
        <div class="content">
            <img :src="`https://image.tmdb.org/t/p/w185${currentMovie.poster_path}`" :alt="currentMovie.title" />

            <div class="details">
                <h1>Filme: {{ currentMovie.title }}</h1>
                <p v-if="currentMovie.tagline">{{ currentMovie.tagline }}</p>
                <p>{{ currentMovie.overview }}</p>
                <p v-if="currentMovie.budget">Orçamento: ${{ currentMovie.budget }}</p>
                <p>Avaliação: {{ currentMovie.vote_average }}</p>
            </div>
        </div>

        <div v-if="currentMovie.production_companies?.length">
            <p>Produtoras</p>
            <div class="companies">
                <template v-for="company in currentMovie.production_companies" :key="company.id">
                    <img v-if="company.logo_path" :src="`https://image.tmdb.org/t/p/w92${company.logo_path}`"
                        :alt="company.name" />
                    <p v-else>{{ company.name }}</p>
                </template>
            </div>
        </div>
    </section>

    <p v-else-if="!isLoading">Filme não encontrado.</p>
    <p v-if="error" class="error">{{ error }}</p>
    <Loading v-model:active="isLoading" is-full-page />
</template>

<style scoped>
.companies {
    display: flex;
    flex-direction: row;
    column-gap: 3rem;
    align-items: center;
    margin-bottom: 2rem;
}

.error {
    color: #ff4d4f;
    text-align: center;
    margin-top: 1.5rem;
}
</style>