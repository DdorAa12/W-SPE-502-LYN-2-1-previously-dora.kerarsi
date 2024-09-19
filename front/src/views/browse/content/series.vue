<template>
    <div class="text-white pt-24 px-8 flex flex-col gap-16">
        <div>
            FILTER
        </div>

        <div class="flex gap-4 mt-4">
            <template
                    v-for='(serie, key) in seriesLists'
                    :key="key"
            >
                <SerieCard :serieData="serie" />
            </template>
        </div>
    </div>
</template>

<script setup>
import {seriesService} from "@/_service/betaseries/series.service.js";
import SerieCard from "@/views/browse/components/serieCard.vue";
import {ref} from "vue";

const seriesLists = ref()

const loadSeries = async () => {
    const seriesData = await seriesService.getAllSeries()
    seriesLists.value = seriesData.shows.map(serie => ({
        ...serie,
        icon: 'fa-check'
    }));
};

loadSeries();
</script>

<style scoped>

</style>