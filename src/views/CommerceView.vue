<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { products as catalog } from '../data/products'

const route = useRoute()
import ShopHeader from '../components/shop/ShopHeader.vue'
import ShopToolbar from '../components/shop/ShopToolbar.vue'
import ShopFilters from '../components/shop/ShopFilters.vue'
import ProductCard from '../components/shop/ProductCard.vue'
import AppNavbar from '../components/layout/AppNavbar.vue'
import AppFooter from '../components/layout/AppFooter.vue'

const activeCategory = ref('all')
const sortBy = ref('newest')
const searchQuery = ref('')
const filtersOpen = ref(false)
const mobileMenuOpen = ref(false)

watch(
  () => route.query.categoria,
  (cat) => {
    if (cat && typeof cat === 'string') activeCategory.value = cat
  },
  { immediate: true }
)

const filteredProducts = computed(() => {
  let list = [...catalog]

  if (activeCategory.value !== 'all') {
    list = list.filter((p) => p.category === activeCategory.value)
  }

  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
  }

  switch (sortBy.value) {
    case 'oldest':
      list.sort((a, b) => new Date(a.date) - new Date(b.date))
      break
    case 'price-asc':
      list.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      list.sort((a, b) => b.price - a.price)
      break
    case 'name':
      list.sort((a, b) => a.name.localeCompare(b.name))
      break
    default:
      list.sort((a, b) => new Date(b.date) - new Date(a.date))
  }

  return list
})

const onSearch = (query) => {
  searchQuery.value = query
}
</script>

<template>
  <div class="shop-page">
    <ShopHeader
      @toggle-menu="mobileMenuOpen = !mobileMenuOpen"
      @toggle-search="onSearch"
    />

    <ShopToolbar
      :result-count="filteredProducts.length"
      :sort-by="sortBy"
      :filters-open="filtersOpen"
      @update:sort-by="sortBy = $event"
      @toggle-filters="filtersOpen = !filtersOpen"
    />

    <div class="shop-page__body">
      <ShopFilters
        variant="sidebar"
        class="hide-mobile"
        :active-category="activeCategory"
        @update:active-category="activeCategory = $event"
      />

      <ShopFilters
        variant="drawer"
        class="hide-desktop"
        :open="filtersOpen"
        :active-category="activeCategory"
        @update:active-category="activeCategory = $event"
        @close="filtersOpen = false"
      />

      <main class="shop-page__main">
        <p
          v-if="activeCategory !== 'all'"
          class="shop-page__active-filter"
        >
          Categoría:
          <strong>{{ activeCategory }}</strong>
          <button type="button" @click="activeCategory = 'all'">×</button>
        </p>

        <div v-if="filteredProducts.length" class="shop-grid">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
          />
        </div>

        <div v-else class="shop-page__empty">
          <i class="ti-search"></i>
          <p>No encontramos productos con esos criterios.</p>
          <button
            type="button"
            class="btn btn-outline-danger btn-rounded"
            @click="activeCategory = 'all'; searchQuery = ''"
          >
            Ver todo el catálogo
          </button>
        </div>
      </main>
    </div>

    <AppNavbar variant="shop" />
    <AppFooter />
  </div>
</template>
