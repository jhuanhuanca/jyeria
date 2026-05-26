<script setup>
import { computed } from 'vue'
import { categories } from '../../data/products'

const props = defineProps({
  variant: {
    type: String,
    default: 'drawer',
    validator: (v) => ['sidebar', 'drawer'].includes(v),
  },
  open: Boolean,
  activeCategory: {
    type: String,
    default: 'all',
  },
})

const emit = defineEmits(['update:activeCategory', 'close'])

const isDrawer = computed(() => props.variant === 'drawer')

const selectCategory = (id) => {
  emit('update:activeCategory', id)
  if (isDrawer.value) emit('close')
}
</script>

<template>
  <Teleport v-if="isDrawer && open" to="body">
    <div class="filter-backdrop" @click="emit('close')" />
  </Teleport>

  <aside
    class="shop-filters"
    :class="{
      'shop-filters--sidebar': variant === 'sidebar',
      'shop-filters--open': isDrawer && open,
    }"
  >
    <div class="shop-filters__head">
      <h3>Filtrar</h3>
      <button
        v-if="isDrawer"
        type="button"
        aria-label="Cerrar"
        @click="emit('close')"
      >
        <i class="ti-close"></i>
      </button>
    </div>
    <p class="shop-filters__label">Categoría</p>
    <ul class="shop-filters__list">
      <li v-for="cat in categories" :key="cat.id">
        <button
          type="button"
          :class="{ active: activeCategory === cat.id }"
          @click="selectCategory(cat.id)"
        >
          {{ cat.label }}
        </button>
      </li>
    </ul>
  </aside>
</template>
