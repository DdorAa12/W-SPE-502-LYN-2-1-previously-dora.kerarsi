<template>
    <div v-if="isModalOpen" class="fixed z-10 inset-0 overflow-y-auto">
        <div class="flex items-center justify-center min-h-screen">
            <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>

            <div
                class="bg-gray-800 text-white rounded-2xl overflow-hidden shadow-xl transform transition-all max-w-2xl w-full">
                <div class="px-4 pt-5 pb-2 sm:p-6 sm:pb-4 overflow-y-auto">
                    <div class="space-y-4">
                        <transition name="slide" mode="out-in">
                            <!-- Détails de la série -->
                            <template v-if="currentView === 'details'">
                                <div class="space-y-4">
                                    <div class="bg-gray-500 p-4 rounded-lg w-full text-center bg-red-900">
                                        <em>{{ props.serieData.title }}</em>
                                    </div>
                                    <div class="flex flex-wrap gap-4">
                                        <div v-for="(label, genre) in props.serieData.genres" :key="genre"
                                            class="bg-gray-400 p-4 rounded-lg flex-1 min-w-[150px]">
                                            {{ label }}
                                        </div>
                                    </div>

                                    <div class="bg-gray-500 p-4 rounded-lg w-full flex justify-between items-center">
                                        <span class="font-semibold">Note : {{ props.serieData.notes.total }}</span>
                                        <span class="font-semibold">Rating : {{ props.serieData.rating }}</span>
                                    </div>

                                    <div class="bg-gray-400 p-4 rounded-lg w-full">
                                        <strong>Résumé :</strong> {{ props.serieData.description }}
                                    </div>

                                    <div class="bg-gray-500 p-4 rounded-lg w-full flex justify-between items-center">
                                        <span class="text-center">
                                            {{ props.serieData.seasons }} saisons pour {{ props.serieData.episodes }}
                                            épisodes
                                        </span>
                                        <font-awesome-icon icon="fa-solid fa-play" style="color: #c01c28;"
                                            class="transition duration-200 hover:scale-150 hover:text-red-600"
                                            @click="handleEpisode()" />
                                    </div>
                                </div>
                            </template>

                            <template v-else-if="currentView === 'episodes'">
                                <div>
                                    <div id="accordion-color" data-accordion="collapse"
                                        data-active-classes="bg-blue-100 dark:bg-gray-800 text-blue-600 dark:text-white"
                                        v-for="(season, key) in props.serieData.seasons_details" :key="key">
                                        <h2 :id="'accordion-color-heading-' + (key + 1)">
                                            <button type="button"
                                                class="flex items-center justify-between w-full p-5 font-medium rtl:text-right text-gray-500 border border-b-0 border-gray-200 rounded-t-xl focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-800 dark:border-gray-700 dark:text-gray-400 hover:bg-blue-100 dark:hover:bg-gray-800 gap-3"
                                                :data-accordion-target="'#accordion-color-body-' + (key + 1)"
                                                :aria-expanded="season.isOpen"
                                                :aria-controls="'accordion-color-body-' + (key + 1)"
                                                @click="season.isOpen = !season.isOpen">
                                                <span>Saison {{ key + 1 }}</span>
                                                <svg data-accordion-icon class="w-3 h-3 rotate-180 shrink-0"
                                                    :class="{ 'rotate-0': !season.isOpen }" aria-hidden="false"
                                                    xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
                                                    <path stroke="currentColor" stroke-linecap="round"
                                                        stroke-linejoin="round" stroke-width="2" d="M9 5 5 1 1 5" />
                                                </svg>
                                            </button>
                                        </h2>
                                        <div :id="'accordion-color-body-' + (key + 1)"
                                            :class="{ 'hidden': !season.isOpen }"
                                            :aria-labelledby="'accordion-color-heading-' + (key + 1)">
                                            <div
                                                class="p-5 border border-b-0 border-gray-200 dark:border-gray-700 dark:bg-gray-900">
                                                <div v-for="(episode, key) in season.fetch_episode" :key="key"
                                                    class="mb-4 p-6 bg-gray-100 rounded-lg shadow-md dark:bg-gray-500">
                                                    <p class="text-white font-semibold">
                                                        Episode {{ key + 1 }} : {{ episode.title }}
                                                    </p>
                                                </div>


                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </template>
                        </transition>

                        <div class="px-2 sm:px-6 sm:flex sm:flex-row-reverse mr-2">
                            <button @click="emitClose"
                                class="ml-auto inline-flex justify-center rounded-md border border-transparent px-4 py-2 bg-red-900 text-base font-medium text-white hover:bg-red-700 sm:w-auto sm:text-sm">
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { defineProps, defineEmits, ref } from 'vue';
import { seriesService } from "@/_service/betaseries/series.service.js";
const props = defineProps(['isModalOpen', 'serieData']);
console.log(props.serieData)
const emit = defineEmits(['close']);
const currentView = ref('details');
const userDataString = localStorage.getItem('userData');
const userData = JSON.parse(userDataString);
const token = userData.token;
props.serieData.seasons_details.forEach(async (season, key) => {
    const epidosesLists = await episodesFetch(props.serieData.id, key + 1)
    console.log('HERE', epidosesLists)
    season.fetch_episode = epidosesLists
    season.isOpen = false;
});

function emitClose() {
    emit('close');
}

function handleEpisode() {
    currentView.value = currentView.value === 'details' ? 'episodes' : 'details';
}

async function episodesFetch(idShow, idS) {
    const episode = await seriesService.getEpisodes(idShow, idS)
    console.log('epidose ', episode, idShow)
    return episode.episodes;

}
</script>

<style>
.slide-enter-active,
.slide-leave-active {
    transition: transform 0.5s ease, opacity 0.5s ease;
}

.slide-enter,
.slide-leave-to {
    transform: translateY(-20px);
    opacity: 0;
}
</style>