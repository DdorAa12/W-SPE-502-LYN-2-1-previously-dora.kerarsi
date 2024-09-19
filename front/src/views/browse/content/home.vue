<template>
    <div class="main-container">
        <header class="header">
            <div class="header-video">
                <div style="width: 100%; height: 100%; overflow: hidden;">
                    <img :src="this.headerSeries?.images.show" class="w-full h-full object-cover" />
                </div>
            </div>

            <div class="text-white absolute bottom-72 w-[30%] left-12 text-left">
                <h1 class="text-4xl">{{ this.headerSeries?.title }}</h1>
                <p class="text-lg">{{ this.headerSeries?.description }}</p>
            </div>

            <div
                class="absolute bottom-0 h-72 w-full bg-gradient-to-b from-transparent via-semi-transparent-gray to-dark-gray">
            </div>
        </header>

        <div class="moviesList">
            <div class="rawList">
                <h1>Tendances actuelles</h1>
                <div class="SliderBox flex overflow-x-auto">
                    <template v-for='(serie, key) in trendsSeries' :key="key">
                        <div class="box relative inline-block">
                            <img :src="serie.poster" alt="Pas d'Image" class="w-full h-auto rounded">
                            <button class="absolute top-2 left-2 bg-white-500 text-white py-2 px-4 rounded shadow">
                                <font-awesome-icon :icon="serie.icon" @click="toggleIcon(key)" />
                            </button>
                        </div>
                    </template>
                </div>
            </div>
        </div>
    </div>
</template>


<script>
import { seriesService } from "@/_service/betaseries/series.service.js";
import '@fortawesome/fontawesome-free/css/all.css'

export default {
    data: function () {
        return {
            headerSeries: null,
            trendsSeries: []
        }
    },
    async mounted() {
        const seriesData = await seriesService.getSeries();
        const trendsData = await seriesService.getTrendsSeries();
        const userDataString = localStorage.getItem('userData');
        const userData = JSON.parse(userDataString);
        const token = userData.token;
        this.headerSeries = seriesData.shows[0];
        this.trendsSeries = trendsData.shows.map(serie => ({
            ...serie,
            icon: 'fa-check'

        }));

    },
    methods: {
        async toggleIcon(index) {
            console.log('serie ID', this.trendsSeries[index].id)
            const userDataString = localStorage.getItem('userData');
            const userData = JSON.parse(userDataString);
            const token = userData.token;
            console.log('user Tocken ', token)
            const serie = this.trendsSeries[index];
            if (serie.icon === 'fa-plus') {
                const addServices = await seriesService.addSeriesToMember(this.trendsSeries[index].id, token)
                console.log('verif add services', addServices)
                serie.icon = 'fa-check';
            } else {
                const delSeriesToMember = seriesService.delSeriesToMember(this.trendsSeries[index].id, token)
                serie.icon = 'fa-plus';
            }
        }
    },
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
</script>


<style lang="scss">
.main-container {

    .header {
        background-color: rgb(20, 20, 20);
        position: relative;
        padding-top: 56.25%;

        .header-video {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
        }

    }


    .moviesList {
        color: #fff;

        .rawList {
            padding-bottom: 4rem;
            padding-left: 4rem;

            position: relative;

            h1 {
                font-family: "Gotham-Blod";
                position: relative;
                font-weight: 500;
                font-size: 1.3vw;
            }


            .SliderBox {
                display: flex;
                align-items: center;

                margin-top: 1vw;
                width: 100%;

                .box {
                    padding-right: 0.5vw;

                    img {
                        width: 15vw;
                        cursor: pointer;
                        border-radius: 5px;
                    }
                }
            }
        }
    }
}
</style>