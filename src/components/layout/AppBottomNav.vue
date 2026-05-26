<script setup>
import { useRoute } from 'vue-router'
import BottomNavIcon from './BottomNavIcon.vue'

const route = useRoute()

const tabs = [
  {
    to: '/',
    label: 'Inicio',
    icon: 'home',
    match: (path, r) => path === '/' && r.hash !== '#oportunidad',
  },
  {
    to: '/comercio',
    label: 'Comercio',
    icon: 'shop',
    match: (path) => path.startsWith('/comercio'),
  },
  {
    to: '/herramientas',
    label: 'Herramientas',
    icon: 'tools',
    match: (path) => path === '/herramientas',
  },
  {
    to: { path: '/', hash: '#oportunidad' },
    label: 'Oportunidad',
    icon: 'opportunity',
    match: (path, r) => path === '/' && r.hash === '#oportunidad',
  },
  {
    to: '/blog',
    label: 'Blog',
    icon: 'blog',
    match: (path) => path === '/blog',
  },
  {
    to: '/cuenta',
    label: 'Cuenta',
    icon: 'account',
    match: (path) => path === '/cuenta',
  },
]

const isActive = (tab) => tab.match(route.path, route)
</script>

<template>
  <nav class="bottom-nav" aria-label="Navegación principal">
    <router-link
      v-for="tab in tabs"
      :key="tab.label"
      :to="tab.to"
      class="bottom-nav__item"
      :class="{ 'bottom-nav__item--active': isActive(tab) }"
      :aria-current="isActive(tab) ? 'page' : undefined"
    >
      <span class="bottom-nav__icon-wrap">
        <BottomNavIcon :name="tab.icon" :active="isActive(tab)" />
      </span>
      <span class="bottom-nav__label">{{ tab.label }}</span>
    </router-link>
  </nav>
</template>
