<script setup>
defineProps({
  title: {
    type: String,
    default: 'Jyerias',
  },
})
</script>

<template>
  <header class="page-mobile-header">
    <img
      src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=100&h=100&fit=crop"
      alt=""
      class="brand-img"
    />
    <h1 class="brand-title">{{ title }}</h1>
  </header>
</template>
