<script setup>
import { defineProps, onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import Loading from 'vue-loading-overlay';
import { useTVStore } from '@/stores/tv';

const tvStore = useTVStore();

const { currentTVShow, isLoading, error } = storeToRefs(tvStore);

const props = defineProps({
    tvId: {
        type: [Number, String],
        required: true,
    },
});

async function loadTvDetails(id) {
    const numericId = Number(id);
    if (Number.isNaN(numericId)) {
        return;
    }
    await tvStore.getTvDetail(numericId);
}

onMounted(() => {
    loadTvDetails(props.tvId);
});

</script>

<template>
    <section v-if="currentTVShow" class="main">
        <div class="content">
            <img :src="`https://image.tmdb.org/t/p/w185${currentTVShow.poster_path}`" :alt="currentTVShow.name" />

            <div class="details">
                <h1>Série: {{ currentTVShow.name }}</h1>
                <p v-if="currentTVShow.tagline">{{ currentTVShow.tagline }}</p>
                <p>{{ currentTVShow.overview }}</p>
                <p v-if="currentTVShow.number_of_seasons">Temporadas: {{ currentTVShow.number_of_seasons }}</p>
                <p v-if="currentTVShow.episode_run_time?.length">
                    Duração média: {{ currentTVShow.episode_run_time[0] }} min
                </p>
                <p>Avaliação: {{ currentTVShow.vote_average }}</p>
            </div>
        </div>

        <div v-if="currentTVShow.production_companies?.length">
            <p>Produtoras</p>
            <div class="companies">
                <template v-for="company in currentTVShow.production_companies" :key="company.id">
                    <img v-if="company.logo_path" :src="`https://image.tmdb.org/t/p/w92${company.logo_path}`"
                        :alt="company.name" />
                    <p v-else>{{ company.name }}</p>
                </template>
            </div>
        </div>
    </section>

    <p v-else-if="!isLoading">Série não encontrada.</p>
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