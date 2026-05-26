<script setup>
import { ref } from 'vue'
import { useCart } from '../../composables/useCart'

const emit = defineEmits(['toggle-menu', 'toggle-search'])

const { count, toggleCart } = useCart()
const searchOpen = ref(false)
const searchQuery = ref('')

defineProps({
  showMobileMenu: {
    type: Boolean,
    default: false,
  },
})

const emitSearch = () => {
  emit('toggle-search', searchQuery.value)
}
</script>

<template>
  <header class="shop-header">
    <div class="shop-header__bar">
      <button
        type="button"
        class="shop-header__icon-btn shop-header__menu"
        aria-label="Menú"
        @click="$emit('toggle-menu')"
      >
        <i class="ti-menu"></i>
      </button>

      <router-link to="/" class="shop-header__brand">
        <span class="shop-header__logo">Jyerias</span>
        <span class="shop-header__tagline">Bogotá, Colombia</span>
      </router-link>

      <div class="shop-header__actions">
        <button
          type="button"
          class="shop-header__icon-btn"
          aria-label="Buscar"
          @click="searchOpen = !searchOpen"
        >
          <i class="ti-search"></i>
        </button>
        <button
          type="button"
          class="shop-header__icon-btn shop-header__cart"
          aria-label="Carrito"
          @click="toggleCart"
        >
          <i class="ti-bag"></i>
          <span v-if="count" class="shop-header__cart-badge">{{ count > 99 ? '99+' : count }}</span>
        </button>
      </div>
    </div>

    <Transition name="search-slide">
      <div v-if="searchOpen" class="shop-header__search">
        <i class="ti-search"></i>
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Buscar joyas..."
          @input="emitSearch"
        />
        <button type="button" aria-label="Cerrar búsqueda" @click="searchOpen = false">
          <i class="ti-close"></i>
        </button>
      </div>
    </Transition>

    <nav class="shop-header__nav hide-mobile">
      <router-link
        to="/comercio"
        class="shop-header__nav-link"
        active-class="shop-header__nav-link--active"
      >
        Comercio
      </router-link>
      <router-link
        to="/nosotros"
        class="shop-header__nav-link"
        active-class="shop-header__nav-link--active"
      >
        Nuestra historia
      </router-link>
      <router-link
        to="/herramientas"
        class="shop-header__nav-link"
        active-class="shop-header__nav-link--active"
      >
        Herramientas
      </router-link>
    </nav>
  </header>
</template>
