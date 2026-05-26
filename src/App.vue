<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppBottomNav from './components/layout/AppBottomNav.vue'
import CartDrawer from './components/shop/CartDrawer.vue'

const route = useRoute()
const hideBottomNavOnDesktopShop = computed(
  () => route.path === '/comercio' || route.path.startsWith('/comercio/')
)
</script>

<template>
  <router-view />
  <CartDrawer />
  <AppBottomNav :class="{ 'bottom-nav--shop-page': hideBottomNavOnDesktopShop }" />
</template>
