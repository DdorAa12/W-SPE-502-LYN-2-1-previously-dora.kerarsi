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

                <div class="flex gap-4 mt-4 max-w-full overflow-scroll">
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


                <div class="flex gap-4 mt-4 max-w-full overflow-scroll">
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
import '@fortawesome/fontawesome-free/css/all.css'

export default {
    components: {SerieCard},
    data: function () {
        return {
            headerSeries: null,
            trendsSeries: [],
            recSeries: null
        }
    },
    async mounted() {
        const seriesData = await seriesService.getSeries();
        const trendsData = await seriesService.getTrendsSeries();
        const recData = await seriesService.getRecSeries()
        
        const userDataString = localStorage.getItem('userData');
        const userData = JSON.parse(userDataString);
        const token = userData.token;
        
        this.headerSeries = seriesData.shows[0];
        this.trendsSeries = trendsData.shows.map(serie => ({
            ...serie,
            icon: 'fa-plus'

        }));
        this.recSeries = recData.shows

    },
    methods: {
        async getIcon() {
            try {
                //const response = await seriesService.addSeriesToMember(serie.id, token);
                //console.log('Response:', response);

                if (1) {
                    console.log('Error code:', response.errors[0].code);
                    alert('La série est déjà ajoutée à votre compte.');
                    return 'fa-check';
                } else {
                    console.log('No errors, returning fa-plus');
                    return 'fa-plus';  // Vérifiez si la classe fa-plus est appliquée
                }
            } catch (error) {
                console.error('Error:', error);
                return 'fa-plus';  // En cas d'erreur, retournez une valeur par défaut
            }
         }
    }
}
</script>
