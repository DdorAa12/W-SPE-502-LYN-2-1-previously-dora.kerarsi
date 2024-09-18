<template>
  <router-view/>
</template>

<script setup>
import './BaseStyle.scss'

import { authService } from "@/_service/betaseries/auth.service.js";

authService.login()
</script>

<style>
#app {
  height: 100%;
  width: 100%;
}
</style>
