<script setup>
import { onMounted, onUnmounted } from 'vue'

const props = defineProps({
  open: Boolean,
  productName: String,
  image: String,
})

const emit = defineEmits(['close'])

const onKeydown = (e) => {
  if (e.key === 'Escape') emit('close')
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="viewer-backdrop">
      <div v-if="open" class="viewer-backdrop" @click.self="emit('close')">
        <Transition name="viewer-panel">
          <div v-if="open" class="viewer-modal" role="dialog" aria-modal="true">
            <header class="viewer-modal__head">
              <h2>Vista 3D — {{ productName }}</h2>
              <button type="button" aria-label="Cerrar" @click="emit('close')">
                <i class="ti-close"></i>
              </button>
            </header>
            <div class="viewer-modal__stage">
              <div class="viewer-modal__ring">
                <img :src="image" :alt="productName" />
              </div>
              <p class="viewer-modal__hint">
                Arrastra para rotar · Desliza para acercar
              </p>
            </div>
            <div class="viewer-modal__controls">
              <button type="button"><i class="ti-reload"></i> Rotar</button>
              <button type="button"><i class="ti-zoom-in"></i> Acercar</button>
              <button type="button"><i class="ti-zoom-out"></i> Alejar</button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
