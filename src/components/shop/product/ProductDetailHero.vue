<script setup>
import { ref, computed } from 'vue'
import { useCart } from '../../../composables/useCart'
import { formatPrice } from '../../../utils/formatPrice'

const props = defineProps({
  product: { type: Object, required: true },
  selectedMetal: { type: Object, default: null },
  selectedSize: { type: Object, default: null },
})

const emit = defineEmits(['open-3d'])

const { addToCart } = useCart()
const isHovered = ref(false)

const finalPrice = computed(() => {
  let total = props.product.price
  if (props.selectedMetal) total += props.selectedMetal.priceModifier || 0
  if (props.selectedSize) total += props.selectedSize.priceModifier || 0
  return total
})

const cartPayload = computed(() => ({
  ...props.product,
  price: finalPrice.value,
  material: [
    props.product.material,
    props.selectedMetal?.label,
    props.selectedSize?.label,
  ]
    .filter(Boolean)
    .join(' · '),
}))

const onAddToCart = () => {
  addToCart(cartPayload.value)
}
</script>

<template>
  <section class="pd-hero">
    <div class="pd-hero__content">
      <nav class="pd-breadcrumb" aria-label="Breadcrumb">
        <router-link to="/">Inicio</router-link>
        <span aria-hidden="true">›</span>
        <router-link to="/comercio">Comercio</router-link>
        <span aria-hidden="true">›</span>
        <router-link :to="`/comercio?categoria=${product.category}`">
          {{ product.categoryLabel }}
        </router-link>
        <span aria-hidden="true">›</span>
        <span class="pd-breadcrumb__current">{{ product.name }}</span>
      </nav>

      <h1 class="pd-hero__title">{{ product.categoryLabel }}</h1>
      <p class="pd-hero__subtitle">{{ product.name }}</p>
      <p class="pd-hero__desc">{{ product.description }}</p>

      <p class="pd-hero__price">{{ formatPrice(finalPrice) }}</p>

      <div class="pd-hero__actions">
        <button type="button" class="btn btn-primary btn-rounded pd-btn-cart" @click="onAddToCart">
          <i class="ti-shopping-cart"></i>
          Añadir al carrito
        </button>
        <button type="button" class="btn btn-outline-danger btn-rounded pd-btn-3d" @click="emit('open-3d')">
          <i class="ti-control-play"></i>
          Probar en 3D
        </button>
      </div>
    </div>

    <div
      class="pd-hero__visual"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
    >
      <img
        :src="product.lifestyleImage || product.hoverImage"
        :alt="product.name"
        class="pd-hero__lifestyle"
        :class="{ 'pd-hero__lifestyle--dim': isHovered }"
      />
      <div class="pd-hero__product-shot">
        <img
          :src="product.image"
          :alt="product.name"
          class="pd-hero__shot pd-hero__shot--primary"
          :class="{ 'pd-hero__shot--hidden': isHovered }"
        />
        <img
          :src="product.hoverImage"
          :alt="`${product.name} alternativa`"
          class="pd-hero__shot pd-hero__shot--hover"
          :class="{ 'pd-hero__shot--visible': isHovered }"
        />
      </div>
    </div>
  </section>
</template>
