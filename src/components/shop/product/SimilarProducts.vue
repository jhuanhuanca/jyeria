<script setup>
import ProductCard from '../ProductCard.vue'
import ScrollReveal from '../../ui/ScrollReveal.vue'

defineProps({
  products: { type: Array, default: () => [] },
})
</script>

<template>
  <section class="pd-similar">
    <ScrollReveal animation="fade-up">
      <h2 class="pd-section-title">Piezas similares</h2>
      <p class="pd-similar__count">{{ products.length }} productos que te pueden gustar</p>
    </ScrollReveal>

    <div class="pd-similar__grid">
      <ScrollReveal
        v-for="(product, index) in products"
        :key="product.id"
        animation="fade-up"
        :delay="index * 80"
      >
        <ProductCard :product="product" />
      </ScrollReveal>
    </div>
  </section>
</template>
