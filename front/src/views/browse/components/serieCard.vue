<template>
    <div class="w-full hover:scale-125 group duration-500 relative">
        <img class="w-full h-full object-cover" :src="props.serieData.images.poster">

        <div class="absolute top-0 w-full flex justify-between px-2 py-2 h-9">
            <font-awesome-icon :icon="props.serieData.icon" @click="handleLikeSerie(key)" />
            <IconArrowDown class="h-full cursor-pointer" :color="'white'" @click="handleDetailSerie()" />
        </div>
    </div>
</template>

<script setup>
import IconAdd from "@/views/browse/components/icon/IconAdd.vue";
import IconArrowDown from "@/views/browse/components/icon/IconArrowDown.vue";
import {seriesService} from "@/_service/betaseries/series.service.js";

const props = defineProps(['serieData'])

const handleLikeSerie = async () => {
    const token = JSON.parse(localStorage.getItem('userData')).token;
    const serie = props.serieData;

    if (serie.icon === 'fa-plus') {
        const addServices = await seriesService.addSeriesToMember(props.serieData.id, token)
        console.log('verif add services', addServices)
        serie.icon = 'fa-check';
    } else {
        const delSeriesToMember = seriesService.delSeriesToMember(props.serieData.id, token)
        serie.icon = 'fa-plus';
    }
}

const handleDetailSerie = () => {
    console.log('DETAILS')
}

</script>