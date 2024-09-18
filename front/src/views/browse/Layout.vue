<template>
    <NavBar />

    <router-view/>

    <FooterBar />
</template>

<script setup>
import NavBar from '@/components/browse/navbar.vue'
import FooterBar from '@/components/browse/footer.vue'
</script>
