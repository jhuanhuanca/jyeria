<script setup>
import { sortOptions } from '../../data/products'

defineProps({
  resultCount: {
    type: Number,
    default: 0,
  },
  sortBy: {
    type: String,
    required: true,
  },
  filtersOpen: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['update:sortBy', 'toggle-filters'])
</script>

<template>
  <div class="shop-toolbar">
    <div class="shop-toolbar__mobile">
      <button type="button" class="shop-toolbar__btn" @click="$emit('toggle-filters')">
        <i class="ti-panel"></i>
        Filtrar
      </button>
      <div class="shop-toolbar__sort-wrap">
        <label class="sr-only" for="sort-mobile">Ordenar</label>
        <select
          id="sort-mobile"
          class="shop-toolbar__btn shop-toolbar__btn--sort"
          :value="sortBy"
          @change="$emit('update:sortBy', $event.target.value)"
        >
          <option v-for="opt in sortOptions" :key="opt.id" :value="opt.id">
            {{ opt.label }}
          </option>
        </select>
        <i class="ti-arrows-vertical shop-toolbar__sort-icon"></i>
      </div>
    </div>

    <div class="shop-toolbar__desktop">
      <button type="button" class="shop-toolbar__filter" @click="$emit('toggle-filters')">
        <i class="ti-panel"></i>
        Filtrar
      </button>
      <span class="shop-toolbar__count">{{ resultCount }} resultados</span>
      <div class="shop-toolbar__sort-desktop">
        <label for="sort-desktop">Ordenar por:</label>
        <select
          id="sort-desktop"
          :value="sortBy"
          @change="$emit('update:sortBy', $event.target.value)"
        >
          <option v-for="opt in sortOptions" :key="opt.id" :value="opt.id">
            {{ opt.label }}
          </option>
        </select>
      </div>
    </div>
  </div>
</template>
