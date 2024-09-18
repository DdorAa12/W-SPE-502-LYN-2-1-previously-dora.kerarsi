<template>
  <NavBar/>

  <router-view/>

  <FooterBar/>
</template>

<script>
import NavBar from '@/components/browse/navbar.vue'
import FooterBar from '@/components/browse/footer.vue'

export default {
  name: 'BrowseLayout',
  components: {
    NavBar,
    FooterBar
  }
}
</script>

<style>
</style>
