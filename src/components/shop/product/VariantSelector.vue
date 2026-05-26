<script setup>
defineProps({
  metals: { type: Array, default: () => [] },
  sizes: { type: Array, default: () => [] },
  selectedMetalId: String,
  selectedSizeId: String,
})

defineEmits(['update:selectedMetalId', 'update:selectedSizeId'])
</script>

<template>
  <section class="pd-variants">
    <h2 class="pd-section-title">Personaliza tu pieza</h2>

    <div v-if="metals.length" class="pd-variant-group">
      <h3>Metal</h3>
      <div class="pd-variant-options">
        <button
          v-for="metal in metals"
          :key="metal.id"
          type="button"
          class="pd-variant-chip"
          :class="{ active: selectedMetalId === metal.id }"
          @click="$emit('update:selectedMetalId', metal.id)"
        >
          {{ metal.label }}
          <span v-if="metal.priceModifier" class="pd-variant-chip__extra">
            +{{ new Intl.NumberFormat('es-CO').format(metal.priceModifier) }}
          </span>
        </button>
      </div>
    </div>

    <div v-if="sizes.length" class="pd-variant-group">
      <h3>Talla / Medida</h3>
      <div class="pd-variant-options pd-variant-options--sizes">
        <button
          v-for="size in sizes"
          :key="size.id"
          type="button"
          class="pd-variant-chip pd-variant-chip--size"
          :class="{ active: selectedSizeId === size.id }"
          @click="$emit('update:selectedSizeId', size.id)"
        >
          {{ size.label }}
        </button>
      </div>
    </div>
  </section>
</template>
