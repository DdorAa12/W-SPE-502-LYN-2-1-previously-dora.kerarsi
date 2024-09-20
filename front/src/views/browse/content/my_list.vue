<template>
    <div class="text-white pt-12 px-8 flex flex-col gap-16">
        <div>
            <h1>Ma liste</h1>

            <div class="flex gap-4 mt-4">
                <template
                        v-for='(serie, key) in seriesFavLists'
                        :key="key"
                >
                    <SerieCard :serieData="serie" />
                </template>
            </div>
        </div>
    </div>
</template>

<script setup>
import {seriesService} from "@/_service/betaseries/series.service.js";
import SerieCard from "@/views/browse/components/serieCard.vue";
import {ref} from "vue";

const userId = JSON.parse(localStorage.getItem('userData')).user.id;
const seriesFavLists = ref([]);

const loadFriends = async () => {
    const seriesLists = await seriesService.getSeriesFavById(userId)
    seriesFavLists.value = seriesLists.shows
};

loadFriends();
</script>
