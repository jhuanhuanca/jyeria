<script setup>
import { ref, computed } from 'vue'

const activeFilter = ref('all')

const filters = [
  { id: 'all', label: 'Todo' },
  { id: 'anillos', label: 'Anillos' },
  { id: 'collares', label: 'Collares' },
  { id: 'aretes', label: 'Aretes' },
]

const items = [
  {
    category: 'anillos',
    image: 'https://images.unsplash.com/photo-1603561591411-07134e445a2a?w=600&q=80',
    title: 'ANILLOS',
    subtitle: 'Compromiso solitario en oro blanco',
  },
  {
    category: 'anillos',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80',
    title: 'ANILLOS',
    subtitle: 'Trilogy con diamantes naturales',
  },
  {
    category: 'collares',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80',
    title: 'COLLARES',
    subtitle: 'Cadena veneciana con dije de oro',
  },
  {
    category: 'collares',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80',
    title: 'COLLARES',
    subtitle: 'Choker con perlas cultivadas',
  },
  {
    category: 'aretes',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80',
    title: 'ARETES',
    subtitle: 'Aros tipo argolla en oro rosa',
  },
  {
    category: 'aretes',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80',
    title: 'ARETES',
    subtitle: 'Studs con esmeraldas colombianas',
  },
  {
    category: 'anillos',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80',
    title: 'ANILLOS',
    subtitle: 'Alianza martillada artesanal',
  },
  {
    category: 'collares',
    image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80',
    title: 'COLLARES',
    subtitle: 'Gargantilla de diamantes pavé',
  },
  {
    category: 'aretes',
    image: 'https://images.unsplash.com/photo-1617032213628-78c606ad9844?w=600&q=80',
    title: 'ARETES',
    subtitle: 'Pendientes largos de gala',
  },
]

const filteredItems = computed(() => {
  if (activeFilter.value === 'all') return items
  return items.filter((i) => i.category === activeFilter.value)
})
</script>

<template>
  <section class="section bg-custom-gray" id="portfolio">
    <div class="container">
      <h2 class="mb-5"><span class="text-danger">Nuestra</span> Galería</h2>
      <div class="portfolio">
        <div class="filters">
          <button
            v-for="f in filters"
            :key="f.id"
            type="button"
            :class="{ active: activeFilter === f.id }"
            @click="activeFilter = f.id"
          >
            {{ f.label }}
          </button>
        </div>
        <div class="portfolio-container">
          <div
            v-for="(item, idx) in filteredItems"
            :key="`${item.title}-${idx}`"
            class="col-md-6 col-lg-4"
          >
            <div class="portfolio-item">
              <img :src="item.image" class="img-fluid" :alt="item.subtitle" />
              <div class="content-holder">
                <div class="text-holder">
                  <h6 class="title">{{ item.title }}</h6>
                  <p class="subtitle">{{ item.subtitle }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="text-center" style="margin-top: 2rem">
        <router-link to="/colecciones" class="btn btn-outline-danger btn-rounded">
          Ver todas las colecciones
        </router-link>
      </div>
    </div>
  </section>
</template>
