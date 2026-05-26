<script setup>
import { ref } from 'vue'
import AppNavbar from '../components/layout/AppNavbar.vue'
import PageMobileHeader from '../components/layout/PageMobileHeader.vue'
import AppFooter from '../components/layout/AppFooter.vue'
import ScrollReveal from '../components/ui/ScrollReveal.vue'
import RingSizerTool from '../components/tools/RingSizerTool.vue'
import ArTryOnTool from '../components/tools/ArTryOnTool.vue'

const activeTool = ref('sizer')

const tools = [
  { id: 'sizer', label: 'Medidor', icon: 'ti-ruler-alt', component: RingSizerTool },
  { id: 'ar', label: 'Probar AR', icon: 'ti-camera', component: ArTryOnTool },
]

const articles = [
  {
    title: '¿Cuánto invertir en un anillo de compromiso?',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80',
  },
  {
    title: 'Cuidado profesional de tus joyas en casa',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80',
  },
]
</script>

<template>
  <div class="tools-page">
    <PageMobileHeader title="Herramientas" />
    <AppNavbar variant="page" />

    <header class="tools-page__header">
      <div class="container">
        <h1 class="tools-page__title">Herramientas <span class="text-danger">Jyerias</span></h1>
        <p class="tools-page__sub">
          Mide tu talla y prueba accesorios con la cámara antes de comprar.
        </p>
      </div>
    </header>

    <ScrollReveal animation="fade-up">
      <div class="tools-articles">
        <article v-for="art in articles" :key="art.title" class="tools-articles__card">
          <img :src="art.image" :alt="art.title" loading="lazy" />
          <p>{{ art.title }}</p>
        </article>
      </div>
    </ScrollReveal>

    <nav class="tools-nav" aria-label="Herramientas">
      <button
        v-for="t in tools"
        :key="t.id"
        type="button"
        class="tools-nav__btn"
        :class="{ active: activeTool === t.id }"
        @click="activeTool = t.id"
      >
        <i :class="t.icon"></i>
        <span>{{ t.label }}</span>
      </button>
    </nav>

    <main class="tools-page__main">
      <ScrollReveal :key="activeTool" animation="fade-up">
        <RingSizerTool v-if="activeTool === 'sizer'" />
        <ArTryOnTool v-else />
      </ScrollReveal>
    </main>

    <AppFooter />
  </div>
</template>
