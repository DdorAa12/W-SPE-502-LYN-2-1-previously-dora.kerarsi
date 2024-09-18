<template>
    <div class="favlist-container">

        <header class="favlist-header">
            Ma liste
        </header>

        <div class="moviesFavList">
            <div class="SliderFavList">
                <template
                    v-for='(elem, key) in GetMoviesList'
                    :key="key"
                >
                    <div class="box-fav">
                        <img :src="elem.img">
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
    computed: {
        ...mapGetters(['Profiles', 'Movies', 'ActualProfile']),
        GetMoviesList() {
            var MoviesProfList = []
            this.Profiles.forEach((value) => {
                if (value.id == this.ActualProfile) {
                    value.myList.forEach((_value) => {
                        MoviesProfList.push(_value)
                    })
                }
            })

            var ListForProfile = []
            this.Movies['List'].forEach((value) => {
                MoviesProfList.forEach((_value) => {
                    if (value.id == _value) {
                        ListForProfile.push(value)
                    }
                })
            })

            return ListForProfile
        }
    }
}
</script>

<style lang="scss">

.favlist-container {
    .favlist-header {
        color: white;
        font-weight: bold;
        font-size: 1.8vw;

        padding-left: 3vw;
        padding-top: 5vw;
    }

    .moviesFavList {
        margin-top: 2vw;
        .SliderFavList {
            position: relative;
            max-width: 94%;
            margin: 0 auto;

            display: grid;
            gap: 1rem;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr) );

            max-height: 100%;

            .box-fav {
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

</style>
