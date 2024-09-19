<template>
    <div class="w-full hover:scale-125 group duration-500 relative">
        <img class="w-full h-full object-cover" :src="props.serieData.images.poster">

        <div class="absolute top-0 w-full flex justify-between px-2 py-2 h-9">
            <IconAdd class="h-full cursor-pointer" :color="'white'" @click="handleLikeSerie()" />
            <IconArrowDown class="h-full cursor-pointer" :color="'white'" @click="handleDetailSerie()" />
        </div>
    </div>
</template>

<script setup>
import IconAdd from "@/views/browse/components/icon/IconAdd.vue";
import IconArrowDown from "@/views/browse/components/icon/IconArrowDown.vue";

const props = defineProps(['serieData'])

const handleLikeSerie = () => {
    console.log('LIKE')
}

const handleDetailSerie = () => {
    console.log('DETAILS')
}
</script>