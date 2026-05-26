<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getProductById, getSimilarProducts } from '../data/productHelpers'
import { useCart } from '../composables/useCart'
import ShopHeader from '../components/shop/ShopHeader.vue'
import AppNavbar from '../components/layout/AppNavbar.vue'
import AppFooter from '../components/layout/AppFooter.vue'
import ScrollReveal from '../components/ui/ScrollReveal.vue'
import ProductDetailHero from '../components/shop/product/ProductDetailHero.vue'
import StyleCarousel from '../components/shop/product/StyleCarousel.vue'
import VariantSelector from '../components/shop/product/VariantSelector.vue'
import SimilarProducts from '../components/shop/product/SimilarProducts.vue'
import Viewer3DModal from '../components/shop/Viewer3DModal.vue'

const route = useRoute()
const router = useRouter()
const { addToCart } = useCart()

const product = computed(() => getProductById(route.params.id))
const similar = computed(() =>
  product.value ? getSimilarProducts(product.value.id) : []
)

const activeTab = ref('estilo')
const show3D = ref(false)
const selectedMetalId = ref(null)
const selectedSizeId = ref(null)

const selectedMetal = computed(() =>
  product.value?.variants.metals.find((m) => m.id === selectedMetalId.value)
)

const selectedSize = computed(() =>
  product.value?.variants.sizes.find((s) => s.id === selectedSizeId.value)
)

const finalPrice = computed(() => {
  if (!product.value) return 0
  let total = product.value.price
  if (selectedMetal.value) total += selectedMetal.value.priceModifier || 0
  if (selectedSize.value) total += selectedSize.value.priceModifier || 0
  return total
})

watch(
  product,
  (p) => {
    if (!p) return
    selectedMetalId.value = p.variants.metals[0]?.id ?? null
    selectedSizeId.value = p.variants.sizes[0]?.id ?? null
    document.title = `${p.name} | Jyerias Joyería`
  },
  { immediate: true }
)

watch(
  () => route.params.id,
  (id) => {
    if (!getProductById(id)) router.replace('/comercio')
  },
  { immediate: true }
)

const buildCartItem = () => {
  if (!product.value) return null
  return {
    ...product.value,
    price: finalPrice.value,
    material: [
      product.value.material,
      selectedMetal.value?.label,
      selectedSize.value?.label,
    ]
      .filter(Boolean)
      .join(' · '),
  }
}

const addCurrentToCart = () => {
  const item = buildCartItem()
  if (item) addToCart(item)
}

const onSelectStyle = (style) => {
  const titleEl = document.querySelector('.pd-hero__title')
  if (titleEl) titleEl.textContent = style.label
}
</script>

<template>
  <div v-if="product" class="pd-page">
    <ShopHeader />

    <ProductDetailHero
      :product="product"
      :selected-metal="selectedMetal"
      :selected-size="selectedSize"
      @open-3d="show3D = true"
    />

    <ScrollReveal animation="fade-up">
      <StyleCarousel
        v-model:active-tab="activeTab"
        :styles="product.styles"
        @select-style="onSelectStyle"
      />
    </ScrollReveal>

    <div class="pd-page__inner">
      <ScrollReveal animation="fade-left" :delay="100">
        <VariantSelector
          :metals="product.variants.metals"
          :sizes="product.variants.sizes"
          :selected-metal-id="selectedMetalId"
          :selected-size-id="selectedSizeId"
          @update:selected-metal-id="selectedMetalId = $event"
          @update:selected-size-id="selectedSizeId = $event"
        />
      </ScrollReveal>

      <SimilarProducts :products="similar" />
    </div>

    <div class="pd-sticky-bar hide-desktop">
      <button type="button" class="btn btn-outline-danger btn-rounded" @click="show3D = true">
        <i class="ti-control-play"></i> Probar 3D
      </button>
      <button type="button" class="btn btn-primary btn-rounded" @click="addCurrentToCart">
        <i class="ti-shopping-cart"></i> Añadir al carrito
      </button>
    </div>

    <Viewer3DModal
      :open="show3D"
      :product-name="product.name"
      :image="product.image"
      @close="show3D = false"
    />

    <AppNavbar variant="shop" />
    <AppFooter />
  </div>
</template>
