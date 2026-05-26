<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useCart } from '../../composables/useCart'
import { formatPrice } from '../../utils/formatPrice'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const { addToCart } = useCart()
const isHovered = ref(false)
const showSecondOnMobile = ref(false)

const onAdd = (e) => {
  e.preventDefault()
  e.stopPropagation()
  addToCart(props.product)
}

const toggleQuickView = (e) => {
  e.preventDefault()
  e.stopPropagation()
  showSecondOnMobile.value = !showSecondOnMobile.value
}
</script>

<template>
  <article
    class="product-card"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <RouterLink :to="`/comercio/${product.id}`" class="product-card__link">
      <div class="product-card__media">
        <img
          :src="product.image"
          :alt="product.name"
          class="product-card__img product-card__img--primary"
          :class="{ 'product-card__img--hidden': isHovered || showSecondOnMobile }"
          loading="lazy"
        />
        <img
          :src="product.hoverImage"
          :alt="`${product.name} — vista alternativa`"
          class="product-card__img product-card__img--hover"
          :class="{ 'product-card__img--visible': isHovered || showSecondOnMobile }"
          loading="lazy"
        />
        <button
          type="button"
          class="product-card__quick"
          aria-label="Vista rápida"
          @click="toggleQuickView"
        >
          <i class="ti-eye"></i>
        </button>
      </div>

      <div class="product-card__info">
        <h3 class="product-card__name">{{ product.name }}</h3>
        <p class="product-card__material">{{ product.material }}</p>
        <p class="product-card__price">{{ formatPrice(product.price) }}</p>
      </div>
    </RouterLink>

    <button
      type="button"
      class="product-card__add"
      aria-label="Añadir al carrito"
      @click="onAdd"
    >
      <i class="ti-shopping-cart"></i>
    </button>
  </article>
</template>
