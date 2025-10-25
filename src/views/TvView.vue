<script setup>
import { onMounted } from 'vue';
import router from '@/router';
import Loading from 'vue-loading-overlay';
import { formatDate } from '@/utils/formatDate';
import { useGenreStore } from '@/stores/genre';
import { useTVStore } from '@/stores/tv';
import { storeToRefs } from 'pinia';

const genreStore = useGenreStore();
const tvStore = useTVStore();

const { isLoading, tvShows, error } = storeToRefs(tvStore);

async function selectGenre(genreId) {
    await tvStore.fetchByGenre(genreId);
}

function openTv(tvId) {
    router.push({ name: 'TvDetails', params: { tvId } });
}

onMounted(async () => {
    await genreStore.getAllGenres('tv');
    if (genreStore.genres.length) {
        await tvStore.fetchByGenre(genreStore.genres[0].id);
    } else {
        await tvStore.fetchPopular();
    }
});
</script>
<template>
    <h1>Séries</h1>
    <ul class="genre-list">
        <li v-for="genre in genreStore.genres" :key="genre.id" @click="selectGenre(genre.id)" class="genre-item"
            :class="{ active: genre.id === genreStore.currentGenreId }">
            {{ genre.name }}
        </li>
    </ul>
    <p v-if="error" class="error">{{ error }}</p>
    <div class="movie-list">
        <div v-for="tv in tvShows" :key="tv.id" class="movie-card">
            <img :src="`https://image.tmdb.org/t/p/w500${tv.poster_path}`" :alt="tv.name" @click="openTv(tv.id)" />
            <div class="movie-details">
                <p class="movie-title">{{ tv.name }}</p>
                <p class="movie-release-date">{{ formatDate(tv.first_air_date) }}</p>
                <p class="movie-genres">
                    <span v-for="genre_id in tv.genre_ids" :key="genre_id" @click="selectGenre(genre_id)"
                        :class="{ active: genre_id === genreStore.currentGenreId }">
                        {{ genreStore.getGenreName(genre_id) }}
                    </span>
                </p>
            </div>
        </div>
    </div>
    <loading v-model:active="isLoading" is-full-page />
</template>
<style scoped>
.genre-list {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 2rem;
    list-style: none;
    margin-bottom: 2rem;
}

.genre-item {
    background-color: #5d6424;
    border-radius: 1rem;
    padding: 0.5rem 1rem;
    align-self: center;
    color: #fff;
    display: flex;
    justify-content: center;
}

.genre-item:hover {
    cursor: pointer;
    background-color: #7d8a2e;
    box-shadow: 0 0 0.5rem #5d6424;
}

.movie-list {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 1rem;
}

.movie-card {
    width: 15rem;
    height: 30rem;
    border-radius: 0.5rem;
    overflow: hidden;
    box-shadow: 0 0 0.5rem #000;
}

.movie-card img {
    width: 100%;
    height: 20rem;
    border-radius: 0.5rem;
    box-shadow: 0 0 0.5rem #000;
}

.movie-details {
    padding: 0 0.5rem;
}

.movie-title {
    font-size: 1.1rem;
    font-weight: bold;
    line-height: 1.3rem;
    height: 3.2rem;
}

.movie-genres {
    display: flex;
    margin-top: 8px;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: center;
    gap: 0.2rem;
}

.movie-genres span {
    background-color: #748708;
    border-radius: 0.5rem;
    padding: 0.2rem 0.5rem;
    color: #fff;
    font-size: 0.8rem;
    font-weight: bold;
}

.movie-genres span:hover {
    cursor: pointer;
    background-color: #455a08;
    box-shadow: 0 0 0.5rem #748708;
}

.active {
    background-color: #67b086;
    font-weight: bolder;
}

.movie-genres span.active {
    background-color: #abc322;
    color: #000;
    font-weight: bolder;
}

.error {
    color: #ff4d4f;
    text-align: center;
    margin-bottom: 1.5rem;
}
</style>