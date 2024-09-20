<template>
    <div class="w-64 hover:scale-110 hover:z-50 group duration-500 relative">
        <img class="w-full h-full object-cover" :src="props.serieData.images.poster">

        <div class="absolute top-0 w-full flex justify-between px-2 py-2 h-9">
            <font-awesome-icon class="cursor-pointer" :icon="props.serieData.icon" @click="handleLikeSerie(key)" />
            <IconArrowDown class="h-full cursor-pointer" :color="'white'" @click="handleDetailSerie()" />
        </div>
    </div>
    <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-gray-900 bg-opacity-50">
        <popUp @close="isModalOpen = false" :isModalOpen="isModalOpen" :serieData="props.serieData" />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import IconArrowDown from "@/views/browse/components/icon/IconArrowDown.vue";
import { seriesService } from "@/_service/betaseries/series.service.js";
import popUp from "../components/pop_upDetails.vue";

const props = defineProps(['serieData']);
const isModalOpen = ref(false);

const handleLikeSerie = async () => {
    const token = JSON.parse(localStorage.getItem('userData')).token;
    const serie = props.serieData;

    if (serie.icon === 'fa-plus') {
        const addServices = await seriesService.addSeriesToMember(props.serieData.id, token);
        console.log('verif add services', addServices);
        serie.icon = 'fa-check';
    } else {
        const delSeriesToMember = await seriesService.delSeriesToMember(props.serieData.id, token);
        serie.icon = 'fa-plus';
    }
}

const handleDetailSerie = () => {
    console.log('DETAILS');
    isModalOpen.value = true;
    console.log(isModalOpen.value);
}
</script>
