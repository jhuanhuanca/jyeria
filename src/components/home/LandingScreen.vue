<script setup>
import { ref } from 'vue'
import HeroCarousel from './HeroCarousel.vue'
import AppNavbar from '../layout/AppNavbar.vue'

const carouselProgress = ref(0)
</script>

<template>
  <section class="landing-screen" aria-label="Pantalla principal">
    <HeroCarousel @progress="carouselProgress = $event" />
    <AppNavbar variant="hero" :progress="carouselProgress" />
  </section>
</template>
