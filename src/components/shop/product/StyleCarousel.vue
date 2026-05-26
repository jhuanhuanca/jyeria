<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const activeTab = defineModel('activeTab', { type: String, default: 'estilo' })

defineProps({
  styles: { type: Array, required: true },
})

const emit = defineEmits(['select-style'])

const trackRef = ref(null)
const activeDot = ref(0)

const scrollTrack = (direction) => {
  if (!trackRef.value) return
  const amount = trackRef.value.clientWidth * 0.6
  trackRef.value.scrollBy({ left: direction * amount, behavior: 'smooth' })
}

const onScroll = () => {
  if (!trackRef.value) return
  const { scrollLeft, clientWidth } = trackRef.value
  activeDot.value = Math.round(scrollLeft / (clientWidth * 0.5))
}

onMounted(() => trackRef.value?.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => trackRef.value?.removeEventListener('scroll', onScroll))
</script>

<template>
  <section class="pd-styles">
    <div class="pd-tabs">
      <button
        type="button"
        class="pd-tabs__item"
        :class="{ 'pd-tabs__item--active': activeTab === 'estilo' }"
        @click="activeTab = 'estilo'"
      >
        Selecciona estilo
      </button>
      <button
        type="button"
        class="pd-tabs__item"
        :class="{ 'pd-tabs__item--active': activeTab === 'categorias' }"
        @click="activeTab = 'categorias'"
      >
        Más categorías
      </button>
    </div>

    <div v-show="activeTab === 'estilo'" class="pd-carousel-wrap">
      <button type="button" class="pd-carousel__arrow pd-carousel__arrow--prev" aria-label="Anterior" @click="scrollTrack(-1)">
        <i class="ti-angle-left"></i>
      </button>

      <div ref="trackRef" class="pd-carousel__track">
        <button
          v-for="style in styles"
          :key="style.id"
          type="button"
          class="pd-carousel__item"
          @click="emit('select-style', style)"
        >
          <div class="pd-carousel__thumb">
            <img :src="style.image" :alt="style.label" loading="lazy" />
          </div>
          <span>{{ style.label }}</span>
        </button>
      </div>

      <button type="button" class="pd-carousel__arrow pd-carousel__arrow--next" aria-label="Siguiente" @click="scrollTrack(1)">
        <i class="ti-angle-right"></i>
      </button>

      <div class="pd-carousel__dots">
        <span
          v-for="(_, i) in Math.min(styles.length, 6)"
          :key="i"
          :class="{ active: i === activeDot }"
        />
      </div>
    </div>

    <div v-show="activeTab === 'categorias'" class="pd-categories-quick">
      <router-link to="/comercio" class="pd-cat-link">Todo</router-link>
      <router-link to="/comercio?categoria=anillos" class="pd-cat-link">Anillos</router-link>
      <router-link to="/comercio?categoria=collares" class="pd-cat-link">Collares</router-link>
      <router-link to="/comercio?categoria=pulseras" class="pd-cat-link">Pulseras</router-link>
      <router-link to="/comercio?categoria=aretes" class="pd-cat-link">Aretes</router-link>
    </div>
  </section>
</template>
