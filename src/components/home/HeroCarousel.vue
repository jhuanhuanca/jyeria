<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue'
import { RouterLink } from 'vue-router'

const emit = defineEmits(['progress'])

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80',
    subtitle: 'Bienvenida a',
    title: 'Jyerias',
    mono: 'Joyería Fina | Diseño Exclusivo',
    cta: 'Ver Colecciones',
    ctaTo: '/colecciones',
  },
  {
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1920&q=80',
    subtitle: 'Descubre',
    title: 'Anillos de Compromiso',
    mono: 'Oro 18K | Diamantes Certificados',
    cta: 'Explorar Anillos',
    ctaTo: '/colecciones',
  },
  {
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1920&q=80',
    subtitle: 'Colección',
    title: 'Eterna Elegancia',
    mono: 'Collares · Pulseras · Aretes',
    cta: 'Agendar Cita',
    ctaTo: '/contacto',
  },
  {
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1920&q=80',
    subtitle: 'Artesanía',
    title: 'Hecho a Mano',
    mono: 'Tradición · Innovación · Lujo',
    cta: 'Conócenos',
    ctaTo: '/nosotros',
  },
]

const currentIndex = ref(0)
const progress = ref(0)
const isPaused = ref(false)
const DURATION = 6000
let progressId = null
let startTime = 0

const currentSlide = computed(() => slides[currentIndex.value])
const slideCount = slides.length

watch(progress, (val) => emit('progress', val), { immediate: true })

const goTo = (index) => {
  currentIndex.value = (index + slides.length) % slides.length
  resetTimer()
}

const next = () => goTo(currentIndex.value + 1)
const prev = () => goTo(currentIndex.value - 1)

const resetTimer = () => {
  progress.value = 0
  startTime = Date.now()
}

const tick = () => {
  if (isPaused.value) {
    startTime = Date.now() - (progress.value / 100) * DURATION
    return
  }
  const elapsed = Date.now() - startTime
  progress.value = Math.min((elapsed / DURATION) * 100, 100)
  if (progress.value >= 100) {
    next()
    resetTimer()
  }
}

onMounted(() => {
  resetTimer()
  progressId = setInterval(tick, 50)
})

onUnmounted(() => {
  clearInterval(progressId)
})
</script>

<template>
  <header class="header header--landing" id="home">
    <div
      class="hero-carousel"
      @mouseenter="isPaused = true"
      @mouseleave="isPaused = false"
    >
      <Transition name="hero-slide" mode="out-in">
        <div
          :key="currentIndex"
          class="hero-slide hero-ken-burns"
          :style="{ backgroundImage: `url(${currentSlide.image})` }"
        />
      </Transition>
    </div>

    <div class="container header-inner">
      <ul class="social-icons social-icons--hero">
        <li class="social-item">
          <a class="social-link text-light" href="#" aria-label="Facebook"><i class="ti-facebook"></i></a>
        </li>
        <li class="social-item">
          <a class="social-link text-light" href="#" aria-label="Instagram"><i class="ti-instagram"></i></a>
        </li>
        <li class="social-item">
          <a class="social-link text-light" href="#" aria-label="Pinterest"><i class="ti-pinterest"></i></a>
        </li>
        <li class="social-item">
          <a class="social-link text-light" href="#" aria-label="WhatsApp"><i class="ti-mobile"></i></a>
        </li>
      </ul>

      <Transition name="hero-content" mode="out-in">
        <div :key="currentIndex" class="header-content">
          <div class="hero-ornament" aria-hidden="true">
            <span
              v-for="n in slideCount"
              :key="n"
              class="hero-ornament__dot"
              :class="{ 'hero-ornament__dot--active': n - 1 === currentIndex }"
            />
          </div>
          <h4 class="header-subtitle">{{ currentSlide.subtitle }}</h4>
          <h1 class="header-title">{{ currentSlide.title }}</h1>
          <h6 class="header-mono">{{ currentSlide.mono }}</h6>
          <RouterLink :to="currentSlide.ctaTo" class="btn btn-hero-cta btn-rounded">
            {{ currentSlide.cta }}
          </RouterLink>
        </div>
      </Transition>
    </div>

    <div class="hero-controls">
      <div class="hero-controls__rings">
        <button type="button" class="hero-ring" aria-label="Anterior" @click="prev" />
        <button type="button" class="hero-ring" aria-label="Siguiente" @click="next" />
      </div>
      <ul class="hero-dots">
        <li v-for="(_, i) in slides" :key="i">
          <button
            type="button"
            :class="{ active: i === currentIndex }"
            :aria-label="`Ir a slide ${i + 1}`"
            @click="goTo(i)"
          />
        </li>
      </ul>
    </div>
  </header>
</template>

<style scoped>
.header-content .header-subtitle,
.header-content .header-title,
.header-content .header-mono,
.header-content .btn-hero-cta {
  animation: fadeUp 0.75s ease forwards;
  opacity: 0;
}
.header-subtitle { animation-delay: 0.1s; }
.header-title { animation-delay: 0.22s; }
.header-mono { animation-delay: 0.34s; }
.btn-hero-cta { animation-delay: 0.46s; }

.hero-ornament {
  animation: fadeUp 0.6s ease forwards;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
