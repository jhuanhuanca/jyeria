<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  variant: {
    type: String,
    default: 'page',
    validator: (v) => ['hero', 'page', 'shop'].includes(v),
  },
  progress: {
    type: Number,
    default: 0,
  },
})

const route = useRoute()
const menuOpen = ref(false)

const isHero = computed(() => props.variant === 'hero')
const isShop = computed(() => props.variant === 'shop')

const leftLinks = [
  { to: '/', label: 'Inicio' },
  { to: '/comercio', label: 'Comercio' },
  { to: { path: '/', hash: '#oportunidad' }, label: 'Oportunidad' },
]

const rightLinks = [
  { to: '/herramientas', label: 'Herramientas' },
  { to: '/blog', label: 'Blog' },
  { to: '/cuenta', label: 'Cuenta' },
]

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}

const closeMenu = () => {
  menuOpen.value = false
}

const isLinkActive = (to) => {
  if (typeof to === 'string') {
    if (to === '/') return route.path === '/' && !route.hash
    return route.path === to
  }
  if (to.hash) return route.path === to.path && route.hash === to.hash
  return route.path === to.path
}
</script>

<template>
  <nav
    class="navbar"
    :class="{
      'navbar--hero': isHero,
      'navbar--page': props.variant === 'page',
      'navbar--shop': isShop,
    }"
  >
    <div
      v-if="isHero"
      class="navbar__progress-track"
      aria-hidden="true"
    >
      <div
        class="navbar__progress-fill"
        :style="{ width: `${progress}%` }"
      />
    </div>

    <div class="container navbar-inner">
      <button
        v-if="props.variant === 'page'"
        class="navbar-toggler"
        :class="{ open: menuOpen }"
        type="button"
        aria-label="Menú"
        @click="toggleMenu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div
        class="navbar-collapse"
        :class="{ show: menuOpen || isHero || isShop }"
      >
        <ul class="navbar-nav navbar-nav--left">
          <li v-for="link in leftLinks" :key="link.label" class="nav-item">
            <router-link
              :to="link.to"
              class="nav-link"
              :class="{ 'nav-link--active': isLinkActive(link.to) }"
              @click="closeMenu"
            >
              {{ link.label }}
            </router-link>
          </li>
        </ul>

        <router-link to="/" class="brand" @click="closeMenu">
          <img
            src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=100&h=100&fit=crop"
            alt="Jyerias"
            class="brand-img"
          />
          <div class="brand-txt">
            <h5 class="brand-title">Jyerias</h5>
            <div class="brand-subtitle">Joyería Fina | Artesanía</div>
          </div>
        </router-link>

        <ul class="navbar-nav navbar-nav--right">
          <li v-for="link in rightLinks" :key="link.label" class="nav-item">
            <router-link
              :to="link.to"
              class="nav-link"
              :class="{ 'nav-link--active': isLinkActive(link.to) }"
              @click="closeMenu"
            >
              {{ link.label }}
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
