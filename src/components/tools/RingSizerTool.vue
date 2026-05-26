<script setup>
import { ref, computed, watch } from 'vue'
import {
  PX_PER_MM,
  computeRingSizes,
  RING_SIZE_TABLE,
} from '../../utils/ringSize'
import { useRingMeasureHistory } from '../../composables/useRingMeasureHistory'

const mode = ref('anillo')
const radiusMm = ref(9)
const showResult = ref(false)
const showHistory = ref(false)

const { history, add, clear } = useRingMeasureHistory()

const sizes = computed(() => computeRingSizes(radiusMm.value))
const diameterPx = computed(() => sizes.value.diameterMm * PX_PER_MM)
const radiusPx = computed(() => radiusMm.value * PX_PER_MM)
const gapPx = computed(() => sizes.value.diameterMm * PX_PER_MM)

const adjust = (delta) => {
  radiusMm.value = Math.min(12.5, Math.max(6, +(radiusMm.value + delta).toFixed(1)))
}

const saveResult = () => {
  add({
    mode: mode.value,
    ...sizes.value,
  })
  showResult.value = true
}

watch(mode, () => {
  showResult.value = false
})
</script>

<template>
  <div class="ring-sizer">
    <h2 class="ring-sizer__heading">Averigua tu talla de anillo</h2>

    <div class="ring-sizer__tabs" role="tablist">
      <button
        type="button"
        role="tab"
        :aria-selected="mode === 'anillo'"
        class="ring-sizer__tab"
        :class="{ active: mode === 'anillo' }"
        @click="mode = 'anillo'"
      >
        Por anillo
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="mode === 'dedo'"
        class="ring-sizer__tab"
        :class="{ active: mode === 'dedo' }"
        @click="mode = 'dedo'"
      >
        Por dedo
      </button>
      <button
        type="button"
        role="tab"
        :aria-selected="mode === 'offline'"
        class="ring-sizer__tab"
        :class="{ active: mode === 'offline' }"
        @click="mode = 'offline'"
      >
        Referencia
      </button>
    </div>

    <!-- Modo: colocar anillo en círculo -->
    <div v-if="mode === 'anillo'" class="ring-sizer__stage">
      <div class="ring-sizer__grid">
        <div
          class="ring-sizer__circle"
          :style="{ width: `${diameterPx}px`, height: `${diameterPx}px` }"
        >
          <span class="ring-sizer__measure ring-sizer__measure--v">
            {{ sizes.diameterMm.toFixed(2) }} mm
          </span>
        </div>
      </div>
      <p class="ring-sizer__hint">
        Coloca el anillo sobre el círculo. Ajusta hasta que el borde interno coincida.
      </p>
    </div>

    <!-- Modo: dedo entre dos líneas -->
    <div v-else-if="mode === 'dedo'" class="ring-sizer__stage">
      <div class="ring-sizer__grid ring-sizer__grid--finger">
        <div class="ring-sizer__finger-zone">
          <div class="ring-sizer__line ring-sizer__line--top" />
          <p class="ring-sizer__finger-label">Coloca tu dedo aquí</p>
          <div
            class="ring-sizer__finger-gap"
            :style="{ height: `${Math.max(gapPx, 40)}px` }"
          >
            <span class="ring-sizer__measure ring-sizer__measure--side">
              {{ sizes.diameterMm.toFixed(2) }} mm
            </span>
          </div>
          <div class="ring-sizer__line ring-sizer__line--bottom" />
        </div>
      </div>
      <p class="ring-sizer__hint">
        Coloca el dedo entre las dos líneas azules. Usa el control para ajustar la separación.
      </p>
    </div>

    <!-- Tabla offline -->
    <div v-else class="ring-sizer__offline">
      <table class="ring-sizer__table">
        <thead>
          <tr>
            <th>EU</th>
            <th>US</th>
            <th>Ø mm</th>
            <th>Circ. mm</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in RING_SIZE_TABLE" :key="row.eu">
            <td>{{ row.eu }}</td>
            <td>{{ row.us }}</td>
            <td>{{ row.diameter }}</td>
            <td>{{ row.circumference }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="mode !== 'offline'" class="ring-sizer__controls">
      <button type="button" class="ring-sizer__step" aria-label="Reducir" @click="adjust(-0.1)">
        <i class="ti-minus"></i>
      </button>
      <input
        v-model.number="radiusMm"
        type="range"
        class="ring-sizer__slider"
        min="6"
        max="12.5"
        step="0.1"
      />
      <button type="button" class="ring-sizer__step" aria-label="Aumentar" @click="adjust(0.1)">
        <i class="ti-plus"></i>
      </button>
    </div>

    <div v-if="mode !== 'offline'" class="ring-sizer__actions">
      <button type="button" class="btn btn-primary btn-rounded ring-sizer__submit" @click="saveResult">
        Mostrar la talla del anillo
      </button>
      <button
        type="button"
        class="ring-sizer__history-btn"
        aria-label="Historial"
        @click="showHistory = !showHistory"
      >
        <i class="ti-time"></i>
      </button>
    </div>

    <Transition name="result-slide">
      <div v-if="showResult && mode !== 'offline'" class="ring-sizer__result">
        <h3>Tu talla</h3>
        <ul>
          <li><strong>Diámetro:</strong> {{ sizes.diameterMm.toFixed(2) }} mm</li>
          <li><strong>Circunferencia:</strong> {{ sizes.circumferenceMm.toFixed(2) }} mm</li>
          <li><strong>Europa (EU):</strong> {{ sizes.eu }}</li>
          <li><strong>Estados Unidos:</strong> {{ sizes.us }}</li>
          <li><strong>Referencia BO:</strong> {{ sizes.bolivia }}</li>
        </ul>
        <router-link to="/comercio?categoria=anillos" class="btn btn-outline-danger btn-rounded">
          Ver anillos en tu talla
        </router-link>
      </div>
    </Transition>

    <div v-if="showHistory && history.length" class="ring-sizer__history">
      <div class="ring-sizer__history-head">
        <h4>Historial</h4>
        <button type="button" @click="clear">Limpiar</button>
      </div>
      <ul>
        <li v-for="(item, i) in history" :key="i">
          Ø {{ item.diameterMm?.toFixed(2) }} mm — EU {{ item.eu }} — {{ item.mode }}
        </li>
      </ul>
    </div>
  </div>
</template>
