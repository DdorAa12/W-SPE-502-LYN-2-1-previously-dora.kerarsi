<template>
    <div class="main-container">
        <header class="header">
            <div class="header-video">
                <div style="width: 100%; height: 100%; overflow: hidden;">
                    <img :src="this.headerSeries?.images.show" class="w-full h-full object-cover" />
                    <!--iframe src="https://player.vimeo.com/video/384025132?h=060a4e3e2a&amp;title=0&amp;byline=0&amp;portrait=0&amp;playsinline=0&amp;muted=1&amp;autoplay=1&amp;autopause=0&amp;controls=0&amp;loop=1&amp;app_id=122963" width="426" height="240" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen="" data-ready="true" style="width: 100%; height: 100%;"></iframe-->
                </div>
            </div>

            <div class="text-white absolute bottom-72 w-[30%] left-12 text-left font-GothamBlod">
                <h1 class="text-4xl" >{{ this.headerSeries?.title }}</h1>

                <p class="text-lg">{{ this.headerSeries?.description }}</p>
            </div>


            <div class="absolute bottom-0 h-72 w-full bg-gradient-to-b from-transparent via-semi-transparent-gray to-dark-gray"></div>
        </header>

        <div class="moviesList">
            <div class="rawList">
                <h1>Tendances actuelles</h1>

                <div class="SliderBox">
                    <template
                        v-for='(serie, key) in this.trendsSeries'
                        :key="key"
                    >
                        <div class="box">
                            <img class="" :src="serie.poster">
                        </div>
                    </template>
                </div>
            </div>
            <div class="rawList">
                <h1>Films français</h1>
            </div>
        </div>
    </div>
</template>

<script>
import {seriesService} from "@/_service/betaseries/series.service.js";

export default {
    data: function () {
        return {
            headerSeries: null,
            trendsSeries: null
        }
    },
    async mounted() {
        const seriesData = await seriesService.getSeries()
        const trendsData = await seriesService.getTrendsSeries()

        this.headerSeries = seriesData.shows[0]
        this.trendsSeries = trendsData.shows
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