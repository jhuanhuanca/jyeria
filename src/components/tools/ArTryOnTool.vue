<script setup>
import { ref, computed, onUnmounted } from 'vue'

const ACCESSORY_TYPES = [
  {
    id: 'anillo',
    label: 'Anillo',
    icon: 'ti-medall',
    hint: 'Fotografía tu mano con el dedo extendido, palmara hacia la cámara.',
    overlay:
      'https://images.unsplash.com/photo-1603561591411-07134e445a2a?w=400&q=80',
    defaultScale: 0.35,
    defaultY: 0.55,
  },
  {
    id: 'arete',
    label: 'Aretes',
    icon: 'ti-pin',
    hint: 'Fotografía tu rostro de frente, con buena iluminación en el rostro.',
    overlay:
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80',
    defaultScale: 0.2,
    defaultY: 0.38,
  },
  {
    id: 'collar',
    label: 'Collar',
    icon: 'ti-heart',
    hint: 'Fotografía tu rostro y zona del cuello, hombros visibles.',
    overlay:
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80',
    defaultScale: 0.55,
    defaultY: 0.72,
  },
  {
    id: 'pulsera',
    label: 'Pulsera',
    icon: 'ti-brush-alt',
    hint: 'Fotografía tu muñeca y parte del antebrazo.',
    overlay:
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80',
    defaultScale: 0.4,
    defaultY: 0.62,
  },
]

const accessoryType = ref('anillo')
const step = ref('select')
const stream = ref(null)
const videoRef = ref(null)
const capturedImage = ref(null)
const overlayScale = ref(0.35)
const overlayX = ref(50)
const overlayY = ref(55)
const errorMsg = ref('')
const fileInput = ref(null)

const currentType = computed(() =>
  ACCESSORY_TYPES.find((t) => t.id === accessoryType.value)
)

const selectType = async (id) => {
  accessoryType.value = id
  const t = ACCESSORY_TYPES.find((x) => x.id === id)
  overlayScale.value = t?.defaultScale ?? 0.35
  overlayY.value = (t?.defaultY ?? 0.5) * 100
  overlayX.value = 50
  step.value = 'camera'
  await startCamera()
}

const stopCamera = () => {
  stream.value?.getTracks().forEach((t) => t.stop())
  stream.value = null
}

const startCamera = async () => {
  errorMsg.value = ''
  stopCamera()
  try {
    const media = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: accessoryType.value === 'anillo' || accessoryType.value === 'pulsera'
          ? 'environment'
          : 'user',
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    })
    stream.value = media
    if (videoRef.value) {
      videoRef.value.srcObject = media
      await videoRef.value.play()
    }
  } catch {
    errorMsg.value =
      'No se pudo acceder a la cámara. Usa «Subir foto» o permite el permiso en el navegador.'
  }
}

const capturePhoto = () => {
  const video = videoRef.value
  if (!video) return

  const canvas = document.createElement('canvas')
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  const ctx = canvas.getContext('2d')
  ctx.drawImage(video, 0, 0)
  capturedImage.value = canvas.toDataURL('image/jpeg', 0.92)
  stopCamera()
  step.value = 'preview'
}

const onFileSelect = (e) => {
  const file = e.target.files?.[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = () => {
    capturedImage.value = reader.result
    stopCamera()
    step.value = 'preview'
  }
  reader.readAsDataURL(file)
}

const downloadPreview = () => {
  const canvas = document.createElement('canvas')
  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => {
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)

    const overlay = new Image()
    overlay.crossOrigin = 'anonymous'
    overlay.src = currentType.value?.overlay ?? ''
    overlay.onload = () => {
      const w = img.width * overlayScale.value
      const h = (overlay.height / overlay.width) * w
      const x = (img.width * overlayX.value) / 100 - w / 2
      const y = (img.height * overlayY.value) / 100 - h / 2
      ctx.drawImage(overlay, x, y, w, h)

      const link = document.createElement('a')
      link.download = `jyerias-${accessoryType.value}.jpg`
      link.href = canvas.toDataURL('image/jpeg', 0.9)
      link.click()
    }
  }
  img.src = capturedImage.value
}

const reset = () => {
  capturedImage.value = null
  stopCamera()
  step.value = 'select'
}

onUnmounted(stopCamera)
</script>

<template>
  <div class="ar-tryon">
    <h2 class="ar-tryon__heading">Probar accesorio en AR</h2>
    <p class="ar-tryon__intro">
      Simula cómo lucirá la joya sobre ti. Elige el tipo de pieza y captura una foto.
    </p>

    <!-- Paso 1: tipo -->
    <div v-if="step === 'select'" class="ar-tryon__types">
      <button
        v-for="t in ACCESSORY_TYPES"
        :key="t.id"
        type="button"
        class="ar-tryon__type-card"
        :class="{ active: accessoryType === t.id }"
        @click="selectType(t.id)"
      >
        <i :class="t.icon"></i>
        <span>{{ t.label }}</span>
      </button>
    </div>

    <!-- Cámara -->
    <div v-if="step === 'camera'" class="ar-tryon__camera-wrap">
      <p class="ar-tryon__hint">{{ currentType?.hint }}</p>

      <div v-if="errorMsg" class="ar-tryon__error">{{ errorMsg }}</div>

      <div class="ar-tryon__video-box">
        <video ref="videoRef" class="ar-tryon__video" playsinline muted autoplay />
        <img
          v-if="currentType"
          :src="currentType.overlay"
          class="ar-tryon__live-overlay"
          alt=""
          :style="{
            width: `${overlayScale * 100}%`,
            left: `${overlayX}%`,
            top: `${overlayY}%`,
          }"
        />
      </div>

      <div class="ar-tryon__camera-actions">
        <button type="button" class="btn btn-primary btn-rounded" @click="capturePhoto">
          <i class="ti-camera"></i> Capturar
        </button>
        <button type="button" class="btn btn-outline-danger btn-rounded" @click="fileInput?.click()">
          Subir foto
        </button>
        <input
          ref="fileInput"
          type="file"
          accept="image/*"
          capture="environment"
          class="sr-only"
          @change="onFileSelect"
        />
        <button type="button" class="ar-tryon__back" @click="reset">Volver</button>
      </div>
    </div>

    <!-- Vista previa editable -->
    <div v-if="step === 'preview' && capturedImage" class="ar-tryon__preview">
      <div class="ar-tryon__preview-stage">
        <img :src="capturedImage" alt="Tu foto" class="ar-tryon__photo" />
        <img
          v-if="currentType"
          :src="currentType.overlay"
          class="ar-tryon__overlay"
          alt="Accesorio"
          :style="{
            width: `${overlayScale * 100}%`,
            left: `${overlayX}%`,
            top: `${overlayY}%`,
          }"
        />
      </div>

      <div class="ar-tryon__sliders">
        <label>
          Tamaño
          <input v-model.number="overlayScale" type="range" min="0.1" max="0.9" step="0.02" />
        </label>
        <label>
          Posición horizontal
          <input v-model.number="overlayX" type="range" min="0" max="100" step="1" />
        </label>
        <label>
          Posición vertical
          <input v-model.number="overlayY" type="range" min="0" max="100" step="1" />
        </label>
      </div>

      <div class="ar-tryon__camera-actions">
        <button type="button" class="btn btn-primary btn-rounded" @click="downloadPreview">
          <i class="ti-download"></i> Guardar imagen
        </button>
        <button type="button" class="btn btn-outline-danger btn-rounded" @click="step = 'camera'; startCamera()">
          Otra foto
        </button>
        <button type="button" class="ar-tryon__back" @click="reset">Elegir otro accesorio</button>
      </div>
    </div>

    <p v-if="step === 'select'" class="ar-tryon__disclaimer">
      La vista AR es orientativa. Para un ajuste perfecto, visita nuestro showroom o usa el medidor de anillos.
    </p>
  </div>
</template>
