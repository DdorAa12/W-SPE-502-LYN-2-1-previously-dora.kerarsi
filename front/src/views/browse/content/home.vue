<template>
    <div>
        <header class="relative bg-[rgb(20,20,20)] pt-[55%]">
            <div class="absolute top-0 left-0 w-full h-full">
                <div style="width: 100%; height: 100%; overflow: hidden;">
                    <img :src="this.headerSeries?.images.show" class="w-full h-full object-cover" />
                </div>
            </div>

            <div class="text-white absolute bottom-56 w-[40%] left-12 text-left font-GothamBlod">
                <h1 class="text-3xl" >{{ this.headerSeries?.title }}</h1>

                <p class="text-gray-300 text-xs break-words line-clamp-4">{{ this.headerSeries?.description }}</p>
            </div>

            <div class="absolute bottom-0 h-72 w-full bg-gradient-to-b from-transparent via-semi-transparent-gray to-dark-gray"></div>
        </header>

        <div class="px-8 text-white flex flex-col gap-12">
            <div>
                <h1>Tendances actuelles</h1>

                <div class="flex gap-4 mt-4">
                    <template
                        v-for='(serie, key) in this.trendsSeries'
                        :key="key"
                    >
                        <SerieCard :serieData="serie" />
                    </template>
                </div>
            </div>

            <div v-if="this.recSeries">
                <h1>Films français</h1>


                <div class="flex gap-4 mt-4">
                    <template
                        v-for='(serie, key) in this.recData'
                        :key="key"
                    >
                        <SerieCard :serieData="serie" />
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import {seriesService} from "@/_service/betaseries/series.service.js";
import SerieCard from "../components/serieCard.vue";

export default {
    components: {SerieCard},
    data: function () {
        return {
            headerSeries: null,
            trendsSeries: null,
            recSeries: null
        }
    },
    async mounted() {
        const seriesData = await seriesService.getSeries()
        const trendsData = await seriesService.getTrendsSeries()
        const recData = await seriesService.getRecSeries()

        this.headerSeries = seriesData.shows[0]
        this.trendsSeries = trendsData.shows
        this.recSeries = recData.shows
    }
}

</script>